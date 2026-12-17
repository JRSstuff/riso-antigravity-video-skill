#!/usr/bin/env python3
"""20ms Wav2Vec2 CTC Forced Aligner for Riso Collage Lyric Videos.

Why CTC forced alignment instead of Whisper timestamps alone?
  Whisper's cross-attention word timestamps frequently drift 0.35s - 1.2s on singing vocals
  (especially sustained notes and sudden chorus drops). Wav2Vec2 CTC forced alignment locks
  every sung word directly onto the acoustic phoneme frames at 20 ms resolution!

Modes:
  1. With known lyrics text file (recommended when you have exact lyrics):
       python scripts/align_words_ctc.py template/data/mix.wav --lyrics lyrics.txt -o template/data/words.json
  2. Auto-transcribe first with faster-whisper, then refine every word via 20ms Wav2Vec2 CTC:
       python scripts/align_words_ctc.py template/data/mix.wav -o template/data/words.json
"""
import argparse
import json
import re
import sys
import wave
from pathlib import Path

import numpy as np


def load_wav_mono(path: Path) -> tuple[np.ndarray, int]:
    wf = wave.open(str(path), "rb")
    sr = wf.getframerate()
    ch = wf.getnchannels()
    raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    wf.close()
    if ch >= 2:
        raw = raw.reshape(-1, ch).mean(axis=1)
    return raw, sr


def clean_ctc_word(w: str) -> str:
    s = w.upper().replace("É", "E").replace("È", "E").replace("Á", "A").replace("’", "'")
    s = re.sub(r"[^A-Z']", "", s)
    return s if s else "A"


def extract_words_from_text(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    # Strip SRT sequence numbers & timestamps if user passes an .srt file
    lines = []
    for ln in text.splitlines():
        s = ln.strip()
        if not s or s.isdigit() or "-->" in s:
            continue
        lines.append(s)
    joined = " ".join(lines)
    return [w for w in joined.split() if re.search(r"[A-Za-z0-9]", w)]


def transcribe_with_whisper(wav_path: Path, model_size: str = "small.en") -> list[str]:
    from faster_whisper import WhisperModel
    print(f"Auto-transcribing vocals with faster-whisper ({model_size}) ...")
    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(str(wav_path), language="en", word_timestamps=False, beam_size=5)
    words = []
    for seg in segs:
        for w in seg.text.strip().split():
            if re.search(r"[A-Za-z0-9]", w):
                words.append(w)
    return words


def main() -> None:
    ap = argparse.ArgumentParser(description="20ms Wav2Vec2 CTC forced word aligner for singing vocals")
    ap.add_argument("wav", type=Path, help="Input 44.1kHz WAV clip (e.g. template/data/mix.wav)")
    ap.add_argument("--lyrics", type=Path, default=None, help="Optional .txt or .srt file with exact clip lyrics")
    ap.add_argument("--whisper-model", default="small.en", help="faster-whisper model if --lyrics is omitted")
    ap.add_argument("-o", "--out", type=Path, default=Path("template/data/words.json"), help="Output words.json path")
    args = ap.parse_args()

    try:
        import torch
        import torchaudio
    except ImportError:
        print("Missing torch/torchaudio. Install with: python scripts/setup.py --install --ctc", file=sys.stderr)
        sys.exit(1)

    if args.lyrics:
        transcript_words = extract_words_from_text(args.lyrics)
    else:
        transcript_words = transcribe_with_whisper(args.wav, args.whisper_model)

    if not transcript_words:
        print("No words found to align!", file=sys.stderr)
        sys.exit(1)

    raw, sr = load_wav_mono(args.wav)
    waveform = torch.from_numpy(raw).unsqueeze(0)
    bundle = torchaudio.pipelines.WAV2VEC2_ASR_BASE_960H
    if sr != bundle.sample_rate:
        waveform = torchaudio.functional.resample(waveform, sr, bundle.sample_rate)

    # High-pass 140Hz removes kick/sub-bass mud so CTC locks cleanly onto vocal consonants
    waveform_hp = torchaudio.functional.highpass_biquad(waveform, bundle.sample_rate, 140.0)

    print(f"Running Wav2Vec2 CTC forced alignment on {len(transcript_words)} words ...")
    model = bundle.get_model()
    model.eval()
    labels = bundle.get_labels()
    char_to_idx = {c: i for i, c in enumerate(labels)}

    target_ids = []
    word_token_ranges = []
    for idx, orig_w in enumerate(transcript_words):
        if idx > 0:
            target_ids.append(char_to_idx["|"])
        start_pos = len(target_ids)
        for ch_c in clean_ctc_word(orig_w):
            if ch_c in char_to_idx:
                target_ids.append(char_to_idx[ch_c])
        word_token_ranges.append((start_pos, len(target_ids)))

    with torch.inference_mode():
        emissions, _ = model(waveform_hp)
        log_probs = torch.log_softmax(emissions, dim=-1)

    targets = torch.tensor([target_ids], dtype=torch.int32)
    aligned_tokens, _ = torchaudio.functional.forced_align(log_probs, targets, blank=0)
    frames = aligned_tokens[0].tolist()
    dur_sec = waveform.size(1) / bundle.sample_rate
    frame_dur = dur_sec / len(frames)

    # Monotonic walk mapping CTC frames back to exact target_id positions (safe for double letters!)
    t_idx = -1
    tok_start = [None] * len(target_ids)
    tok_end = [None] * len(target_ids)
    prev_tok = 0
    for f_i, tok in enumerate(frames):
        if tok == 0:
            prev_tok = 0
            continue
        if tok != prev_tok and t_idx + 1 < len(target_ids) and target_ids[t_idx + 1] == tok:
            t_idx += 1
        if 0 <= t_idx < len(target_ids):
            if tok_start[t_idx] is None:
                tok_start[t_idx] = f_i
            tok_end[t_idx] = f_i + 1
        prev_tok = tok

    out_words = []
    for orig_w, (p0, p1) in zip(transcript_words, word_token_ranges):
        starts = [tok_start[k] for k in range(p0, p1) if tok_start[k] is not None]
        ends = [tok_end[k] for k in range(p0, p1) if tok_end[k] is not None]
        s = round(min(starts) * frame_dur, 3) if starts else (out_words[-1]["e"] if out_words else 0.0)
        e = round(max(ends) * frame_dur, 3) if ends else round(s + 0.25, 3)
        # Trim leading breath gaps on short function words following pauses
        if (e - s) > 0.55 and clean_ctc_word(orig_w) in ("BUT", "AND", "THE", "A", "TO", "IN", "ON", "LIVE"):
            s = round(max(s, e - 0.30), 3)
        out_words.append({"w": orig_w, "s": s, "e": e})

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps({"duration": round(dur_sec, 3), "words": out_words}, indent=2), encoding="utf-8")
    print(f"Wrote {len(out_words)} 20ms CTC-aligned words -> {args.out} (duration={dur_sec:.2f}s)")


if __name__ == "__main__":
    main()

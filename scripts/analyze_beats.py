#!/usr/bin/env python3
"""Audio beat & spectral energy analyzer for minecraft-lyric videos.
Uses pure numpy FFT (no heavy external deps required) to extract:
  - 30fps bass, mid/vocal, and total RMS energy envelopes (normalized 0..1)
  - Spectral flux onset strength & exact detected beat/kick peak timestamps
  - Estimated BPM and per-frame smooth beat-pulse decay envelope
Writes data/beats.json for real-time beat-synced 3D animations!
"""
import argparse
import json
import wave
from pathlib import Path
import numpy as np


def analyze_wav(wav_path: Path, fps: int = 30) -> dict:
    with wave.open(str(wav_path), "rb") as w:
        sr = w.getframerate()
        ch = w.getnchannels()
        n_frames = w.getnframes()
        raw = np.frombuffer(w.readframes(n_frames), dtype=np.int16).astype(np.float32) / 32768.0
    if ch > 1:
        mono = raw.reshape(-1, ch).mean(axis=1)
    else:
        mono = raw

    duration = len(mono) / sr
    hop = int(round(sr / fps))
    win_size = 2048
    window = np.hanning(win_size)
    freqs = np.fft.rfftfreq(win_size, d=1.0 / sr)

    bass_mask = (freqs >= 35) & (freqs <= 160)
    mid_mask = (freqs >= 220) & (freqs <= 2400)
    high_mask = (freqs >= 2400) & (freqs <= 8000)

    n_steps = int(np.ceil(duration * fps))
    bass = np.zeros(n_steps, dtype=np.float32)
    mid = np.zeros(n_steps, dtype=np.float32)
    high = np.zeros(n_steps, dtype=np.float32)
    rms = np.zeros(n_steps, dtype=np.float32)
    flux = np.zeros(n_steps, dtype=np.float32)

    prev_mag = None
    for i in range(n_steps):
        center = i * hop
        s0 = max(0, center - win_size // 2)
        chunk = mono[s0 : s0 + win_size]
        if len(chunk) < win_size:
            chunk = np.pad(chunk, (0, win_size - len(chunk)))
        rms[i] = float(np.sqrt(np.mean(chunk * chunk)))
        spec = np.abs(np.fft.rfft(chunk * window))
        bass[i] = float(np.mean(spec[bass_mask]))
        mid[i] = float(np.mean(spec[mid_mask]))
        high[i] = float(np.mean(spec[high_mask]))
        if prev_mag is not None:
            diff = np.maximum(0.0, spec - prev_mag)
            # Weight low-mid & bass heavily for musical kick/snare groove
            flux[i] = float(np.mean(diff[bass_mask]) * 2.2 + np.mean(diff[mid_mask]) * 1.0)
        prev_mag = spec

    def norm95(arr: np.ndarray) -> np.ndarray:
        p = float(np.percentile(arr, 96)) if len(arr) else 1.0
        return np.clip(arr / max(p, 1e-6), 0.0, 1.0)

    bass_n = norm95(bass)
    mid_n = norm95(mid)
    high_n = norm95(high)
    rms_n = norm95(rms)
    flux_n = norm95(flux)

    # Estimate BPM via autocorrelation of spectral flux in 70..165 BPM range
    min_lag = max(1, int(round(fps * 60.0 / 165.0)))
    max_lag = max(min_lag + 1, int(round(fps * 60.0 / 70.0)))
    f_centered = flux_n - np.mean(flux_n)
    ac = np.correlate(f_centered, f_centered, mode="full")[len(f_centered) - 1 :]
    best_lag = min_lag + int(np.argmax(ac[min_lag : max_lag + 1]))
    bpm = round(60.0 * fps / best_lag, 1)

    # Adaptive peak picking for real beat/kick hits (minimum gap ~0.26s)
    min_gap = max(3, int(round(0.26 * fps)))
    beats = []
    last_i = -min_gap
    for i in range(2, n_steps - 2):
        if i - last_i < min_gap:
            continue
        local_win = flux_n[max(0, i - 12) : min(n_steps, i + 12)]
        thresh = max(0.28, float(np.mean(local_win)) + 0.48 * float(np.std(local_win)))
        if flux_n[i] >= thresh and flux_n[i] >= flux_n[i - 1] and flux_n[i] >= flux_n[i + 1]:
            beats.append(round(i / fps, 3))
            last_i = i

    # Build smooth beat-pulse decay curve (1.0 on beat hit, exponential decay between beats)
    pulse = np.zeros(n_steps, dtype=np.float32)
    cur = 0.0
    beat_set = set(int(round(b * fps)) for b in beats)
    for i in range(n_steps):
        if i in beat_set:
            cur = max(cur, min(1.0, 0.72 + 0.35 * float(flux_n[i])))
        else:
            cur *= 0.80
        pulse[i] = cur

    return {
        "fps": fps,
        "duration": round(duration, 3),
        "bpm": bpm,
        "beats": beats,
        "bass": [round(float(x), 3) for x in bass_n],
        "mid": [round(float(x), 3) for x in mid_n],
        "high": [round(float(x), 3) for x in high_n],
        "rms": [round(float(x), 3) for x in rms_n],
        "pulse": [round(float(x), 3) for x in pulse],
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Extract beat timestamps and 30fps energy envelopes")
    ap.add_argument("wav", type=Path, help="Input WAV audio file")
    ap.add_argument("-o", "--out", type=Path, required=True, help="Output beats.json path")
    ap.add_argument("--fps", type=int, default=30)
    args = ap.parse_args()

    res = analyze_wav(args.wav, fps=args.fps)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(res, separators=(",", ":")), encoding="utf-8")
    print(f"Analyzed {args.wav.name}: {res['duration']:.2f}s, ~{res['bpm']} BPM, {len(res['beats'])} detected beats -> {args.out}")


if __name__ == "__main__":
    main()

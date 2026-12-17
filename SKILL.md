---
name: riso-collage-lyric-video
description: Create 100% code-only, $0, tactile Risograph papercraft & 2.5D editorial collage lyric videos (16:9 or 9:16) with continuous zero-cut rebuilding worlds, 20 ms Wav2Vec2 CTC vocal sync, glow-first blooms, and fluid jointed papercraft actors using HTML5 Canvas 2D, headless Chrome, and FFmpeg.
---

# Riso Collage Lyric Video Skill (16:9 & 9:16 Tactile Papercraft)

Use this skill whenever the user wants to create, customize, debug, or render a **tactile Risograph papercraft & 2.5D editorial collage lyric video** (`@moodromm`-style: 45° circular halftone dot screens, white deckle torn-paper edges, 10 fps stop-motion paper boil + 30 fps silky easy-ease camera motion, continuous rebuilding worlds, and exact 20 ms vocal-synced typography) using pure code — zero After Effects, zero paid AI video APIs, zero `npm install`.

---

## Phase 0 — Environment Setup & Visual Calibration

1. **Verify & install prerequisites immediately:**
   ```bash
   python scripts/setup.py --install
   ```
   *(If syncing a new song from audio, also run `python scripts/setup.py --install --ctc` so `torch`, `torchaudio`, and `faster-whisper` are ready for 20 ms Wav2Vec2 CTC vocal alignment.)*
   Confirm Python 3.9+ (`numpy`, `Pillow`), Node.js 22+, `ffmpeg`/`ffprobe`, Chrome/Chromium/Edge, and all 3 bundled fonts in `template/fonts/` report `[OK]`.
2. **Read all rules & calibrate visually BEFORE coding:**
   - Read [`docs/DO_AND_DONT.md`](docs/DO_AND_DONT.md) completely — never repeat already-solved mistakes (no raw Whisper lag, no disconnected 2-second cuts, no sudden particle/aura pops, no flat opaque doorway cutoffs, no robotic pose teleports, no hidden embrace faces, no `source-atop` halftone text boxes).
   - Visually inspect [`references/hero-showcase.png`](references/hero-showcase.png), [`references/style-sheet.png`](references/style-sheet.png), and [`references/contact-sheet-v4-example.jpg`](references/contact-sheet-v4-example.jpg).
   - Read [`references/ARCHITECTURE.md`](references/ARCHITECTURE.md) to understand the 13 core modules in `template/src/core/`.

---

## Phase 1 — Guided Intake & Continuous World Storyboard (Do NOT Skip!)

If the user hasn't supplied all details yet, guide them through these 4 quick questions:
1. **Song & Clip Window:** Audio file (`.mp3`/`.wav`/`.mp4`) + start/end clip timestamps (usually 30–60 s verse + chorus) + optional lyrics `.txt` / `.srt`.
2. **Aspect Ratio:** Cinema **16:9 (`1280×720`)** *(default)* or Vertical **9:16 (`1080×1920`)** for Reels/TikTok/Shorts.
3. **4-Ink Risograph Palette:** Pick one built-in palette (`sunset`, `noir`, `bellavista`, or `Cobalt Midnight & Persimmon Gold`) or let you design a custom 4-ink editorial print theme matching the song's emotion.
4. **Story & Characters:** Solo protagonist, couple, or abstract poetic objects? Let them either describe their story beats OR ask you to research the song's real meaning/imagery and pitch a complete **zero-cut continuous world-building storyboard**.

**Present the act-by-act continuous storyboard plan before writing scene code:**
- Show exact **physical world links** between EVERY act (e.g., open French balcony door → 1:1 exterior walk-out; close-up portrait spread → flashback Polaroid crumple; glowing vertical light seam → paper tear; swelling spark → sunbeams → physical sunset behind rising skyline; sky-lantern slow dance → pop-up theater stage → zero-gravity skyline drop → parting clouds → live keepsake Polaroid matte).
- **Never plan sudden hard cuts between unrelated props!**

---

## Phase 2 — Audio Slicing, 20 ms CTC Vocal Alignment & Beats

1. **Slice audio to 44.1 kHz stereo WAV:**
   ```bash
   ffmpeg -y -ss <start_sec> -t <duration_sec> -i "<audio_file>" -ar 44100 -ac 2 template/data/mix.wav
   ```
2. **Align every single sung word at 20 ms precision using Wav2Vec2 CTC:**
   ```bash
   # Preferred (when you have exact lyrics text or .srt):
   python scripts/align_words_ctc.py template/data/mix.wav --lyrics lyrics.txt -o template/data/words.json

   # Auto-transcribe + 20ms CTC refine:
   python scripts/align_words_ctc.py template/data/mix.wav -o template/data/words.json
   ```
   - Update `PHRASE_GROUPS` in `template/src/core/word-sync.js` to group your new word indices cleanly into bottom torn-tape phrases.
   - Cross-check major chorus drops against the audio RMS envelope so every visual climax hits right on the exact vocal syllable!
3. **Extract 30 fps beat/bass/mid pulse data:**
   ```bash
   python scripts/analyze_beats.py template/data/mix.wav -o template/data/beats.json
   ```

---

## Phase 3 — Build the Continuous One-World Risograph Film

Work cleanly inside `template/src/` (or duplicate `template/` per song):

1. **ONE Persistent Global Atmosphere Pool (`global-atmosphere.js` + `shots.js`):**
   - Call `atmosphere.draw(ctx, W, H, tc, P, beat.pulse)` once at the top level in `shots.js` across the entire `0 → duration` timeline — **never create per-scene sparkle pools with different seeds!**
   - Wrap EVERY magical entrance (thoughts, outfit reveals, memory Polaroids, paper-tear seams, hearts, wind ribbons, butterflies) with `glowReveal(t, start, opts)` + `drawBloomGlow(...)` so light glows softly FIRST before cutouts emerge.
2. **Continuous Unified World Functions (`jvke-scenes-a.js` & `jvke-scenes-b.js`):**
   - Keep rich, lived-in atmospheric environments from frame 1 (diagonal volumetric sunbeams, warm hanging lamps, plants, framed art, cafe string lights, twilight bokeh — never dry empty walls!).
   - Keep long multi-beat emotional runs inside **one continuous draw function** driven by overlapping `easeIO` envelopes so there are zero frame-boundary pops.
   - For any live doorway/window walk-through, use exact `1:1` portal scale math (`fitS = doorW / W`, `portalScale = W / doorW`) with sky/floor bleed extensions so zero bars or zoom jumps occur.
3. **Fluid Continuous Character Acting (`couple-actors.js`):**
   - Always pass `{ pose, poseNext, poseBlend }` (`0..1`) instead of discrete pose switches.
   - Keep cheek-to-cheek embrace spacing wide enough (`sep >= 44`, taller partner offset slightly up) so **both faces stay 100% visible**.
4. **Authentic Tactile Risograph Finish:**
   - Draw cutouts via `drawPaperCutout(...)` (white deckle rim + 45° halftone dot screen + drop shadow).
   - Always end `shots.js` with `wordSync.drawSyncedTape(...)` + `grain.overlay(...)` (10 fps cotton stock fiber + subtle halftone + vignette).

---

## Phase 4 — Mandatory Seam-Pair Visual QA Loop (NEVER Ship Blind!)

1. **Deterministic runtime check:**
   ```bash
   cd template
   node tools/capture.mjs check
   ```
   Must exit `CHECK OK` with zero console errors or exceptions.
2. **Full-duration 36-panel contact sheet:**
   ```bash
   node tools/capture.mjs sheet review/sheet_v1.jpg 1.5 6
   ```
   **Visually inspect `review/sheet_v1.jpg`** across all cells for pacing, composition, readability, and lyric placement.
3. **Mandatory Seam-Pair Hero Inspection (`t - 0.02` vs `t + 0.02`):**
   ```bash
   node tools/capture.mjs frames review/seams "<b1-0.02>,<b1+0.02>,<b2-0.02>,<b2+0.02>,<hero1>,<hero2>"
   ```
   Visually inspect EVERY transition boundary pair side-by-side! Confirm:
   - Zero sudden particle/aura/heart pops,
   - Zero pixel jump across live doorway/leap handoffs,
   - Zero overlapping hero typography or obscured faces,
   - Zero `source-atop` halftone boxes behind italic serif titles.
   Fix every blemish and re-verify before rendering the final MP4.

---

## Phase 5 — Final Master & Share Render

1. **Render full 30 fps master MP4 (automatically muxes `template/data/mix.wav`):**
   ```bash
   cd template
   node tools/capture.mjs video renders/<song>-16x9.mp4
   ```
   *(For 9:16 vertical, set `QS='&aspect=9x16'` before running `capture.mjs`.)*
2. **Encode lightweight faststart share copy (CRF 21, `yuv420p`, web/mobile ready):**
   ```bash
   ffmpeg -y -i renders/<song>-16x9.mp4 -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k renders/<song>-16x9-share.mp4
   ```
3. **Verify streams & duration with `ffprobe`:**
   ```bash
   ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate -of default=noprint_wrappers=1 renders/<song>-16x9-share.mp4
   ```
4. **Optional — build an 8-panel 4×2 showcase sheet:**
   ```bash
   python ../scripts/make_style_sheet.py review/heroes -o renders/hero-showcase.png
   ```
   Inspect visually and present clickable file links to the user.

# Riso Collage Lyric Video — Antigravity AI Skill (16:9 & 9:16 Tactile Papercraft)

Create **100% code-only, $0, tactile Risograph papercraft & 2.5D editorial collage lyric videos** (`@moodromm`-style) rendered on HTML5 Canvas 2D with **45° circular halftone dot screens**, white deckle torn-paper cutouts, **10 fps living stop-motion paper boil + 30 fps silky easy-ease camera motion**, **zero-cut continuous rebuilding worlds**, **glow-first magical blooms**, fluid jointed papercraft actors, and **20 ms Wav2Vec2 CTC exact vocal word sync** — with **no After Effects, no `npm install`, and no paid AI video APIs**.

![Riso Collage 8-Panel Continuous Film Showcase](references/hero-showcase.png)

---

## 🤖 Instructions for AI Agents (Start Here on Prompt #1)

If the user's first prompt asks you to read `README.md` (or use this repo/skill to make a Riso Collage lyric video), **follow this exact onboarding sequence immediately**:

1. **Tell the user what this skill creates** in 2–3 friendly sentences:
   - Tactile hand-printed Risograph papercraft & 2.5D editorial collage lyric videos (in **16:9 cinema `1280×720`** or **9:16 vertical `1080×1920`**, 30 fps) with custom 4-ink print palettes, continuous zero-cut morphing worlds, expressive animated cutout characters, and 20 ms word-by-word kinetic torn-tape lyrics.
2. **Check & install all required dependencies right away:**
   ```bash
   python scripts/setup.py --install
   ```
   - Automatically installs missing core Python packages (`numpy`, `Pillow`) and verifies **Node.js 22+**, **FFmpeg / FFprobe**, **Google Chrome / Chromium / Edge**, and all 3 bundled fonts in `template/fonts/` (**zero `npm install` needed**).
   - If the user is bringing a new audio track and wants automatic **20 ms Wav2Vec2 CTC vocal word sync**, also run:
     ```bash
     python scripts/setup.py --install --ctc
     ```
   - Run a 3-second smoke test inside `template/`:
     ```bash
     cd template
     node tools/capture.mjs check
     ```
3. **Load full skill context & battle-tested fixes BEFORE planning or coding:**
   - Read [`SKILL.md`](SKILL.md) for the complete 6-phase workflow.
   - Read [`docs/DO_AND_DONT.md`](docs/DO_AND_DONT.md) so you **never repeat already-solved mistakes** (no raw Whisper vocal lag, no disconnected 2-second cuts, no sudden particle/aura/heart pops, no opaque doorway cutoffs, no robotic pose teleports, no covered faces in embraces, no `source-atop` halftone text boxes).
   - Visually inspect [`references/hero-showcase.png`](references/hero-showcase.png), [`references/style-sheet.png`](references/style-sheet.png), and [`references/contact-sheet-v4-example.jpg`](references/contact-sheet-v4-example.jpg) to calibrate visual craft.
4. **Guide the user if they haven't given full details yet — ask these 4 quick questions:**
   1. **Song & audio:** Which song and clip timestamps (e.g., `0:04 → 0:58`)? Do they have an `.mp3`/`.wav`/`.mp4` and exact lyrics text or `.srt`?
   2. **Aspect ratio:** **16:9 cinema** (`1280×720`, default) or **9:16 vertical** (`1080×1920`) for TikTok/Reels/Shorts?
   3. **4-Ink Risograph palette:** Do they want to pick a built-in theme (**Sunset Romance**, **Noir Newsprint**, **Bellavista Summer**, **Cobalt Midnight & Persimmon Gold**) or have you design a custom 4-ink palette matching their song?
   4. **Story & characters:** Do they want a couple story, solo protagonist, or poetic objects? Offer to research the song's lyrics & meaning and pitch a complete **zero-cut continuous rebuilding-world storyboard**.
5. **Plan FIRST, then build & visually QA seam-by-seam:**
   - Pitch an act-by-act continuous storyboard showing **how every environment physically morphs or rebuilds into the next** (doorway walk-through, glowing seam paper tear, sunset-to-lanterns rebuild, zero-gravity lift-off, parting clouds, live Polaroid frame).
   - **Never ship a video without visually inspecting the 36-panel contact sheet (`sheet`) AND seam-pair frames (`t - 0.02` vs `t + 0.02`) around every transition!**

---

## 💬 Lost? Copy-Paste One of These Prompts to Your AI

Not sure where to start? Paste one of these straight to your AI agent:

- **First-time setup & guided walkthrough:**
  > Read `README.md` in this repo, check/install all dependencies for me, and guide me step-by-step on making my first Riso Collage lyric video.

- **Make a brand-new continuous lyric video for your own song:**
  > Read `README.md`, `SKILL.md`, and `docs/DO_AND_DONT.md`. Make a **16:9** Riso Collage lyric video for **[Song Name - Artist]** from **[start]** to **[end]**. My audio is at `[path/to/song.mp3]` and lyrics are at `[path/to/lyrics.txt]`. Align every word with `scripts/align_words_ctc.py`, choose a matching 4-ink Risograph palette, and pitch a continuous zero-cut story world before coding.

- **Switch the palette or character look on the included continuous demo:**
  > Read `README.md` and `docs/AUDIO_PALETTE_AND_ACTORS_GUIDE.md`. Restyle the palette in `template/src/core/jvke-palette.js` to a **[cozy autumn / midnight blue / pastel summer]** 4-ink Risograph theme, attach my audio at `[path/to/audio.wav]`, run seam-pair QA, and render the MP4.

- **Just have a song title and want creative direction:**
  > Read `README.md`. I want a Riso Collage papercraft lyric video for **[Song Name]** but I'm not sure what visuals fit best. Research the lyrics and pitch me a smooth zero-cut rebuilding-world storyboard and custom 4-ink color palette!

---

## 🎨 Customize Your Song, Palette, Actors & Aspect Ratio in 60 Seconds

Everything customizable is cleanly organized inside `template/`:

| What you want to change | Where to put / edit it | Notes |
|---|---|---|
| **Song Audio** | `template/data/mix.wav` | Slice any `.mp3`/`.mp4`/`.wav` to 44.1 kHz stereo WAV with FFmpeg. |
| **20 ms Synced Words** | `template/data/words.json` | Generate exact millisecond timings with `scripts/align_words_ctc.py` (Wav2Vec2 CTC!). |
| **Beat Pulse Data** | `template/data/beats.json` | Generate 30 fps beat/bass/mid envelopes with `scripts/analyze_beats.py`. |
| **4-Ink Risograph Palette** | `template/src/core/jvke-palette.js` | Or pick `RISO_PALETTES.sunset` / `noir` / `bellavista` in `riso-textures.js`. |
| **Characters & Acting** | `template/src/core/couple-actors.js` | Fluid jointed Boy & Girl cutouts with continuous `pose → poseNext` blending. |
| **Global Glow & Particles** | `template/src/core/global-atmosphere.js` | One persistent `0 → end` particle pool + two-stage `glowReveal` & `drawBloomGlow`. |
| **Continuous Story World** | `template/src/core/jvke-scenes-a.js`, `jvke-scenes-b.js`, `shots.js` | Edit or replace scenes while keeping zero hard cuts & 1:1 portal continuity. |
| **Aspect Ratio (16:9 / 9:16)** | `QS='&aspect=9x16'` env var | `1280×720` default; pass `QS='&aspect=9x16'` for `1080×1920` vertical! |

See [`docs/AUDIO_PALETTE_AND_ACTORS_GUIDE.md`](docs/AUDIO_PALETTE_AND_ACTORS_GUIDE.md) for copy-paste examples of every customization.

---

## 🚀 Quick Commands

```bash
# 1. Check & install dependencies (add --ctc for 20ms Wav2Vec2 vocal alignment)
python scripts/setup.py --install --ctc

# 2. Prepare audio, 20ms CTC synced words, and 30fps beats for your song
ffmpeg -y -ss 3.80 -t 53.70 -i "your_song.mp3" -ar 44100 -ac 2 template/data/mix.wav
python scripts/align_words_ctc.py template/data/mix.wav --lyrics lyrics.txt -o template/data/words.json
python scripts/analyze_beats.py template/data/mix.wav -o template/data/beats.json

# 3. Run Canvas 2D check, full 36-panel QA contact sheet, and seam-pair hero frames
cd template
node tools/capture.mjs check
node tools/capture.mjs sheet review/sheet.jpg 1.5 6
node tools/capture.mjs frames review/seams "1.8,8.18,8.22,10.45,24.78,24.82,31.7,31.9,32.5,51.8"

# 4. Live interactive browser scrubber preview
node tools/capture.mjs preview

# 5. Render final 1280x720 30fps master MP4 + lightweight faststart share copy (~60s!)
node tools/capture.mjs video renders/master-16x9.mp4
ffmpeg -y -i renders/master-16x9.mp4 -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k renders/share-16x9.mp4
```

*(Windows PowerShell 5.1 users: run commands one per line or join with `;` instead of `&&`.)*

---

## 🎨 Multi-Palette Visual Benchmark

![Riso Collage Built-In Palettes & Transitions Style Sheet](references/style-sheet.png)

---

## 📂 Repository Structure

```text
riso-antigravity-video-skill/
├── README.md                              # First-prompt AI entrypoint, setup, & user prompt templates
├── SKILL.md                               # Complete 6-phase AI skill specification & workflow
├── docs/
│   ├── DO_AND_DONT.md                     # Hard-won rules from v1->v4 (CTC sync, glow-first, zero hard cuts)
│   └── AUDIO_PALETTE_AND_ACTORS_GUIDE.md  # Audio slicing, CTC alignment, palettes, actors, & 16:9 / 9:16 guide
├── references/
│   ├── hero-showcase.png                  # 8-panel verified continuous v4 film showcase
│   ├── style-sheet.png                    # 8-panel built-in multi-palette & transition benchmark
│   ├── contact-sheet-v4-example.jpg       # 36-panel verified full timeline contact sheet
│   └── ARCHITECTURE.md                    # Complete Canvas 2D engine & module map
├── scripts/
│   ├── setup.py                           # Cross-platform dependency checker & pip installer
│   ├── align_words_ctc.py                 # 20ms Wav2Vec2 CTC forced vocal word aligner -> words.json
│   ├── analyze_beats.py                   # Pure-NumPy 30fps FFT beat detector -> beats.json
│   └── make_style_sheet.py                # 8 hero frames -> 4x2 showcase grid generator
└── template/                              # Self-contained offline-ready Riso Collage project (zero npm install!)
    ├── index.html                         # 16:9 & 9:16 Canvas 2D host with bundled @font-face declarations
    ├── tools/capture.mjs                  # Deterministic headless Chrome capture CLI
    ├── fonts/                             # Bundled Caladea-Bold.ttf, Inter-Black.otf, FreeMonoBold.ttf
    ├── data/                              # Example 20ms CTC words.json & 30fps beats.json
    └── src/                               # main.js, shots.js, & core/ (13 modular Riso Collage files)
```

---

## License & Assets Notice

- Bundled fonts (`Caladea`, `Inter`, `GNU FreeFont FreeMono`) are open-licensed typography bundled for offline deterministic capture.
- No copyrighted commercial music files are redistributed in this repository; provide your own legally owned audio track in `template/data/mix.wav`.

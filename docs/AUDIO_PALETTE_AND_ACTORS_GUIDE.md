# Audio, 20 ms CTC Vocal Sync, Palettes, Actors & Aspect Ratio Guide

Exact copy-paste recipes for customizing any part of the Riso Collage template for a new song.

---

## 1. Prepare Your Audio Clip (`template/data/mix.wav`)

Slice any `.mp3`, `.mp4`, `.m4a`, or `.wav` into a clean 44.1 kHz stereo WAV:

```bash
ffmpeg -y -ss 3.80 -t 53.70 -i "path/to/your_song.mp3" -ar 44100 -ac 2 template/data/mix.wav
```

*(Replace `3.80` with your start timestamp in seconds and `53.70` with your clip duration, and update `const duration = ...;` in `template/src/shots.js` to match!)*

---

## 2. Generate 20 ms Exact Word Timings (`template/data/words.json`)

Install the optional CTC alignment stack once:

```bash
python scripts/setup.py --install --ctc
```

### Option A — You have the exact lyrics (`.txt` or `.srt`) *(Recommended — cleanest punctuation & accuracy)*
Put ONLY the lyrics spoken during your sliced clip into `lyrics.txt`, then run:

```bash
python scripts/align_words_ctc.py template/data/mix.wav --lyrics lyrics.txt -o template/data/words.json
```

### Option B — Auto-transcribe + 20 ms CTC refine (no lyrics file needed)
```bash
python scripts/align_words_ctc.py template/data/mix.wav -o template/data/words.json
```

Next, update `PHRASE_GROUPS` in [`template/src/core/word-sync.js`](../template/src/core/word-sync.js) so each phrase `{ id, from, to, pos }` groups the exact word indices from your new `words.json`.

---

## 3. Extract 30 fps Beats & Spectral Pulse (`template/data/beats.json`)

```bash
python scripts/analyze_beats.py template/data/mix.wav -o template/data/beats.json
```

`beats.js` automatically provides `{ pulse, bass, mid }` at any timestamp `t` so sun halos, hearts, sparkles, and clocks breathe gently with the track's tempo.

---

## 4. Choose or Craft a Custom 4-Ink Risograph Palette

Every Riso Collage film looks best with **ONE cohesive 3–4 ink editorial print edition** (never clashing neon rainbows).

You can either import one of the 3 built-in palettes from [`template/src/core/riso-textures.js`](../template/src/core/riso-textures.js):
- `RISO_PALETTES.sunset` — Warm Cream + Dusty Rose + Marigold + Charcoal Ink *(romantic ballads)*
- `RISO_PALETTES.noir` — Aged Newsprint + Crimson + Slate + Ink *(moody, heartbreak, newspaper stories)*
- `RISO_PALETTES.bellavista` — Warm Paper + Terracotta Red + Riviera Teal + Sun Gold *(upbeat coastal/summer tracks)*

Or customize the 4-ink theme file [`template/src/core/jvke-palette.js`](../template/src/core/jvke-palette.js):

```js
export const MY_PALETTE = {
  paper: '#efe3cd',      // Warm recycled archival cotton stock
  cream: '#fbf3e2',      // Deckle white cutout rims & highlights
  ink: '#150f1c',        // Deep charcoal riso outline ink
  tape: '#efe6d5',       // Hand-torn masking-tape subtitle strip
  primary: '#e85842',    // Hero ink #1 (persimmon coral / hearts / active lyric)
  secondary: '#efb43a',  // Hero ink #2 (marigold gold / sunbeams / lanterns)
  cobalt: '#1f586e',     // Hero ink #3 (teal-cobalt / blazer / water / accents)
  accent: '#8a2346',     // Deep burgundy / 3D block side extrusion / velvet curtains
  skyTop: '#dfae6a',
  skyBot: '#f1d59c',
  nightTop: '#13162d',
  nightBot: '#291e3a',
};
```

---

## 5. Customize Characters (`template/src/core/couple-actors.js`)

Our fluid papercraft actors (`drawBoy` and `drawGirl`) are 100% vector-code cutouts — easy to restyle for any protagonist(s):
- **Skin tone:** Change `#f2c191` / `#f4c69c` in `drawBoy` and `drawGirl`.
- **Hair color & silhouette:** Adjust `hair` / `hairBack` / `bangs` Bezier paths and fills (`P.ink`, `#381e2c`, auburn, blonde, etc.).
- **Outfits & props:** Edit torso colors (`#3c5b70` sweater → `P.cobalt` blazer, `P.primary` dress), tie/scarf colors, or swap the fork/rose prop callback in `drawJointedArm(...)`.
- **Smooth pose transitions:** Always pass `{ pose, poseNext, poseBlend }` (`0..1` via `clamp((t - t0) / dur)`) instead of snapping `pose` abruptly!

---

## 6. Switch Between 16:9 Cinema & 9:16 Vertical (TikTok / Reels / Shorts)

`template/index.html` and `template/tools/capture.mjs` support **both** aspect ratios out of the box:

- **16:9 (`1280×720`, default):**
  ```bash
  cd template
  node tools/capture.mjs video renders/my-song-16x9.mp4
  ```
- **9:16 (`1080×1920`, vertical):**
  - macOS / Linux:
    ```bash
    QS='&aspect=9x16' node tools/capture.mjs video renders/my-song-9x16.mp4
    ```
  - Windows PowerShell 5.1:
    ```powershell
    $env:QS='&aspect=9x16'; node tools/capture.mjs video renders/my-song-9x16.mp4
    ```
  *(When authoring a dedicated 9:16 story, use `W` and `H` proportions rather than hardcoded landscape pixel offsets so actors and titles fill the vertical canvas cleanly!)*

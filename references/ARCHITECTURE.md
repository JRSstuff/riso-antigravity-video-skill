# Riso Collage Engine Architecture

Pure **HTML5 Canvas 2D** + **Headless Chrome DevTools Protocol** (`Node 22` built-in `WebSocket`) + **FFmpeg**. Zero `npm install`, zero WebGL shader compilation overhead, ~1,600 frames rendered in ~60 seconds on CPU!

---

## Pipeline Overview

```text
mix.wav ──► scripts/align_words_ctc.py  ──► template/data/words.json  (20ms CTC word timings)
        └──► scripts/analyze_beats.py    ──► template/data/beats.json  (30fps beat & energy)
                                                    │
                                                    ▼
template/index.html ──► src/main.js ──► src/shots.js (OP.draw(t))
                                            │
              ┌─────────────────────────────┼─────────────────────────────┐
              ▼                             ▼                             ▼
   Continuous World Scenes     Global Atmosphere Pool        Rock-Steady Word-Sync Tape
   (jvke-scenes-a / -b)        (global-atmosphere.js)        (word-sync.js)
              │                             │                             │
              └─────────────────────────────┴─────────────────────────────┘
                                            ▼
                         10fps Archival Paper Grain + Vignette
                                            ▼
                 template/tools/capture.mjs ──► FFmpeg ──► Master & Share MP4
```

---

## Core Modules (`template/src/core/`)

| Module | Responsibility | Key Exports |
|---|---|---|
| `lib.js` | Deterministic math, easy-ease curves, stop-motion clock, seeded RNG | `clamp`, `lerp`, `invLerp`, `easeIO`, `easeOut`, `whipEase`, `spring`, `boilStep`, `rng`, `mixHex` |
| `riso-textures.js` | 45° halftone dot screens, deckle torn-paper paths, paper cutouts, 10 fps cotton grain atlas | `RISO_PALETTES`, `makeHalftonePattern`, `createPaperGrainAtlas`, `tornRectPath`, `drawPaperCutout`, `makeTearSeam` |
| `riso-type.js` | 3-voice editorial Risograph typography (halftone-safe, zero `source-atop` box bugs) | `drawTapeStrip`, `drawRisoSerif`, `drawExtruded3DType`, `drawRubberStamp` |
| `riso-transitions.js` | Physical tactile paper transitions | `renderPaperTear`, `renderWhipPan`, `drawSunburstBackdrop`, `drawNewspaperVortex` |
| `riso-props.js` | Reusable Risograph setpieces & skies | `drawRisoSky`, `drawCitySkyline`, `drawFerrisWheel`, `drawFireworks`, `drawPostcard`, `drawNotebookCrumple`, `drawThermalReceipt` |
| `global-atmosphere.js` | **ONE persistent 0→end continuous particle pool** + two-stage glow-first reveal helpers | `createGlobalAtmosphere`, `glowReveal`, `drawBloomGlow` |
| `couple-actors.js` | Fluid continuous pose-blending Boy & Girl papercraft actors with 2-segment jointed arms & breathing | `drawBoy`, `drawGirl`, `drawRedThread` |
| `word-sync.js` | Fixed-width per-phrase kinetic torn-paper tape highlighting exact 20 ms CTC words | `PHRASE_GROUPS`, `makeWordSync` |
| `beats.js` | Fast 30 fps beat/bass/mid sampler reading `data/beats.json` | `makeBeatSampler` |
| `jvke-palette.js` | Example custom 4-ink theme (**Cobalt Midnight & Persimmon Gold**) | `JVKE_PALETTE` |
| `jvke-props.js` | Floating sky-lanterns & specialty setpieces | `drawSkyLanterns`, `drawCrossroadsSignpost` |
| `jvke-scenes-a.js` | Reference continuous Act 1 & 2 (Golden-Hour Loft → 1:1 French Door walk-out → String-lit Rooftop → Close-Up Portraits → Arguing Polaroid → Pop-Up Date) | `drawContinuousApartmentRoom`, `drawTerraceArgumentAndTrash`, `drawContinuousDateMontage` |
| `jvke-scenes-b.js` | Reference unified continuous Act 3 (`24.80–53.70 s` — zero `31.80 s` seam: Sunbeams → Sun on Skin → Sunset Lanterns → Pop-Up Movie Cliché → Zero-G Fall → Harbor Polaroid) | `drawContinuousSecondHalf` |

---

## Key Continuity Invariants

1. **Deterministic Frame Rendering:** Every frame depends ONLY on timestamp `t` (never wall-clock `Date.now()` or `Math.random()`). Seeking forward/backward or re-rendering any single frame produces byte-identical art.
2. **Dual Frame-Rate Feel:** Camera motion, easing, character joints, and glows move at silky **30 fps**, while paper grain (`grain.overlay`), crumpled paper edges, and cutout micro-boil tick at **10 fps** (`boilStep(t, 10)`) for authentic hand-printed stop-motion warmth.
3. **1:1 Portal Scale Math:** For any live doorway/window walk-through, render the destination world clipped inside `(doorX, doorY, doorW, doorH)` at `scale = doorW / W` and zoom the outer camera smoothly to `camScale = W / doorW` centered on `(doorCX, doorCY)`. At transition completion, the exterior matches `1.0000×` pixel-for-pixel.

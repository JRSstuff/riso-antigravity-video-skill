# DO & DON'T — Hard-Won Rules for Riso Collage Lyric Videos

Every rule below came directly from real render bugs and iterative visual reviews across v1 → v4. **Read this entire file before editing any scene module.**

---

## 1. Zero Sudden Cuts — Build ONE Continuous Rebuilding World

- **DO** treat the entire lyric video as **one connected physical world** where objects morph, doors open onto live exteriors, suns physically set behind rising skylines, and clouds part to reveal rebuilding environments below.
- **DO** merge long emotional runs (e.g., chorus → cliché → zero-gravity → finale) inside **one single continuous draw function** driven by smooth `easeIO(clamp((t - t0) / dur))` progress ramps.
- **DON'T** chop a song into disconnected 2–3 second clips (`if (t < 35) ... else if (t < 37) ... else if (t < 39) ...`) — sudden cuts between unrelated props (like a street signpost cutting straight into a spinning flower or a white thermal receipt) feel dry and jarring.
- **DON'T** use flat opaque colored rectangles as doorways and fade-cut after the character runs into them!
  - **DO** render the **live exterior scene inside `ctx.clip(doorwayRect)`** scaled by exact `fitS = doorW / W` and zoom the room camera smoothly to **`portalScale = W / doorW`**. At `doorPortalZoom = 1.0`, `fitS * portalScale === 1.0000`, giving a **pixel-identical 1:1 handoff with zero zoom jump!** Extend the exterior sky/floor above & below inside the clip so there are zero cream letterbox bars inside the doorway.

---

## 2. Glow First, Then Reveal — Zero Sudden Particle or Effect Pops

- **DO** run **ONE single persistent global atmosphere pool** (`createGlobalAtmosphere()` in `template/src/core/global-atmosphere.js`) across the entire `0.00 → duration` timeline in `shots.js`. Particles drift continuously using modular math and smoothly adjust opacity/type (sunbeam dust motes → evening fireflies → drifting tiny hearts) — they NEVER reset seed or jump positions across scene handoffs.
- **DO** use two-stage **`glowReveal(t, start, opts)`** + **`drawBloomGlow(...)`** before every magical element appears (thoughts, blazer transformation, arguing memory Polaroid, vertical paper-tear seam, origami hearts, tracing wind ribbons, butterflies):
  - First a soft radial light glows into view (`glow: 0 → 1`),
  - Then the cutout blooms smoothly out of that glow (`reveal: 0 → 1`).
- **DON'T** ever spawn an aura, heart, butterfly swarm, or sparkle burst at full opacity on a single frame (`if (t >= 31.8) drawHeart(fullSize)`).
- **DON'T** overlap a fading-out translucent foreground scene with a rising translucent foreground couple at the same timestamp — exit the outgoing portrait cleanly (`30.48 → 31.10 s`), then bring the incoming **100% opaque** paper cutout actors up (`31.02 → 31.95 s`) so there is zero ghost double-exposure.

---

## 3. Exact 20 ms Vocal Sync (Never Trust Raw Whisper Word Timestamps Alone!)

- **DO** align every song's lyrics using **`scripts/align_words_ctc.py`** (20 ms Wav2Vec2 CTC forced alignment).
- **DON'T** rely solely on raw `faster-whisper` (`small.en`) word timestamps or unverified downloaded `.srt` files on singing vocals:
  - Raw Whisper routinely drifts `0.40–1.30 s` early/late on sustained sung notes and sudden chorus drops (`"Feel"`, `"sun"`, `"So this is love"`).
  - Downloaded `.srt` files often have shifted offsets or corrupted lines.
- **DO** keep the bottom torn-paper lyric strip (`template/src/core/word-sync.js`) **rock-steady fixed width per phrase**! Measure the full phrase once so the tape never jitters left & right on every syllable; dim upcoming words gently (`0.28` opacity) and illuminate each exact sung word in vibrant primary ink right on its 20 ms CTC onset.

---

## 4. Fluid Character Acting & Readable Composition

- **DO** use continuous numerical pose blending (`pose`, `poseNext`, `poseBlend` in `template/src/core/couple-actors.js`) with two-segment jointed arms (upper arm + bent forearm), gentle chest breathing, and natural blinking.
- **DON'T** switch actor poses via discrete frame snaps (`pose = t < 4.3 ? 'sit' : 'suitUp'`) — abrupt arm/body jumps look robotic.
- **DO** frame embraces with **cheek-to-cheek spacing (`sep >= 44`, protagonist slightly taller)** so **BOTH smiling faces stay 100% unobstructed**.
- **DO** shorten wind-swept hair curves slightly when two characters run closely side-by-side (and draw the leading right-side actor before the foreground left-side actor) so hair never covers a partner's face.
- **DO** make every visual metaphor **literal and lived-in**, never a blank placeholder:
  - *"a lot on my mind / more on my plate"* → warm sunlit loft (volumetric sunbeams, pendant lamp, bookshelves, swaying plant, steaming mug) with thoughts arcing high OVER his head (never across his face!) onto his dinner plate.
  - *"you and me?"* → intimate split close-up portrait cards of both faces gazing at each other with warm twilight bokeh & blinking eyes.
  - *"forget about the past"* → a living animated flashback Polaroid showing **them actually arguing** (storm clouds, lightning, angry brows, cracked heart) that physically creases and crumples into the trash — NOT a blank page with the word `PAST`.

---

## 5. Tactile Risograph Craft Rules (Never Flat Digital Vectors!)

- **DO** keep **10 fps stop-motion paper boil** (`boilStep(t, 10)`) on paper grain, hand-drawn contours, and crumpled wads, paired with **30 fps silky `easeIO` camera & character motion**.
- **DO** draw every cutout through `drawPaperCutout()` with a crisp cream deckle rim, 45° halftone dot screen, and warm directional drop shadow, and ALWAYS finish `draw(ctx, t)` with `grain.overlay()`.
- **DON'T** use `globalCompositeOperation = 'source-atop'` + `fillRect` to apply halftone dots onto `drawRisoSerif()` text on the main canvas — on an opaque painted sky, `source-atop` fills a faint rectangular halftone box behind the letters! Always draw halftone patterns directly with `ctx.fillText(...)` (already fixed in `template/src/core/riso-type.js`).
- **DON'T** double-stamp props (e.g., passing non-zero `stampProg` into `drawThermalReceipt` while also calling `drawRubberStamp`).

---

## 6. Mandatory Seam-Pair Visual QA Before Final Video Render

- **NEVER render a full MP4 blind!**
- Always run:
  1. `node tools/capture.mjs check` → must report `CHECK OK` with zero console errors.
  2. `node tools/capture.mjs sheet review/sheet.jpg 1.5 6` → visually inspect every single cell.
  3. **Seam-pair frame audit:** Capture `t - 0.02` and `t + 0.02` around EVERY section boundary (e.g., `8.18,8.22,24.78,24.82,31.70,31.90,32.50`) and compare them side-by-side to prove zero pixel jumps, zero particle pops, and zero overlapping text.

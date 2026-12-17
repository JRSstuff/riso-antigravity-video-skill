// Master 53.70s 16:9 Unified Continuous One-World Film — JVKE: "this is what falling in love feels like" (v4 Recreation)
//  - ONE persistent global atmosphere particle system (`0.00 -> 53.70s`, ZERO particle cuts or seed pops!)
//  - 20ms Wav2Vec2 CTC exact vocal sync (`data/words.json`) + rock-steady kinetic torn paper tape
//  - Glow-first organic blooms before EVERY heart, thought, memory Polaroid, tear seam, wind ribbon & butterfly
//  - ZERO 31.80s seam (entire 24.80 -> 53.70s unified inside ONE continuous world function!)
import { clamp } from './core/lib.js';
import { createPaperGrainAtlas } from './core/riso-textures.js';
import { renderPaperTear } from './core/riso-transitions.js';
import { JVKE_PALETTE as P } from './core/jvke-palette.js';
import { makeWordSync } from './core/word-sync.js';
import { createGlobalAtmosphere } from './core/global-atmosphere.js';
import {
  drawContinuousApartmentRoom,
  drawContinuousDateMontage,
  drawTerraceArgumentAndTrash,
} from './core/jvke-scenes-a.js';
import { drawContinuousSecondHalf } from './core/jvke-scenes-b.js';

export function buildFilm(W, H, beatSampler, wordsData) {
  const duration = 53.70;
  const grain = createPaperGrainAtlas(320, 320);
  const wordSync = makeWordSync(wordsData);
  const atmosphere = createGlobalAtmosphere(36);

  const shots = [
    { id: '1-LOFT',  at: 0.00,  end: 8.20,  note: 'Golden-Hour Loft: Glow-First Thoughts -> Plate -> Clock -> 1:1 French Balcony Door Walk-Out' },
    { id: '2-ROOF',  at: 8.20,  end: 17.35, note: 'String-Lit Rooftop: Close-Up Man & Woman Bokeh Spread -> Glow-First Arguing Polaroid Crumple & Trash' },
    { id: '3-TEAR',  at: 17.35, end: 19.05, note: 'Glowing Vertical Seam -> Smooth Center Paper Tear Into Coastal Adventure' },
    { id: '4-DATE',  at: 19.05, end: 24.80, note: 'Unhurried Pop-Up World Date (Boardwalk -> Ferris Wheel -> Twilight Rooftop Leap)' },
    { id: '5-ALL',   at: 24.80, end: 53.70, note: 'ONE Unified World: Sunbeams (FEEL) -> Skin -> Sunset Lanterns -> Pop-Up Cliché -> Zero-G Fall -> Harbor Polaroid' },
  ];

  function draw(ctx, t) {
    const tc = clamp(t, 0, duration);
    const beat = beatSampler ? beatSampler.sample(tc) : { pulse: 0 };

    if (tc < 8.20) {
      drawContinuousApartmentRoom(ctx, W, H, tc, P, beat.pulse);
    } else if (tc < 17.35) {
      drawTerraceArgumentAndTrash(ctx, W, H, tc, P, beat.pulse);
    } else if (tc < 19.05) {
      const tearK = clamp((tc - 17.35) / 1.70);
      renderPaperTear(
        ctx, W, H,
        (g) => drawTerraceArgumentAndTrash(g, W, H, tc, P, beat.pulse),
        (g) => drawContinuousDateMontage(g, W, H, tc, P, beat.pulse),
        tearK,
        { seamX: 0.5, seed: 707, rimColor: P.cream }
      );
    } else if (tc < 24.80) {
      drawContinuousDateMontage(ctx, W, H, tc, P, beat.pulse);
    } else {
      drawContinuousSecondHalf(ctx, W, H, tc, P, beat.pulse);
    }

    // ONE PERSISTENT CONTINUOUS ATMOSPHERE LAYER ACROSS ALL 53.70s (never cuts off, never resets seed!)
    atmosphere.draw(ctx, W, H, tc, P, beat.pulse);

    // Rock-steady 20ms CTC Word-by-Word Kinetic Torn Paper Tape
    if (tc < 50.55) {
      wordSync.drawSyncedTape(ctx, W, H, tc, P);
    }

    // Living 10 fps archival cotton paper stock grain + halftone texture + warm vignette
    grain.overlay(ctx, W, H, tc, { strength: 0.18, halftoneDotOverlay: true, vignette: 0.18 });

    // Gentle warm archival paper fade-in & fade-out
    const fade = tc < 0.30 ? 1 - tc / 0.30 : (tc > duration - 0.65 ? clamp((tc - (duration - 0.65)) / 0.65) : 0);
    if (fade > 0.005) {
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = P.paper;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  }

  return { duration, shots, draw };
}

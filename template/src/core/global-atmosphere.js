// ONE Persistent Continuous Global Atmosphere & Glow-First Bloom Engine (0.00s -> 53.70s)
// Guarantees ZERO sudden particle cuts, ZERO seed teleports, and EVERY magical element
// ("hearts, thoughts, Polaroids, ribbons, butterflies") GLOWS WARMLY FIRST before smoothly blooming in!
import { clamp, easeIO, lerp, mixHex, rng } from './lib.js';

/**
 * Helper: Two-stage "Glow First, Then Reveal" envelope!
 * Returns:
 *   - glow (0 -> 1 -> gentle halo): soft radial light that builds FIRST!
 *   - reveal (0 -> 1): object scale/opacity that blooms smoothly OUT of the glow!
 */
export function glowReveal(t, start, { glowDur = 0.48, revealDelay = 0.22, revealDur = 0.55 } = {}) {
  const glowIn = easeIO(clamp((t - start) / glowDur));
  const reveal = easeIO(clamp((t - (start + revealDelay)) / revealDur));
  // Glow peaks right as object emerges, then settles into a soft warm ambient halo!
  const glow = glowIn * lerp(1.0, 0.42, reveal);
  return { glow, reveal };
}

/** Draw a soft luminous golden/coral bloom orb before an element appears! */
export function drawBloomGlow(ctx, x, y, radius, color, alpha) {
  if (alpha <= 0.008 || radius <= 1) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
  g.addColorStop(0, '#fbf3e2');
  g.addColorStop(0.38, color);
  g.addColorStop(1, 'rgba(239, 180, 58, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/**
 * ONE Continuous Living Atmosphere Layer across the ENTIRE 53.70s film (NEVER resets seed, NEVER pops!)
 * Smoothly shifts mood & luminance across the story:
 *   0.0 - 8.2s:   Warm honey-gold floating dust motes in loft sunbeams
 *   8.2 - 19.0s:  Warm evening fireflies & gentle sparks over twilight terrace
 *  19.0 - 26.1s:  Joyful glowing sea-breeze sparkles & drifting tiny paper hearts
 *  26.1 - 31.8s:  Radiant sunlit golden pollen motes
 *  31.8 - 53.7s:  Dreamy romantic glowing stardust, tiny hearts & firefly embers
 */
export function createGlobalAtmosphere(count = 34) {
  const rand = rng(2026);
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      x0: rand(),
      y0: rand(),
      vx: (rand() - 0.35) * 0.016,
      vy: -(0.008 + rand() * 0.018),
      r: 2.2 + rand() * 4.4,
      phase: rand() * Math.PI * 2,
      freq: 1.2 + rand() * 1.8,
      kind: i % 5, // 0,1 = soft glowing mote; 2 = 4-pt star; 3 = tiny heart; 4 = drifting bokeh
    });
  }

  function draw(ctx, W, H, t, P, beatPulse = 0) {
    // Smooth romantic intensity ramp (gentle & warm in opening loft -> richer glow as love blooms!)
    const romanceK = easeIO(clamp((t - 7.5) / 10.0));
    const chorusK = easeIO(clamp((t - 25.5) / 5.0));

    ctx.save();
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      // Continuous modular drift — NEVER jumps or resets across any scene transition!
      const px = (((it.x0 + it.vx * t + Math.sin(t * 0.45 + it.phase) * 0.018) % 1) + 1) % 1 * (W + 60) - 30;
      const py = (((it.y0 + it.vy * t) % 1) + 1) % 1 * (H + 60) - 30;
      const twinkle = 0.48 + 0.52 * Math.sin(t * it.freq + it.phase);
      const r = it.r * (1 + beatPulse * 0.14);

      // Tiny hearts smoothly bloom in ONLY once romance begins (after 8.5s) — never popping suddenly!
      if (it.kind === 3 && romanceK < 0.02) continue;

      const baseAlpha = it.kind === 3
        ? romanceK * 0.62 * twinkle
        : lerp(0.32, 0.72, chorusK * 0.6 + romanceK * 0.4) * twinkle;

      ctx.save();
      ctx.translate(px, py);

      if (it.kind === 0 || it.kind === 1 || it.kind === 4) {
        // Soft glowing firefly / sunbeam dust mote with luminous halo
        const col = it.kind === 4 ? P.primary : (it.kind === 1 ? P.cream : P.secondary);
        const haloR = r * (it.kind === 4 ? 4.2 : 3.0);
        ctx.globalAlpha = baseAlpha * 0.38;
        const g = ctx.createRadialGradient(0, 0, 0.5, 0, 0, haloR);
        g.addColorStop(0, P.cream);
        g.addColorStop(0.45, col);
        g.addColorStop(1, 'rgba(239,180,58,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, 0, haloR, 0, Math.PI * 2); ctx.fill();

        ctx.globalAlpha = baseAlpha;
        ctx.fillStyle = P.cream;
        ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
      } else if (it.kind === 2) {
        // Delicate rotating 4-point Risograph sparkle star
        ctx.rotate(t * 0.55 + it.phase);
        ctx.globalAlpha = baseAlpha * 0.85;
        ctx.fillStyle = mixHex(P.secondary, P.cream, 0.4);
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          const rr = k % 2 === 0 ? r * 1.45 : r * 0.36;
          k === 0 ? ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill();
      } else {
        // Tiny drifting romantic paper heart (fades gently in after terrace!)
        ctx.rotate(Math.sin(t * 1.1 + it.phase) * 0.25);
        ctx.globalAlpha = baseAlpha;
        ctx.fillStyle = P.primary;
        ctx.beginPath();
        ctx.moveTo(0, r);
        ctx.bezierCurveTo(-r * 1.2, 0, -r, -r, 0, -r * 0.3);
        ctx.bezierCurveTo(r, -r, r * 1.2, 0, 0, r);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  return { draw };
}

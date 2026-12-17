// Signature Tactile Paper-Cut Transitions (decoded frame-by-frame from the 3 reference videos):
//  1) Center Jagged Paper Tear Reveal (`renderPaperTear`)
//  2) Snappy Easy-Ease Whip-Pan Slide (`renderWhipPan`)
//  3) Profile Head Torn-Window Iris Zoom (`renderHeadPortalZoom`)
//  4) Spinning Risograph Sunburst Ray Explosion (`drawSunburstBackdrop`)
//  5) Infinite Concentric Torn-Newspaper Vortex Tunnel (`drawNewspaperVortex`)
import { boilStep, clamp, easeIn, easeIO, easeOut, lerp, rng, whipEase } from './lib.js';
import { makeHalftonePattern, makeTearSeam } from './riso-textures.js';

let scratchA = null;
let scratchB = null;
function ensureScratch(W, H) {
  if (!scratchA || scratchA.width !== W || scratchA.height !== H) {
    scratchA = document.createElement('canvas');
    scratchA.width = W; scratchA.height = H;
    scratchB = document.createElement('canvas');
    scratchB.width = W; scratchB.height = H;
  }
  return [scratchA, scratchB];
}

/**
 * 1) LITERAL CENTER PAPER TEAR TRANSITION (Ref 2 @ 22.1s!):
 *    Draws Scene B underneath, draws Scene A to an offscreen buffer, then RIPS Scene A down a jagged
 *    vertical deckle seam into Left & Right paper halves with white fibrous rims & deep drop shadows!
 */
export function renderPaperTear(ctx, W, H, drawSceneA, drawSceneB, prog, {
  seamX = 0.5,
  seed = 42,
  rimColor = '#f5eedc',
} = {}) {
  const k = clamp(prog);
  const [bufA] = ensureScratch(W, H);
  const gA = bufA.getContext('2d');
  gA.setTransform(1, 0, 0, 1, 0, 0);
  gA.clearRect(0, 0, W, H);
  drawSceneA(gA);

  // Underlying revealed Scene B
  ctx.save();
  drawSceneB(ctx);
  ctx.restore();

  // Rip progression: 0..0.28 = crack flashes open; 0.28..1.0 = left & right halves pull smoothly apart & tilt!
  const splitK = easeIO(clamp((k - 0.14) / 0.86));
  const sep = splitK * W * 0.62;
  const tilt = splitK * 0.12;
  const seam = makeTearSeam(H, { seed, amp: 26, step: 16 });
  const cx = W * seamX;

  const drawHalf = (side) => {
    ctx.save();
    const dx = side * sep;
    const pivotX = cx + dx;
    const pivotY = H * 0.55;
    ctx.translate(pivotX, pivotY);
    ctx.rotate(side * tilt);
    ctx.translate(-cx, -pivotY);

    const p = new Path2D();
    if (side < 0) {
      p.moveTo(-40, -20);
      p.lineTo(cx + seam[0][0], seam[0][1]);
      for (const [ox, sy] of seam) p.lineTo(cx + ox, sy);
      p.lineTo(-40, H + 20);
      p.closePath();
    } else {
      p.moveTo(W + 40, -20);
      p.lineTo(cx + seam[0][0], seam[0][1]);
      for (const [ox, sy] of seam) p.lineTo(cx + ox, sy);
      p.lineTo(W + 40, H + 20);
      p.closePath();
    }

    // Cardboard drop shadow + jagged white torn paper border!
    ctx.save();
    ctx.shadowColor = 'rgba(10, 6, 14, 0.62)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = -side * 10;
    ctx.shadowOffsetY = 10;
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 9;
    ctx.lineJoin = 'round';
    ctx.stroke(p);
    ctx.restore();

    ctx.clip(p);
    ctx.drawImage(bufA, 0, 0);
    ctx.restore();
  };

  drawHalf(-1);
  drawHalf(1);
}

/**
 * 2) SNAPPY EASY-EASE HORIZONTAL WHIP-PAN TRANSITION (Ref 3 Bellavista!):
 */
export function renderWhipPan(ctx, W, H, drawSceneA, drawSceneB, prog, dir = 1) {
  const k = whipEase(clamp(prog));
  const [bufA, bufB] = ensureScratch(W, H);
  const gA = bufA.getContext('2d'), gB = bufB.getContext('2d');
  gA.setTransform(1, 0, 0, 1, 0, 0); gA.clearRect(0, 0, W, H); drawSceneA(gA);
  gB.setTransform(1, 0, 0, 1, 0, 0); gB.clearRect(0, 0, W, H); drawSceneB(gB);

  const shift = dir * k * W;
  const speedBlur = Math.sin(clamp(prog) * Math.PI);
  ctx.save();
  ctx.drawImage(bufA, -shift, 0);
  ctx.drawImage(bufB, dir * W - shift, 0);
  // Subtle horizontal smear echo at peak whip velocity
  if (speedBlur > 0.2) {
    ctx.globalAlpha = speedBlur * 0.24;
    ctx.drawImage(bufA, -shift + dir * 24, 0);
    ctx.drawImage(bufB, dir * W - shift - dir * 24, 0);
  }
  ctx.restore();
}

/**
 * 3) SPINNING RISOGRAPH SUNBURST STRIPE EXPLOSION (Ref 1 @ 29.7s "FEEL"!):
 */
export function drawSunburstBackdrop(ctx, W, H, t, palette, { rays = 16, speed = 0.25 } = {}) {
  const cx = W * 0.5, cy = H * 0.52;
  const rad = Math.hypot(W, H) * 0.8;
  const cols = [palette.nightTop, palette.primary, palette.paper, palette.secondary];

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * speed);
  for (let i = 0; i < rays; i++) {
    const a0 = (i / rays) * Math.PI * 2;
    const a1 = ((i + 1) / rays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, rad, a0, a1);
    ctx.closePath();
    ctx.fillStyle = cols[i % cols.length];
    ctx.fill();
  }
  // Halftone overlay across rays for authentic riso print texture
  ctx.fillStyle = makeHalftonePattern(ctx, palette.ink, { spacing: 7, radius: 1.5, alpha: 0.20 });
  ctx.fillRect(-rad, -rad, rad * 2, rad * 2);
  ctx.restore();
}

/**
 * 4) INFINITE CONCENTRIC TORN-NEWSPAPER VORTEX TUNNEL (Ref 2 @ 46.8–49.3s!):
 *    Zooms continuously forward through rings of torn printed newsprint clippings into a glowing center portal!
 */
export function drawNewspaperVortex(ctx, W, H, t, palette, {
  headlines = ["EXTRA! EXTRA!", "IN HIS FEELINGS", "READ ALL ABOUT IT", "THE DAILY FEELINGS"],
  centerColor = '#c9768b',
} = {}) {
  const cx = W * 0.5, cy = H * 0.5;
  ctx.fillStyle = palette.nightTop;
  ctx.fillRect(0, 0, W, H);

  // Concentric halftone tunnel rings pulsing outward
  const numRings = 9;
  const flow = (t * 0.85) % 1;
  for (let rIdx = numRings - 1; rIdx >= 0; rIdx--) {
    const z = (rIdx + (1 - flow)) / numRings; // 0 (center) -> 1 (outer edge)
    const radius = Math.pow(z, 1.85) * Math.hypot(W, H) * 0.65 + 42;
    const scraps = 8;
    const rotBase = rIdx * 0.42 + t * (rIdx % 2 === 0 ? 0.25 : -0.2);

    for (let s = 0; s < scraps; s++) {
      const a = rotBase + (s / scraps) * Math.PI * 2;
      const sx = cx + Math.cos(a) * radius;
      const sy = cy + Math.sin(a) * radius;
      const sw = 70 + z * 240;
      const sh = 52 + z * 165;
      const isPink = (rIdx + s) % 3 === 0;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(a + Math.PI / 2 + ((s % 2) - 0.5) * 0.18);
      ctx.shadowColor = 'rgba(0,0,0,0.48)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetX = 4;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = isPink ? palette.primary : palette.paper;
      ctx.fillRect(-sw / 2, -sh / 2, sw, sh);

      // Printed newsprint headline & column stripes on every scrap!
      ctx.shadowColor = 'transparent';
      ctx.fillStyle = palette.ink;
      const fSize = Math.max(8, Math.round(sh * 0.20));
      ctx.font = `900 ${fSize}px 'RisoBlock', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(headlines[(rIdx + s) % headlines.length], 0, -sh * 0.24, sw * 0.88);

      ctx.fillStyle = 'rgba(22, 27, 36, 0.55)';
      for (let row = 0; row < 4; row++) {
        ctx.fillRect(-sw * 0.42, -sh * 0.04 + row * (sh * 0.12), sw * 0.84, Math.max(2, sh * 0.05));
      }
      ctx.restore();
    }
  }

  // Glowing riso center portal aperture
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.fillStyle = centerColor;
  ctx.fill();
  ctx.fillStyle = makeHalftonePattern(ctx, palette.ink, { spacing: 5, radius: 1.3, alpha: 0.25 });
  ctx.fill();
  ctx.restore();
}

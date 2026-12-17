// Procedural Risograph Halftone Screens, Fibrous Paper Stock Grain, Torn-Edge Polygons & Ink Palettes.
// Reproduces the authentic tactile print texture of @moodromm-style papercraft editorial videos 100% in code!
import { boilStep, rng } from './lib.js';

export const RISO_PALETTES = {
  // Palette 1: Warm Sunset Romance (Ref 1: "this is what falling in love feels like")
  sunset: {
    name: 'Sunset Romance',
    paper: '#f3e7cf',
    skyTop: '#e7b37b',
    skyBot: '#d98a63',
    nightTop: '#26172d',
    nightBot: '#462238',
    primary: '#c9384a',   // Crimson rose ink
    secondary: '#e6b84c', // Warm marigold ink
    accent: '#7a2538',    // Burgundy shadow ink
    ink: '#211520',
    tape: '#f6edd9',
    shadow: 'rgba(26, 12, 22, 0.36)',
  },
  // Palette 2: Noir Newsprint Editorial (Ref 2: "Earrings" / Newspaper Press)
  noir: {
    name: 'Noir Newsprint',
    paper: '#eae4d4',
    skyTop: '#1c293c',
    skyBot: '#4d647c',
    nightTop: '#111926',
    nightBot: '#273549',
    primary: '#c9768b',   // Dusty blush rose ink
    secondary: '#627890', // Halftone slate blue ink
    accent: '#7d1e37',    // Deep press burgundy
    ink: '#161b24',
    tape: '#eee8da',
    shadow: 'rgba(10, 14, 24, 0.44)',
  },
  // Palette 3: Bellavista Coastal Postcard (Ref 3: "Feels" / Mediterranean Summer)
  bellavista: {
    name: 'Bellavista Summer',
    paper: '#f2ead4',
    skyTop: '#f0df9c',
    skyBot: '#f3ebd3',
    nightTop: '#133733',
    nightBot: '#22524a',
    primary: '#e85b83',   // Flamingo coral pink ink
    secondary: '#2ba58e', // Riviera turquoise mint ink
    accent: '#e7b538',    // Lemon ochre ink
    ink: '#1a2726',
    tape: '#f5eedc',
    shadow: 'rgba(18, 36, 32, 0.32)',
  },
};

/**
 * Create a 45°-rotated Risograph circular halftone dot screen CanvasPattern!
 */
export function makeHalftonePattern(ctx, color, { spacing = 7, radius = 2.0, angle = Math.PI / 4, alpha = 0.55 } = {}) {
  const s = spacing * 2;
  const cv = document.createElement('canvas');
  cv.width = s;
  cv.height = s;
  const g = cv.getContext('2d');
  g.globalAlpha = alpha;
  g.fillStyle = color;
  // Staggered 45° halftone dot grid
  const pts = [[0, 0], [spacing, spacing], [s, 0], [0, s], [s, s]];
  for (const [x, y] of pts) {
    g.beginPath();
    g.arc(x, y, radius, 0, Math.PI * 2);
    g.fill();
  }
  const pat = ctx.createPattern(cv, 'repeat');
  if (pat && pat.setTransform && angle !== Math.PI / 4) {
    const m = new DOMMatrix().rotate((angle * 180) / Math.PI);
    pat.setTransform(m);
  }
  return pat;
}

/**
 * Generate 3 fibrous recycled paper texture frames so global grain subtly "boils" at 10 fps!
 */
export function createPaperGrainAtlas(w = 320, h = 320) {
  const frames = [];
  for (let f = 0; f < 3; f++) {
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d');
    const rand = rng(9001 + f * 733);

    // Subtle warm paper speckles
    const img = g.createImageData(w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = 228 + Math.floor((rand() - 0.5) * 34);
      d[i] = Math.min(255, n + 4);
      d[i + 1] = Math.min(255, n + 1);
      d[i + 2] = Math.max(0, n - 5);
      d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);

    // Fine recycled organic paper fibers & tiny riso ink flecks!
    for (let i = 0; i < 160; i++) {
      const x = rand() * w, y = rand() * h;
      const len = 3 + rand() * 11;
      const ang = rand() * Math.PI * 2;
      g.strokeStyle = rand() > 0.5 ? 'rgba(90, 72, 54, 0.11)' : 'rgba(255, 250, 240, 0.25)';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }
    frames.push(cv);
  }
  return {
    frames,
    /** Apply subtle living paper stock grain + warm print vignette over the whole canvas. */
    overlay(ctx, W, H, t, { strength = 0.20, halftoneDotOverlay = true, vignette = 0.22 } = {}) {
      const fi = Math.abs(boilStep(t, 9)) % frames.length;
      const pat = ctx.createPattern(frames[fi], 'repeat');
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = strength;
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, W, H);

      if (halftoneDotOverlay) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.055;
        ctx.fillStyle = makeHalftonePattern(ctx, '#1b141d', { spacing: 6, radius: 1.15, alpha: 1 });
        ctx.fillRect(0, 0, W, H);
      }

      // Soft photographic lens / print-press edge vignette
      if (vignette > 0) {
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = 1;
        const grd = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.34, W * 0.5, H * 0.5, Math.hypot(W, H) * 0.56);
        grd.addColorStop(0, 'rgba(255,255,255,1)');
        grd.addColorStop(1, `rgba(28, 18, 28, ${1 - vignette})`);
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();
    },
  };
}

/**
 * Build a jagged hand-torn paper rectangle Path2D (subtle deckle edge on selected sides!).
 */
export function tornRectPath(x, y, w, h, { seed = 11, jag = 3.5, step = 10, sides = 'all' } = {}) {
  const rand = rng(seed);
  const p = new Path2D();
  const has = (s) => sides === 'all' || sides.includes(s);

  p.moveTo(x, y);
  // Top
  if (has('top')) {
    for (let px = x + step; px < x + w; px += step) p.lineTo(px, y + (rand() - 0.5) * jag * 2);
  }
  p.lineTo(x + w, y);
  // Right
  if (has('right')) {
    for (let py = y + step; py < y + h; py += step) p.lineTo(x + w + (rand() - 0.5) * jag * 2, py);
  }
  p.lineTo(x + w, y + h);
  // Bottom
  if (has('bottom')) {
    for (let px = x + w - step; px > x; px -= step) p.lineTo(px, y + h + (rand() - 0.5) * jag * 2);
  }
  p.lineTo(x, y + h);
  // Left
  if (has('left')) {
    for (let py = y + h - step; py > y; py -= step) p.lineTo(x + (rand() - 0.5) * jag * 2, py);
  }
  p.closePath();
  return p;
}

/**
 * Draw ANY Path2D as an authentic Risograph Paper Cutout:
 *   1) Warm directional cardboard drop shadow
 *   2) Jagged/crisp white paper deckle border
 *   3) Solid fill + optional halftone dot screen + optional ink outline!
 */
export function drawPaperCutout(ctx, path, fill, {
  rimColor = '#f7f1e3',
  rimWidth = 3.5,
  inkColor = null,
  inkWidth = 1.6,
  shadow = 'rgba(20, 12, 22, 0.36)',
  shadowBlur = 12,
  shadowX = 6,
  shadowY = 8,
  halftoneColor = null,
  halftoneSpacing = 7,
  halftoneRadius = 1.9,
  halftoneAlpha = 0.32,
} = {}) {
  ctx.save();
  // Drop shadow + white deckle paper rim
  if (shadow) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = shadowBlur;
    ctx.shadowOffsetX = shadowX;
    ctx.shadowOffsetY = shadowY;
  }
  if (rimWidth > 0 && rimColor) {
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = rimWidth * 2;
    ctx.lineJoin = 'round';
    ctx.stroke(path);
  }
  ctx.fillStyle = fill;
  ctx.fill(path);

  // Reset shadow for halftone print screening & crisp ink linework inside cutout
  ctx.shadowColor = 'transparent';
  if (halftoneColor) {
    ctx.save();
    ctx.clip(path);
    ctx.fillStyle = makeHalftonePattern(ctx, halftoneColor, {
      spacing: halftoneSpacing, radius: halftoneRadius, alpha: halftoneAlpha,
    });
    ctx.fill(path);
    ctx.restore();
  }
  if (inkColor && inkWidth > 0) {
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = inkWidth;
    ctx.lineJoin = 'round';
    ctx.stroke(path);
  }
  ctx.restore();
}

/** Generate a jagged vertical tear seam array of [xOffset, y] points from top to bottom of canvas. */
export function makeTearSeam(H, { seed = 42, amp = 22, step = 16 } = {}) {
  const rand = rng(seed);
  const pts = [];
  let drift = 0;
  for (let y = -10; y <= H + 20; y += step) {
    drift = drift * 0.72 + (rand() - 0.5) * amp;
    pts.push([drift + (rand() - 0.5) * amp * 0.65, y]);
  }
  return pts;
}

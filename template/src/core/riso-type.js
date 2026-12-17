// 3-Voice Editorial Risograph Typography Engine (decoded from @moodromm reference videos):
//  1) Torn-Paper Label Tape Subtitles (`drawTapeStrip`)
//  2) Expressive Halftone Italic Serif Hero Words (`drawRisoSerif`)
//  3) 3D Extruded Block Impact Headlines (`drawExtruded3DType`)
//  4) Slamming Distressed Ink Rubber Stamps (`drawRubberStamp`)
import { boilStep, clamp, easeOut, rng, spring } from './lib.js';
import { drawPaperCutout, makeHalftonePattern, tornRectPath } from './riso-textures.js';

/**
 * 1) Narrow hand-torn cream tape strip pinned on screen with condensed bold uppercase text
 *    revealing word-by-word or wiping smoothly from left to right!
 */
export function drawTapeStrip(ctx, text, x, y, prog = 1, {
  fontSize = 18,
  bg = '#f5eedc',
  ink = '#231820',
  rot = -0.015,
  align = 'left', // 'left' | 'center' | 'right'
  seed = 77,
  padX = 16,
  padY = 7,
} = {}) {
  const k = easeOut(clamp(prog));
  if (k <= 0.01) return;

  ctx.save();
  ctx.font = `900 ${fontSize}px 'RisoBlock', 'Arial Narrow', sans-serif`;
  const upper = text.toUpperCase();
  const tw = ctx.measureText(upper).width;
  const fullW = tw + padX * 2;
  const h = fontSize + padY * 2;
  const drawW = Math.max(12, fullW * k);

  let ox = x;
  if (align === 'center') ox = x - fullW / 2;
  else if (align === 'right') ox = x - fullW;

  ctx.translate(ox + fullW / 2, y);
  ctx.rotate(rot);
  ctx.translate(-fullW / 2, -h / 2);

  const p = tornRectPath(0, 0, drawW, h, { seed, jag: 2.6, step: 7, sides: 'left,right' });
  drawPaperCutout(ctx, p, bg, {
    rimWidth: 0,
    shadow: 'rgba(18, 10, 18, 0.30)',
    shadowBlur: 7,
    shadowX: 3,
    shadowY: 4,
  });

  // Reveal clipped uppercase editorial ink
  ctx.save();
  ctx.clip(p);
  ctx.fillStyle = ink;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(upper, padX, h * 0.54);
  ctx.restore();
  ctx.restore();
}

/**
 * 2) Expressive Italic Editorial Serif Hero Word with Risograph halftone fill & slight ink misregistration!
 */
export function drawRisoSerif(ctx, text, x, y, size, {
  color = '#2ba58e',
  shadowColor = '#1c282a',
  halftoneColor = '#f5eedc',
  rot = -0.02,
  prog = 1,
  t = 0,
  align = 'center',
} = {}) {
  const sc = spring(clamp(prog), 1.25);
  if (sc <= 0.01) return;
  const b = boilStep(t, 10);
  const jx = ((b * 17) % 3 - 1) * 0.7;
  const jy = ((b * 31) % 3 - 1) * 0.7;

  ctx.save();
  ctx.translate(x + jx, y + jy);
  ctx.rotate(rot);
  ctx.scale(sc, sc);
  ctx.font = `italic 700 ${size}px 'RisoSerif', Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';

  // Misregistered print-plate dark ink offset
  ctx.fillStyle = shadowColor;
  ctx.fillText(text, 4, 4);

  // Main colored riso ink fill + halftone dot screen strictly inside letter glyphs!
  ctx.fillStyle = color;
  ctx.fillText(text, 0, 0);
  ctx.fillStyle = makeHalftonePattern(ctx, halftoneColor, { spacing: 5, radius: 1.2, alpha: 0.36 });
  ctx.fillText(text, 0, 0);

  // Crisp subtle paper rim / ink outline
  ctx.strokeStyle = shadowColor;
  ctx.lineWidth = Math.max(1.2, size * 0.025);
  ctx.strokeText(text, 0, 0);
  ctx.restore();
}

/**
 * 3) Thick 3D Extruded Block Impact Headline ("EXTRA, EXTRA!", "FEEL", "SCARED", "SUN")
 *    with multi-step dark 3D extrusion, halftone dot face, and slam-from-camera scale spring!
 */
export function drawExtruded3DType(ctx, text, x, y, size, {
  faceColor = '#e85b83',
  sideColor = '#4a1426',
  outlineColor = '#190c14',
  halftoneColor = '#7d1e37',
  depth = 16,
  dx = 0.72,
  dy = 0.68,
  rot = -0.05,
  skewX = -0.08,
  prog = 1,
  slam = false,
} = {}) {
  const k = clamp(prog);
  if (k <= 0.005) return;
  const sc = slam ? (1 + (1 - easeOut(k)) * 1.85) : spring(k, 1.45);
  const alpha = clamp(k / 0.14);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.transform(1, 0, skewX, 1, 0, 0);
  ctx.scale(sc, sc);

  ctx.font = `900 ${size}px 'RisoBlock', Impact, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const upper = text.toUpperCase();

  // Soft cast drop shadow behind extrusion
  ctx.save();
  ctx.shadowColor = 'rgba(12, 6, 14, 0.48)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = depth * dx + 6;
  ctx.shadowOffsetY = depth * dy + 8;
  ctx.fillStyle = sideColor;
  ctx.fillText(upper, depth * dx, depth * dy);
  ctx.restore();

  // Solid 3D extrusion layers from back to front
  for (let i = depth; i >= 1; i--) {
    ctx.fillStyle = i === depth ? outlineColor : sideColor;
    ctx.fillText(upper, i * dx, i * dy);
  }

  // Front face + halftone texture + crisp dark ink outline
  ctx.fillStyle = faceColor;
  ctx.fillText(upper, 0, 0);
  ctx.fillStyle = makeHalftonePattern(ctx, halftoneColor, { spacing: 6, radius: 1.5, alpha: 0.28 });
  ctx.fillText(upper, 0, 0);

  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = Math.max(2, size * 0.032);
  ctx.lineJoin = 'round';
  ctx.strokeText(upper, 0, 0);
  ctx.restore();
}

/**
 * 4) Slamming Distressed Ink Rubber Stamp ("CLICHÉ", "OWED", "PAID IN FULL")!
 */
export function drawRubberStamp(ctx, text, subtext, x, y, prog = 1, {
  color = '#c93244',
  rot = -0.11,
  size = 54,
  seed = 303,
} = {}) {
  const k = clamp(prog);
  if (k <= 0.01) return;
  // Slam down from oversized -> punch recoil -> settle!
  const sc = k < 0.25 ? (2.35 - easeOut(k / 0.25) * 1.43) : (0.92 + spring((k - 0.25) / 0.75, 1.3) * 0.08);
  const alpha = clamp(k / 0.12) * 0.90;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(sc, sc);

  ctx.font = `900 ${size}px 'RisoBlock', Impact, sans-serif`;
  const upper = text.toUpperCase();
  const tw = ctx.measureText(upper).width;
  const bw = tw + 46;
  const bh = size + (subtext ? 40 : 24);

  // Double distressed stamp border
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
  ctx.lineWidth = 2;
  ctx.strokeRect(-bw / 2 + 7, -bh / 2 + 7, bw - 14, bh - 14);

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(upper, 0, subtext ? -8 : 2);

  if (subtext) {
    ctx.font = `700 ${Math.round(size * 0.24)}px 'RisoMono', monospace`;
    ctx.fillText(subtext.toUpperCase(), 0, bh / 2 - 17);
  }

  // Distressed ink splatter & paper-tooth speckles around stamp!
  const rand = rng(seed);
  for (let i = 0; i < 42; i++) {
    const sx = (rand() - 0.5) * (bw + 44);
    const sy = (rand() - 0.5) * (bh + 36);
    const r = 0.8 + rand() * 2.2;
    ctx.fillStyle = rand() > 0.35 ? color : 'rgba(245, 238, 220, 0.55)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Reusable Tactile Papercraft Illustrations & Physical Print Props (100% Procedural Code!)
// Covers all signature motifs observed across the 3 reference videos:
//  - Riso Sky + Halftone Crescent/Striped Sun + Multiplane European/Coastal Skyline (Day -> Night morph!)
//  - Illustrated Cutout Silhouettes (glowing aura, walking on 2s, split hearts)
//  - Crumpling Notebook Page -> Paper Ball Arcing into Trash Can
//  - Unrolling Serrated Thermal Receipt + Barcode + Rubber Stamp
//  - Unfolding Halftone Front-Page Newspaper Broadsheet
//  - Cupped Illustrated Hands Cradling an Origami Folded Paper Heart
//  - Vintage Stamped Postcard / Polaroid + Ferris Wheel & Fireworks!
import { boilStep, clamp, easeIO, easeOut, lerp, mixHex, rng, spring } from './lib.js';
import { drawPaperCutout, makeHalftonePattern, tornRectPath } from './riso-textures.js';
import { drawRubberStamp } from './riso-type.js';

/**
 * Risograph Sky Backdrop with seamless Day -> Night morph, 45° halftone bands, stars, & halftone moon/sun!
 */
export function drawRisoSky(ctx, W, H, t, palette, { night = 0, stripedSun = false } = {}) {
  const nk = clamp(night);
  const topCol = mixHex(palette.skyTop, palette.nightTop, nk);
  const botCol = mixHex(palette.skyBot, palette.nightBot, nk);

  const grd = ctx.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, topCol);
  grd.addColorStop(1, botCol);
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, H);

  // Subtle halftone sky shading band across upper half
  ctx.save();
  ctx.fillStyle = makeHalftonePattern(ctx, nk > 0.5 ? '#ffffff' : palette.accent, {
    spacing: 8, radius: 1.4, alpha: nk > 0.5 ? 0.06 : 0.11,
  });
  ctx.fillRect(0, 0, W, H * 0.72);

  // Twinkling printed stars when night > 0.25
  if (nk > 0.25) {
    const rand = rng(515);
    ctx.globalAlpha = (nk - 0.25) / 0.75;
    for (let i = 0; i < 48; i++) {
      const sx = rand() * W, sy = rand() * H * 0.62;
      const tw = 0.55 + 0.45 * Math.sin(t * 3.2 + i * 2.1);
      const r = (1.1 + rand() * 2.0) * tw;
      ctx.fillStyle = palette.paper;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Iconic Striped Sun (Bellavista Ref 3) OR Halftone Crescent Moon (Sunset/Night Ref 1 & 2)!
  if (stripedSun && nk < 0.7) {
    const sx = W * 0.82, sy = H * 0.34, sr = Math.min(W, H) * 0.095;
    ctx.save();
    ctx.globalAlpha = 1 - nk;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = palette.primary;
    ctx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
    ctx.fillStyle = palette.secondary;
    for (let y = sy - sr; y < sy + sr; y += 16) ctx.fillRect(sx - sr, y, sr * 2, 6);
    ctx.fillStyle = palette.accent;
    for (let y = sy - sr + 8; y < sy + sr; y += 22) ctx.fillRect(sx - sr, y, sr * 2, 4);
    ctx.restore();
  } else {
    // Halftone crescent moon (signature motif of Ref 1!)
    const mx = W * 0.78, my = H * 0.20, mr = Math.min(W, H) * 0.048;
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = palette.paper;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + mr * 0.32, my - mr * 0.08, mr * 0.88, 0, Math.PI * 2);
    ctx.fillStyle = topCol;
    ctx.fill();
    ctx.fillStyle = makeHalftonePattern(ctx, palette.paper, { spacing: 5, radius: 1.0, alpha: 0.32 });
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Multiplane Papercraft Town Skyline (European rooftops / pastel Mediterranean coastal facades + glowing windows!)
 */
export function drawCitySkyline(ctx, W, H, yBase, t, palette, {
  panX = 0,
  night = 0,
  pastel = false,
  seed = 101,
} = {}) {
  const rand = rng(seed);
  const nk = clamp(night);
  const bCols = pastel
    ? [palette.primary, palette.secondary, palette.accent, palette.paper]
    : [mixHex('#e5ccb0', '#2b1b32', nk), mixHex('#d89b7e', '#38213d', nk), mixHex('#c96864', '#221429', nk)];

  // Far ridge layer (0.35x parallax)
  ctx.save();
  ctx.translate(-panX * 0.35, 0);
  for (let i = -2; i < 18; i++) {
    const bx = i * 115;
    const bw = 74 + rand() * 52;
    const bh = 90 + rand() * 140;
    const isTower = i % 5 === 2;
    const col = bCols[i % bCols.length];

    const p = new Path2D();
    if (isTower) {
      p.moveTo(bx, yBase);
      p.lineTo(bx, yBase - bh - 55);
      p.lineTo(bx + bw * 0.5, yBase - bh - 115);
      p.lineTo(bx + bw, yBase - bh - 55);
      p.lineTo(bx + bw, yBase);
      p.closePath();
    } else {
      const gable = 22 + rand() * 24;
      p.moveTo(bx, yBase);
      p.lineTo(bx, yBase - bh);
      p.lineTo(bx + bw * 0.5, yBase - bh - gable);
      p.lineTo(bx + bw, yBase - bh);
      p.lineTo(bx + bw, yBase);
      p.closePath();
    }
    drawPaperCutout(ctx, p, col, {
      rimColor: nk > 0.55 ? 'rgba(245,235,215,0.22)' : palette.paper,
      rimWidth: pastel ? 2.2 : 1.6,
      inkColor: palette.ink,
      inkWidth: pastel ? 1.5 : 0.9,
      shadowBlur: 8, shadowX: 4, shadowY: 5,
      halftoneColor: palette.ink, halftoneSpacing: 7, halftoneRadius: 1.4, halftoneAlpha: 0.16,
    });

    // Shuttered daylight windows or glowing golden night windows!
    const cols = Math.max(2, Math.floor(bw / 26));
    const rows = Math.max(2, Math.floor(bh / 34));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() > 0.72) continue;
        const wx = bx + 12 + c * ((bw - 24) / cols);
        const wy = yBase - bh + 16 + r * 28;
        ctx.fillStyle = nk > 0.4 ? '#f7d66b' : (pastel ? palette.secondary : palette.ink);
        ctx.fillRect(wx, wy, 10, 15);
      }
    }
    if (isTower) {
      ctx.beginPath();
      ctx.arc(bx + bw * 0.5, yBase - bh - 34, 13, 0, Math.PI * 2);
      ctx.fillStyle = nk > 0.4 ? '#f7d66b' : palette.paper;
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * Illustrated Cutout Silhouette Person (side-profile or standing figure with deckle paper rim & optional golden aura!).
 */
export function drawSilhouetteFigure(ctx, x, y, h, {
  color = '#242f42',
  accentColor = '#c9384a',
  rimColor = '#f5eedc',
  auraColor = null,
  facing = 1, // 1 = right, -1 = left
  walkPhase = 0,
  heartGlow = false,
  t = 0,
} = {}) {
  const b = boilStep(t, 8);
  const w = h * 0.34;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);

  if (auraColor) {
    const grd = ctx.createRadialGradient(0, -h * 0.78, h * 0.05, 0, -h * 0.78, h * 0.42);
    grd.addColorStop(0, auraColor);
    grd.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, -h * 0.78, h * 0.42, 0, Math.PI * 2);
    ctx.fill();
  }

  const stride = Math.sin(Math.floor(walkPhase * 4) / 4 * Math.PI * 2) * (h * 0.08);
  const body = new Path2D();
  // Stylized editorial coat silhouette
  body.moveTo(-w * 0.36, -h * 0.66);
  body.quadraticCurveTo(0, -h * 0.71, w * 0.36, -h * 0.66);
  body.lineTo(w * 0.46, -h * 0.24);
  body.lineTo(w * 0.24 + stride, 0);
  body.lineTo(w * 0.04 + stride, 0);
  body.lineTo(0, -h * 0.25);
  body.lineTo(-w * 0.06 - stride, 0);
  body.lineTo(-w * 0.26 - stride, 0);
  body.lineTo(-w * 0.44, -h * 0.24);
  body.closePath();

  // Head + hair wave cutout
  const head = new Path2D();
  const hy = -h * 0.80 + (b % 2) * 1.2;
  head.arc(0, hy, h * 0.115, 0, Math.PI * 2);

  drawPaperCutout(ctx, body, color, {
    rimColor, rimWidth: 2.5, shadowBlur: 12, shadowX: 5, shadowY: 7,
    halftoneColor: accentColor, halftoneSpacing: 6, halftoneRadius: 1.5, halftoneAlpha: 0.28,
  });
  drawPaperCutout(ctx, head, color, {
    rimColor, rimWidth: 2.5, shadowBlur: 10, shadowX: 4, shadowY: 5,
  });

  if (heartGlow) {
    ctx.save();
    ctx.translate(0, -h * 0.46);
    const hs = h * 0.14;
    ctx.beginPath();
    ctx.moveTo(0, hs * 0.55);
    ctx.bezierCurveTo(-hs, 0, -hs * 0.85, -hs * 0.85, 0, -hs * 0.28);
    ctx.bezierCurveTo(hs * 0.85, -hs * 0.85, hs, 0, 0, hs * 0.55);
    ctx.fillStyle = accentColor;
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Crumpling Ruled Notebook Paper -> Stop-Motion Crumpled Ball Arcing into a Red Trash Can (Ref 1 @ 14.8–17.8s)!
 */
export function drawNotebookCrumple(ctx, W, H, word, prog, t, palette) {
  const k = clamp(prog);
  const cx = W * 0.50, cy = H * 0.46;
  const binX = W * 0.77, binY = H * 0.74;

  // Red trash bin enters right as toss begins
  const binK = easeOut(clamp((k - 0.52) / 0.22));
  if (binK > 0.01) {
    ctx.save();
    ctx.translate(binX, lerp(H + 100, binY, binK));
    const binP = new Path2D();
    binP.moveTo(-64, -75); binP.lineTo(64, -75); binP.lineTo(48, 78); binP.lineTo(-48, 78); binP.closePath();
    drawPaperCutout(ctx, binP, palette.primary, {
      rimColor: palette.paper, rimWidth: 2.5, inkColor: palette.ink, inkWidth: 2,
      halftoneColor: palette.ink, halftoneSpacing: 6, halftoneRadius: 1.4, halftoneAlpha: 0.24,
    });
    ctx.fillStyle = palette.paper;
    ctx.font = `900 13px 'RisoMono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('RISO PRESS', 0, 14);
    ctx.restore();
  }

  if (k < 0.52) {
    // Stage 1: Lined cream notebook sheet pops in & tilts slightly before crumpling
    const inK = spring(clamp(k / 0.24), 1.3);
    const tilt = clamp((k - 0.34) / 0.18) * -0.14;
    const nw = 320, nh = 230;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.scale(inK, inK);
    const page = tornRectPath(-nw / 2, -nh / 2, nw, nh, { seed: 64, jag: 3.5, step: 9, sides: 'top' });
    drawPaperCutout(ctx, page, palette.paper, {
      rimWidth: 0, inkColor: 'rgba(30,20,25,0.2)', inkWidth: 1, shadowBlur: 18, shadowX: 8, shadowY: 12,
    });
    // Blue notebook horizontal lines & red margin line!
    ctx.save();
    ctx.clip(page);
    ctx.strokeStyle = 'rgba(70, 120, 170, 0.35)';
    ctx.lineWidth = 1.3;
    for (let y = -nh / 2 + 34; y < nh / 2; y += 22) {
      ctx.beginPath(); ctx.moveTo(-nw / 2, y); ctx.lineTo(nw / 2, y); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(205, 65, 75, 0.45)';
    ctx.beginPath(); ctx.moveTo(-nw / 2 + 44, -nh / 2); ctx.lineTo(-nw / 2 + 44, nh / 2); ctx.stroke();

    // Big bold printed word on the page
    if (k > 0.18) {
      ctx.fillStyle = palette.ink;
      ctx.font = `900 58px 'RisoBlock', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(word.toUpperCase(), 6, 8);
    }
    ctx.restore();
    ctx.restore();
  } else {
    // Stage 2: Stop-motion crumpled paper ball + dotted parabola arc into the trash bin!
    const tossK = clamp((k - 0.56) / 0.42);
    const px = lerp(cx, binX, tossK);
    const py = lerp(cy - 20, binY - 58, tossK) - Math.sin(tossK * Math.PI) * 155;

    // Dotted cream trajectory arc trailing behind paper ball
    ctx.save();
    ctx.fillStyle = palette.secondary;
    for (let i = 1; i <= 10; i++) {
      const dk = (i / 11) * tossK;
      const dx = lerp(cx, binX, dk);
      const dy = lerp(cy - 20, binY - 58, dk) - Math.sin(dk * Math.PI) * 155;
      ctx.beginPath();
      ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Jagged stop-motion crumpled polygon (re-seeded at 10 fps!)
    const bStep = boilStep(t, 10);
    const rand = rng(500 + bStep * 31);
    const rBall = lerp(66, 38, clamp((k - 0.52) / 0.18));
    const ball = new Path2D();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const rr = rBall * (0.72 + rand() * 0.38);
      const vx = px + Math.cos(a) * rr, vy = py + Math.sin(a) * rr;
      i === 0 ? ball.moveTo(vx, vy) : ball.lineTo(vx, vy);
    }
    ball.closePath();
    drawPaperCutout(ctx, ball, palette.paper, {
      rimWidth: 0, inkColor: palette.ink, inkWidth: 2, shadowBlur: 14, shadowX: 6, shadowY: 8,
      halftoneColor: palette.ink, halftoneSpacing: 6, halftoneRadius: 1.5, halftoneAlpha: 0.25,
    });
    // Inner crease lines
    ctx.strokeStyle = palette.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px - rBall * 0.45, py - rBall * 0.2);
    ctx.lineTo(px + rBall * 0.15, py + rBall * 0.1);
    ctx.lineTo(px + rBall * 0.4, py - rBall * 0.35);
    ctx.stroke();
  }
}

/**
 * Unrolling Serrated-Edge Thermal Receipt Printer + Barcode + Rubber Stamp (Ref 3 @ 17.6–20.5s)!
 */
export function drawThermalReceipt(ctx, W, H, title, items, prog, stampProg, palette) {
  const k = easeOut(clamp(prog));
  const cx = W * 0.5, topY = H * 0.14;
  const rw = 350, maxH = 440;
  const curH = Math.max(40, maxH * k);

  // Pink printer slot header
  const slot = new Path2D();
  slot.rect(cx - 240, 0, 480, topY + 12);
  drawPaperCutout(ctx, slot, palette.primary, {
    rimWidth: 0, inkColor: palette.ink, inkWidth: 2, shadowBlur: 14, shadowX: 0, shadowY: 8,
  });
  ctx.fillStyle = palette.secondary;
  ctx.fillRect(cx - 195, topY - 12, 390, 22);
  ctx.strokeStyle = palette.ink;
  ctx.strokeRect(cx - 195, topY - 12, 390, 22);

  // Serrated-edge thermal receipt paper rolling out downward!
  const p = new Path2D();
  p.moveTo(cx - rw / 2, topY + 6);
  p.lineTo(cx + rw / 2, topY + 6);
  p.lineTo(cx + rw / 2, topY + curH);
  for (let x = cx + rw / 2; x > cx - rw / 2; x -= 14) {
    p.lineTo(x - 7, topY + curH - 8);
    p.lineTo(x - 14, topY + curH);
  }
  p.closePath();

  drawPaperCutout(ctx, p, palette.paper, {
    rimWidth: 0, inkColor: 'rgba(20,30,28,0.22)', inkWidth: 1, shadowBlur: 20, shadowX: 8, shadowY: 14,
  });

  ctx.save();
  ctx.clip(p);
  ctx.fillStyle = palette.ink;
  ctx.textAlign = 'center';
  ctx.font = `700 14px 'RisoMono', monospace`;
  ctx.fillText('★  NO. 0815  ★', cx, topY + 46);

  ctx.fillStyle = palette.secondary;
  ctx.font = `italic 700 44px 'RisoSerif', Georgia, serif`;
  ctx.fillText(title, cx, topY + 104);

  ctx.fillStyle = palette.ink;
  ctx.fillRect(cx - 135, topY + 132, 270, 2);

  // Itemized receipt rows
  ctx.font = `700 15px 'RisoMono', monospace`;
  items.forEach(([label, val], idx) => {
    const ry = topY + 168 + idx * 30;
    ctx.textAlign = 'left';
    ctx.fillText(label.toUpperCase(), cx - 135, ry);
    ctx.textAlign = 'right';
    ctx.fillText(val, cx + 135, ry);
  });

  // Crisp thermal barcode at bottom
  const by = topY + 345;
  const rand = rng(815);
  for (let x = cx - 110; x < cx + 110; x += 6) {
    const bw = rand() > 0.45 ? 3.5 : 1.5;
    ctx.fillRect(x, by, bw, 44);
  }
  ctx.textAlign = 'center';
  ctx.font = `700 13px 'RisoMono', monospace`;
  ctx.fillText('KEEP THIS ONE · NO REFUNDS', cx, by + 64);

  if (stampProg > 0.01) {
    drawRubberStamp(ctx, 'OWED', 'THIS MOMENT', cx + 16, topY + 255, stampProg, {
      color: palette.primary, size: 42, rot: -0.14,
    });
  }
  ctx.restore();
}

/**
 * Unfolding Front-Page Newspaper Broadsheet with Halftone Bench Photo & Typewriter Headline (Ref 2 @ 29.5s)!
 */
export function drawNewspaperSheet(ctx, W, H, masthead, headline1, headline2, prog, palette) {
  const k = spring(clamp(prog), 1.25);
  const nw = W * 0.84, nh = H * 0.86;
  ctx.save();
  ctx.translate(W * 0.5, H * 0.52);
  ctx.scale(k, k);
  ctx.rotate(-0.012);

  const p = tornRectPath(-nw / 2, -nh / 2, nw, nh, { seed: 91, jag: 2.5, step: 14, sides: 'all' });
  drawPaperCutout(ctx, p, palette.paper, {
    rimWidth: 0, inkColor: palette.ink, inkWidth: 2, shadowBlur: 24, shadowX: 10, shadowY: 14,
  });

  ctx.save();
  ctx.clip(p);
  const pad = 42;
  ctx.fillStyle = palette.ink;
  ctx.font = `700 16px 'RisoMono', monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(`★  ${masthead.toUpperCase()}  ★   LATE EDITION · 5¢`, 0, -nh / 2 + 34);
  ctx.fillRect(-nw / 2 + pad, -nh / 2 + 52, nw - pad * 2, 4);

  // Giant bold broadsheet headline wiping in!
  const typeK = clamp((prog - 0.15) / 0.55);
  const full1 = headline1.toUpperCase(), full2 = headline2.toUpperCase();
  const n1 = Math.ceil(full1.length * clamp(typeK * 2));
  const n2 = Math.ceil(full2.length * clamp((typeK - 0.45) * 2));
  ctx.textAlign = 'left';
  ctx.font = `900 ${Math.round(W * 0.068)}px 'RisoBlock', sans-serif`;
  ctx.fillStyle = palette.ink;
  ctx.fillText(full1.slice(0, n1), -nw / 2 + pad, -nh / 2 + 128);
  ctx.fillStyle = palette.accent;
  ctx.fillText(full2.slice(0, n2), -nw / 2 + pad, -nh / 2 + 216);
  ctx.fillStyle = palette.ink;
  ctx.fillRect(-nw / 2 + pad, -nh / 2 + 252, nw - pad * 2, 3);

  // Left halftone newspaper photo (lonely streetlamp + bench silhouette!)
  const px = -nw / 2 + pad, py = -nh / 2 + 276, pw = nw * 0.56, ph = nh * 0.44;
  ctx.fillStyle = '#d7d1c3';
  ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = makeHalftonePattern(ctx, palette.ink, { spacing: 7, radius: 2.3, alpha: 0.72 });
  ctx.fillRect(px, py, pw, ph);
  // Glowing radial streetlamp halo in halftone photo!
  const lampG = ctx.createRadialGradient(px + pw * 0.28, py + ph * 0.35, 8, px + pw * 0.28, py + ph * 0.35, pw * 0.34);
  lampG.addColorStop(0, palette.paper);
  lampG.addColorStop(1, 'rgba(234,228,212,0)');
  ctx.fillStyle = lampG;
  ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = palette.ink;
  ctx.fillRect(px + pw * 0.27, py + ph * 0.30, 8, ph * 0.68);
  ctx.fillRect(px + pw * 0.38, py + ph * 0.70, pw * 0.36, 12);
  ctx.fillRect(px + pw * 0.38, py + ph * 0.60, pw * 0.36, 8);
  ctx.beginPath(); ctx.arc(px + pw * 0.52, py + ph * 0.52, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(px + pw * 0.48, py + ph * 0.58, 22, ph * 0.34);
  ctx.strokeStyle = palette.ink; ctx.lineWidth = 4;
  ctx.strokeRect(px, py, pw, ph);

  // Right editorial copy bars
  const cxR = px + pw + 28;
  ctx.fillStyle = palette.ink;
  ctx.font = `900 28px 'RisoBlock', sans-serif`;
  ctx.fillText('LOCAL BOY', cxR, py + 32);
  ctx.fillText('NEVER HAD', cxR, py + 66);
  ctx.fillText('THE HEART', cxR, py + 100);
  for (let row = 0; row < 8; row++) {
    ctx.fillRect(cxR, py + 124 + row * 18, (nw - pad * 2 - pw - 32) * (row % 3 === 2 ? 0.65 : 0.96), 8);
  }
  ctx.restore();
  ctx.restore();
}

/**
 * Illustrated Paper-Cut Cupped Hands Cradling a Folded Origami Heart (Ref 1 @ 37.1s)!
 */
export function drawCuppedHandsHeart(ctx, W, H, prog, t, palette) {
  const cx = W * 0.5, cy = H * 0.76;
  const openK = easeIO(clamp(prog));

  ctx.save();
  // Soft warm glow behind heart
  const grd = ctx.createRadialGradient(cx, cy - 110, 12, cx, cy - 110, 190);
  grd.addColorStop(0, 'rgba(232, 184, 76, 0.55)');
  grd.addColorStop(1, 'rgba(232, 184, 76, 0)');
  ctx.fillStyle = grd;
  ctx.beginPath(); ctx.arc(cx, cy - 110, 190, 0, Math.PI * 2); ctx.fill();

  // Left & right stylized paper-cut hands
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + side * lerp(22, 58, openK), cy);
    ctx.rotate(side * lerp(0.06, 0.22, openK));
    const hand = new Path2D();
    hand.moveTo(-42, 120);
    hand.lineTo(-46, -20);
    hand.quadraticCurveTo(-50, -95, -24, -108);
    hand.quadraticCurveTo(-6, -112, 2, -62);
    hand.quadraticCurveTo(14, -116, 32, -104);
    hand.quadraticCurveTo(54, -88, 48, 24);
    hand.lineTo(34, 120);
    hand.closePath();
    drawPaperCutout(ctx, hand, '#e9b97e', {
      rimColor: palette.paper, rimWidth: 2.2, inkColor: palette.ink, inkWidth: 2,
      halftoneColor: palette.primary, halftoneSpacing: 7, halftoneRadius: 1.4, halftoneAlpha: 0.24,
    });
    ctx.restore();
  }

  // Folded Origami Red Paper Heart pulsing gently between the palms!
  const hs = 62 * spring(clamp((prog - 0.1) / 0.5), 1.4) * (1 + Math.sin(t * 4.5) * 0.04);
  if (hs > 2) {
    ctx.save();
    ctx.translate(cx, cy - 82);
    const leftHalf = new Path2D();
    leftHalf.moveTo(0, hs * 0.95);
    leftHalf.bezierCurveTo(-hs * 1.4, hs * 0.2, -hs * 1.2, -hs * 1.05, 0, -hs * 0.35);
    leftHalf.closePath();
    const rightHalf = new Path2D();
    rightHalf.moveTo(0, hs * 0.95);
    rightHalf.bezierCurveTo(hs * 1.4, hs * 0.2, hs * 1.2, -hs * 1.05, 0, -hs * 0.35);
    rightHalf.closePath();

    drawPaperCutout(ctx, leftHalf, palette.primary, {
      rimColor: palette.paper, rimWidth: 2, inkColor: palette.ink, inkWidth: 2,
      halftoneColor: palette.paper, halftoneSpacing: 6, halftoneRadius: 1.3, halftoneAlpha: 0.28,
    });
    drawPaperCutout(ctx, rightHalf, palette.accent, {
      rimColor: palette.paper, rimWidth: 2, inkColor: palette.ink, inkWidth: 2,
      halftoneColor: palette.primary, halftoneSpacing: 6, halftoneRadius: 1.5, halftoneAlpha: 0.35,
    });
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Coastal Ferris Wheel + Nighttime Halftone Fireworks (Ref 3 @ 55.3s)!
 */
export function drawFerrisWheel(ctx, x, y, r, t, palette) {
  ctx.save();
  ctx.translate(x, y);
  // A-frame legs
  ctx.strokeStyle = palette.paper;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-r * 0.65, r * 1.25); ctx.lineTo(0, 0); ctx.lineTo(r * 0.65, r * 1.25);
  ctx.stroke();

  ctx.rotate(t * 0.22);
  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = palette.paper;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
    ctx.fillStyle = i % 2 === 0 ? palette.accent : palette.secondary;
    ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawFireworks(ctx, W, H, t, palette) {
  const bursts = [
    [W * 0.56, H * 0.32, 0.0, palette.accent],
    [W * 0.76, H * 0.26, 0.45, palette.primary],
    [W * 0.34, H * 0.28, 0.78, palette.paper],
  ];
  for (const [bx, by, offset, col] of bursts) {
    const p = (t * 0.65 + offset) % 1;
    const rad = easeOut(p) * 140;
    const alpha = (1 - p) * 0.9;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 8]);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(bx + Math.cos(a) * rad * 0.25, by + Math.sin(a) * rad * 0.25);
      ctx.lineTo(bx + Math.cos(a) * rad, by + Math.sin(a) * rad);
      ctx.stroke();
    }
    ctx.restore();
  }
}

/**
 * Vintage Stamped Postcard ("wish you were here" + PAID IN FULL stamp — Ref 3 @ 57.8s)!
 */
export function drawPostcard(ctx, W, H, title, notes, prog, stampProg, palette) {
  const sc = spring(clamp(prog), 1.3);
  if (sc <= 0.01) return;
  const pw = 540, ph = 340;
  ctx.save();
  ctx.translate(W * 0.52, H * 0.50);
  ctx.rotate(-0.06);
  ctx.scale(sc, sc);

  const card = tornRectPath(-pw / 2, -ph / 2, pw, ph, { seed: 333, jag: 2, step: 16, sides: 'all' });
  drawPaperCutout(ctx, card, palette.paper, {
    rimWidth: 0, inkColor: palette.ink, inkWidth: 2, shadowBlur: 24, shadowX: 10, shadowY: 16,
  });
  // Center divider & stamp box
  ctx.strokeStyle = 'rgba(26,39,38,0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -ph / 2 + 28); ctx.lineTo(0, ph / 2 - 28); ctx.stroke();
  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 3;
  ctx.strokeRect(pw / 2 - 96, -ph / 2 + 26, 68, 78);

  ctx.fillStyle = palette.ink;
  ctx.font = `italic 700 32px 'RisoSerif', Georgia, serif`;
  ctx.textAlign = 'left';
  ctx.fillText(title, -pw / 2 + 34, -46);

  ctx.font = `700 14px 'RisoMono', monospace`;
  notes.forEach((ln, idx) => {
    ctx.fillText(ln.toUpperCase(), 26, -12 + idx * 32);
    ctx.fillStyle = 'rgba(26,39,38,0.22)';
    ctx.fillRect(26, -2 + idx * 32, pw / 2 - 58, 1.5);
    ctx.fillStyle = palette.ink;
  });

  if (stampProg > 0.01) {
    drawRubberStamp(ctx, 'PAID IN FULL', 'RISO POST', 148, 108, stampProg, {
      color: palette.primary, size: 28, rot: -0.18,
    });
  }
  ctx.restore();
}

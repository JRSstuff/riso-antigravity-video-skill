// Continuous Match-Cut Scenes A (0.00s -> 24.80s) — v4 Full Recreation
// Rich, warm, living worlds matching the polish of the finale — ZERO dry bare walls, ZERO robotic pose snaps,
// ZERO disconnected particle seeds (all ambient particles run in ONE global continuous pool in `shots.js`),
// and EVERY magical element GLOWS WARMLY FIRST before smoothly blooming in!
import { boilStep, clamp, easeIO, easeOut, lerp, mixHex, rng } from './lib.js';
import { drawPaperCutout, makeHalftonePattern, tornRectPath } from './riso-textures.js';
import { drawExtruded3DType, drawRisoSerif } from './riso-type.js';
import { drawCitySkyline, drawFerrisWheel, drawRisoSky } from './riso-props.js';
import { drawBoy, drawGirl, drawRedThread } from './couple-actors.js';
import { drawBloomGlow, glowReveal } from './global-atmosphere.js';

/** Draw warm draping cafe string lights with soft luminous amber bulb halos */
function drawCafeStringLights(ctx, W, yEdge, sag, t, P, bulbs = 11, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(251, 243, 226, 0.50)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, yEdge);
  ctx.quadraticCurveTo(W * 0.5, yEdge + sag * 2, W + 20, yEdge);
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    const k = (i + 0.5) / bulbs;
    const bx = lerp(-10, W + 10, k);
    const by = yEdge + Math.sin(k * Math.PI) * sag;
    const pulse = 0.85 + 0.15 * Math.sin(t * 2.2 + i * 1.1);
    const g = ctx.createRadialGradient(bx, by, 2, bx, by, 24 * pulse);
    g.addColorStop(0, P.cream);
    g.addColorStop(0.4, 'rgba(239, 180, 58, 0.58)');
    g.addColorStop(1, 'rgba(239, 180, 58, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(bx, by, 24 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.cream;
    ctx.beginPath(); ctx.arc(bx, by, 3.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/** Draw a lush swaying Risograph potted plant for cozy interior/terrace depth */
function drawPottedPlant(ctx, x, y, scale, t, P) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Leaves swaying gently in warm air
  const leaves = [
    { ang: -0.68, len: 68, col: '#2c6b63' },
    { ang: -0.22, len: 82, col: P.cobalt },
    { ang:  0.24, len: 76, col: '#2c6b63' },
    { ang:  0.65, len: 62, col: P.cobalt },
  ];
  for (let i = 0; i < leaves.length; i++) {
    const lf = leaves[i];
    ctx.save();
    ctx.rotate(lf.ang + Math.sin(t * 1.5 + i) * 0.045);
    const p = new Path2D();
    p.moveTo(0, -18);
    p.bezierCurveTo(-18, -lf.len * 0.55, -14, -lf.len, 0, -lf.len - 10);
    p.bezierCurveTo(14, -lf.len, 18, -lf.len * 0.55, 0, -18);
    p.closePath();
    drawPaperCutout(ctx, p, lf.col, { rimColor: P.cream, rimWidth: 1.6, inkColor: P.ink, inkWidth: 1.5 });
    ctx.restore();
  }
  // Terracotta pot
  const pot = new Path2D();
  pot.moveTo(-24, -22); pot.lineTo(24, -22); pot.lineTo(18, 22); pot.lineTo(-18, 22); pot.closePath();
  drawPaperCutout(ctx, pot, P.primary, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.8 });
  ctx.restore();
}

/** Shared rich string-lit Sunset Terrace backdrop (used BOTH inside the live French doors AND on full terrace!) */
function drawTerraceExterior(ctx, W, H, t, P, nightK, { showCoupleOutside = false, boyStepOutK = 0 } = {}) {
  drawRisoSky(ctx, W, H, t, P, { night: nightK });
  drawCitySkyline(ctx, W, H, H * 0.80, t, P, { night: nightK, seed: 309 });
  drawCafeStringLights(ctx, W, 38, 46, t, P, 11, 0.92);

  // Cozy rooftop balcony balustrade, potted plants & warm edge lanterns
  ctx.fillStyle = '#251731';
  ctx.fillRect(0, H * 0.78, W, H * 0.22);
  ctx.fillStyle = P.cobalt;
  ctx.fillRect(0, H * 0.76, W, 13);
  drawPottedPlant(ctx, W * 0.08, H * 0.74, 1.05, t, P);
  drawPottedPlant(ctx, W * 0.92, H * 0.74, 1.05, t + 1.5, P);

  if (showCoupleOutside) {
    const bk = easeIO(clamp(boyStepOutK));
    const bx = lerp(W * 0.16, W * 0.33, bk);
    const gx = W * 0.67;
    // Luminous Red Thread glows into existence smoothly as he approaches her
    drawRedThread(ctx, bx + 34, H * 0.64, gx - 34, H * 0.64, t, P.primary, 0.82 * bk);
    if (bk > 0.04) {
      drawBoy(ctx, bx, H * 0.82, 1.32, {
        P, t, facing: 1,
        pose: 'walkHappy', poseNext: 'offerRose', poseBlend: clamp((bk - 0.65) / 0.35),
        mood: 'happy', blazerK: 1, roseK: 1, walkPhase: t * 2.7,
      });
    }
    drawGirl(ctx, gx, H * 0.82, 1.32, {
      P, t, facing: -1,
      pose: 'wave', poseNext: 'laugh', poseBlend: clamp((bk - 0.45) / 0.55),
      mood: 'happy',
    });
  }
}

/**
 * 1) RICH GOLDEN-HOUR LOFT APARTMENT -> LIVE OPEN DOUBLE FRENCH DOORS WALK-OUT (0.00s -> 8.20s)
 *    Warm backlit sunbeams, swaying monstera plant, glowing brass pendant lamp, framed posters, steaming mug,
 *    glow-first thoughts, fluid continuous acting (zero pose snaps!), and exact 1:1 pixel-matched doorway zoom!
 */
export function drawContinuousApartmentRoom(ctx, W, H, t, P, beatPulse = 0) {
  const plateZoomK = easeIO(clamp((t - 2.35) / 0.78)) * (1 - easeIO(clamp((t - 4.15) / 0.72)));
  const panRightK = easeIO(clamp((t - 4.30) / 1.95));
  const doorOpen = easeIO(clamp((t - 5.95) / 0.85));
  const doorPortalZoom = easeIO(clamp((t - 7.05) / 1.15));

  // Wide Double French Balcony Doorway (exact 1:1 scale match at t = 8.20s!)
  const doorX = 1450, doorY = 180, doorW = 460, doorH = 430;
  const doorCX = doorX + doorW * 0.5;
  const doorCY = doorY + doorH * 0.5;
  const portalScale = W / doorW; // 2.7826x -> exact 1280px width match!

  // Silky breathing continuous camera (never static!)
  const gentleBreath = Math.sin(t * 0.9) * 0.012;
  const baseCamX = lerp(0, doorCX - W * 0.5, panRightK) + lerp(0, 96, plateZoomK);
  const baseCamY = lerp(0, doorCY - H * 0.5, panRightK) + lerp(0, 114, plateZoomK);
  const camX = lerp(baseCamX, doorCX - W * 0.5, doorPortalZoom);
  const camY = lerp(baseCamY, doorCY - H * 0.5, doorPortalZoom);
  const camScale = lerp(1.02 + gentleBreath + plateZoomK * 0.36, portalScale, Math.pow(doorPortalZoom, 1.25));

  const skyNight = lerp(0.06, 0.50, clamp((t - 3.6) / 4.4));

  ctx.fillStyle = P.paper;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(camScale, camScale);
  ctx.translate(-W * 0.5 - camX, -H * 0.5 - camY);

  // --- WARM SUNLIT LOFT WALLPAPER (honey-cream gradient + subtle botanical stripe + riso halftone) ---
  const wallG = ctx.createLinearGradient(0, -100, 0, H + 120);
  wallG.addColorStop(0, '#f3e5c7');
  wallG.addColorStop(0.62, '#e8d2ad');
  wallG.addColorStop(1, '#d8be95');
  ctx.fillStyle = wallG;
  ctx.fillRect(-200, -120, 2500, H + 300);

  // Soft decorative riso wallpaper stripes
  ctx.fillStyle = 'rgba(232, 88, 66, 0.045)';
  for (let wx = -180; wx < 2250; wx += 48) ctx.fillRect(wx, -120, 16, H * 0.74 + 120);
  ctx.fillStyle = makeHalftonePattern(ctx, P.cobalt, { spacing: 11, radius: 1.3, alpha: 0.10 });
  ctx.fillRect(-200, -120, 2500, H + 300);

  // Warm wood wainscoting & chair rail
  ctx.fillStyle = '#cfa97c';
  ctx.fillRect(-200, H * 0.62, 2500, H * 0.50);
  ctx.fillStyle = makeHalftonePattern(ctx, P.ink, { spacing: 9, radius: 1.2, alpha: 0.12 });
  ctx.fillRect(-200, H * 0.62, 2500, H * 0.50);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-200, H * 0.62); ctx.lineTo(2300, H * 0.62); ctx.stroke();

  // --- PANORAMIC LOFT WINDOW (x = 180..760) WITH DRIFTING SUNSET CLOUDS & CITY SKYLINE ---
  const winX = 180, winY = 95, winW = 580, winH = 325;
  ctx.save();
  ctx.beginPath(); ctx.rect(winX, winY, winW, winH); ctx.clip();
  drawRisoSky(ctx, winX + winW + 200, winY + winH + 100, t, P, { night: skyNight });
  drawCitySkyline(ctx, winX + winW + 200, winY + winH + 20, winY + winH + 8, t, P, { night: skyNight, seed: 108 });
  ctx.restore();
  ctx.strokeStyle = P.cobalt; ctx.lineWidth = 10; ctx.strokeRect(winX, winY, winW, winH);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(winX + winW * 0.5, winY); ctx.lineTo(winX + winW * 0.5, winY + winH);
  ctx.moveTo(winX, winY + winH * 0.55); ctx.lineTo(winX + winW, winY + winH * 0.55);
  ctx.stroke();

  // Volumetric Golden-Hour Sunbeams pouring warmly across the loft into the dining table!
  ctx.save();
  const beamG = ctx.createLinearGradient(winX, winY, winX + winW + 240, H);
  beamG.addColorStop(0, 'rgba(251, 224, 148, 0.28)');
  beamG.addColorStop(0.6, 'rgba(239, 180, 58, 0.14)');
  beamG.addColorStop(1, 'rgba(239, 180, 58, 0)');
  ctx.fillStyle = beamG;
  ctx.beginPath();
  ctx.moveTo(winX, winY); ctx.lineTo(winX + winW, winY);
  ctx.lineTo(winX + winW + 240, H); ctx.lineTo(winX + 100, H); ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Cozy Loft Decor (swaying potted plant on left, framed art prints + warm wooden shelf between window & clock!)
  drawPottedPlant(ctx, 115, 510, 1.35, t, P);
  // Warm Hanging Brass Pendant Lamp over the dining table casting soft golden pool!
  ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, -60); ctx.lineTo(640, 48); ctx.stroke();
  const lampGlow = ctx.createRadialGradient(640, 68, 8, 640, 190, 290);
  lampGlow.addColorStop(0, 'rgba(255, 236, 170, 0.42)');
  lampGlow.addColorStop(0.55, 'rgba(239, 180, 58, 0.14)');
  lampGlow.addColorStop(1, 'rgba(239, 180, 58, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath(); ctx.moveTo(600, 68); ctx.lineTo(680, 68); ctx.lineTo(860, 520); ctx.lineTo(420, 520); ctx.closePath(); ctx.fill();
  const shade = new Path2D(); shade.arc(640, 68, 38, Math.PI, 0); shade.closePath();
  drawPaperCutout(ctx, shade, P.secondary, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 2 });

  // Framed Editorial Wall Art & Cozy Bookshelf between window & wall clock (eliminates empty wall dead-space!)
  for (const [fx, fy, fw, fh, col] of [[835, 130, 110, 140, P.primary], [968, 165, 92, 108, P.cobalt]]) {
    const fr = tornRectPath(fx, fy, fw, fh, { seed: fx, jag: 1.2, step: 14 });
    drawPaperCutout(ctx, fr, P.cream, { rimWidth: 0, inkColor: P.ink, inkWidth: 2, shadowBlur: 10, shadowX: 4, shadowY: 6 });
    ctx.fillStyle = col; ctx.fillRect(fx + 12, fy + 12, fw - 24, fh - 24);
    ctx.fillStyle = P.secondary; ctx.beginPath(); ctx.arc(fx + fw * 0.5, fy + fh * 0.45, fw * 0.22, 0, Math.PI * 2); ctx.fill();
  }
  // Wooden wall shelf with little books & plant
  ctx.fillStyle = '#8a4c32'; ctx.fillRect(830, 325, 240, 14);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.strokeRect(830, 325, 240, 14);
  for (const [bx, bw, bh, col] of [[846, 18, 42, P.cobalt], [866, 15, 36, P.primary], [884, 20, 46, P.secondary], [912, 16, 34, P.accent]]) {
    ctx.fillStyle = col; ctx.fillRect(bx, 325 - bh, bw, bh); ctx.strokeRect(bx, 325 - bh, bw, bh);
  }
  drawPottedPlant(ctx, 1020, 304, 0.72, t + 2.0, P);

  // --- GLOWING LOFT WALL CLOCK (x = 1210, y = 245) — PLATE GRAPHIC MATCH! ---
  const clockX = 1210, clockY = 245;
  const clockR = 114 * (1 + beatPulse * 0.02);
  ctx.save();
  ctx.translate(clockX, clockY);
  drawBloomGlow(ctx, 0, 0, clockR * 1.75, P.secondary, 0.45 + 0.15 * easeIO(clamp((t - 4.2) / 1.2)));
  const dial = new Path2D(); dial.arc(0, 0, clockR, 0, Math.PI * 2);
  drawPaperCutout(ctx, dial, P.cream, {
    rimColor: P.primary, rimWidth: 4.5, inkColor: P.ink, inkWidth: 2.4,
    halftoneColor: P.secondary, halftoneSpacing: 7, halftoneRadius: 1.3, halftoneAlpha: 0.20,
  });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = P.ink; ctx.lineWidth = i % 3 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (clockR - 17), Math.sin(a) * (clockR - 17));
    ctx.lineTo(Math.cos(a) * (clockR - 7), Math.sin(a) * (clockR - 7));
    ctx.stroke();
  }
  const timeRush = easeIO(clamp((t - 4.3) / 3.2));
  const minA = -Math.PI / 2 + timeRush * Math.PI * 3.5;
  const hrA = -0.3 + timeRush * Math.PI * 0.6;
  ctx.strokeStyle = P.ink; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hrA) * clockR * 0.48, Math.sin(hrA) * clockR * 0.48); ctx.stroke();
  ctx.strokeStyle = P.primary; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(minA) * clockR * 0.72, Math.sin(minA) * clockR * 0.72); ctx.stroke();
  ctx.restore();

  // --- LIVE SUNSET TERRACE PORTAL INSIDE OPENING DOUBLE FRENCH DOORS (100% full-bleed, 1:1 scale match at t=8.20s!) ---
  ctx.save();
  ctx.beginPath();
  ctx.rect(doorX, doorY, doorW, doorH);
  ctx.clip();
  ctx.save();
  const fitS = doorW / W;
  ctx.translate(doorCX, doorCY);
  ctx.scale(fitS, fitS);
  ctx.translate(-W * 0.5, -H * 0.5);
  ctx.fillStyle = mixHex(P.skyTop, P.nightTop, 0.50);
  ctx.fillRect(-20, -400, W + 40, 420);
  ctx.fillStyle = '#251731';
  ctx.fillRect(-20, H - 10, W + 40, 420);
  drawTerraceExterior(ctx, W, H, t, P, 0.50, {
    showCoupleOutside: true,
    boyStepOutK: clamp((t - 6.65) / 1.45),
  });
  ctx.restore();
  ctx.restore();

  // Double French Balcony Door leaves swinging smoothly outward left & right!
  ctx.save();
  const leafW = (doorW * 0.5) * (1 - doorOpen * 0.94);
  if (leafW > 6) {
    const leftLeaf = tornRectPath(doorX, doorY, leafW, doorH, { seed: 99, jag: 1.0, step: 22 });
    const rightLeaf = tornRectPath(doorX + doorW - leafW, doorY, leafW, doorH, { seed: 109, jag: 1.0, step: 22 });
    drawPaperCutout(ctx, leftLeaf, P.cobalt, { rimWidth: 0, inkColor: P.ink, inkWidth: 2.2 });
    drawPaperCutout(ctx, rightLeaf, P.cobalt, { rimWidth: 0, inkColor: P.ink, inkWidth: 2.2 });
    if (leafW > 42) {
      ctx.fillStyle = P.secondary;
      ctx.beginPath(); ctx.arc(doorX + leafW - 16, doorY + doorH * 0.52, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(doorX + doorW - leafW + 16, doorY + doorH * 0.52, 7.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4.5;
  ctx.strokeRect(doorX, doorY, doorW, doorH);
  ctx.restore();

  // --- FLUID CONTINUOUSLY-ACTING BOY IN LOFT (smooth pose blending — ZERO pose teleports!) ---
  const stoodUp = easeIO(clamp((t - 4.40) / 0.90));
  const walkToDoor = easeIO(clamp((t - 5.75) / 1.20));
  const boyX = lerp(470, 1285, stoodUp) + walkToDoor * 275;
  const boyY = lerp(575, 622, stoodUp);
  const interiorScale = lerp(1.38, 0.96, clamp((t - 6.35) / 0.70));
  const interiorFade = 1 - easeIO(clamp((t - 6.70) / 0.35));

  // Smooth continuous pose transitions (no sudden arm jumps!)
  let pose = 'sitThink', poseNext = 'sitThink', poseBlend = 0;
  if (t < 2.80) {
    pose = 'sitThink'; poseNext = 'eatThought'; poseBlend = clamp((t - 2.30) / 0.50);
  } else if (t < 5.05) {
    pose = 'eatThought'; poseNext = 'suitUp'; poseBlend = clamp((t - 4.30) / 0.75);
  } else {
    pose = 'suitUp'; poseNext = 'walkHappy'; poseBlend = clamp((t - 5.55) / 0.65);
  }
  const blazerGlow = glowReveal(t, 4.75, { glowDur: 0.45, revealDelay: 0.18, revealDur: 0.55 });
  const roseGlow = glowReveal(t, 5.35, { glowDur: 0.40, revealDelay: 0.16, revealDur: 0.48 });

  if (interiorFade > 0.01) {
    ctx.save();
    ctx.globalAlpha = interiorFade;
    // Glow-first golden shimmer around his chest as his sweater transforms into his cobalt date blazer!
    if (t >= 4.70 && t < 5.85) {
      drawBloomGlow(ctx, boyX, boyY - 125, 110 * blazerGlow.glow, P.secondary, blazerGlow.glow * 0.65);
    }
    drawBoy(ctx, boyX, boyY, interiorScale, {
      P, t, facing: 1,
      pose, poseNext, poseBlend,
      mood: t < 4.25 ? 'stressed' : 'happy',
      poseK: clamp((t - 2.65) / 1.55),
      blazerK: blazerGlow.reveal,
      roseK: roseGlow.reveal,
      forkK: clamp((t - 2.40) / 0.40) * (1 - clamp((t - 4.20) / 0.40)),
      walkPhase: t * 2.7,
    });
    ctx.restore();
  }

  // --- WARM WOOD DINING TABLE, STEAMING MUG & CERAMIC PLATE ---
  const tableP = tornRectPath(240, 515, 720, 44, { seed: 44, jag: 1.8, step: 20 });
  drawPaperCutout(ctx, tableP, '#b56c49', {
    rimColor: P.cream, rimWidth: 2.4, inkColor: P.ink, inkWidth: 2.2,
    halftoneColor: P.ink, halftoneSpacing: 7, halftoneRadius: 1.3, halftoneAlpha: 0.22,
  });
  ctx.fillStyle = '#8a4c32';
  ctx.fillRect(285, 559, 26, 175);
  ctx.fillRect(885, 559, 26, 175);

  // Cozy steaming coffee mug beside the plate
  const mug = new Path2D(); mug.roundRect(845, 472, 34, 42, 6);
  drawPaperCutout(ctx, mug, P.cobalt, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.8 });
  ctx.strokeStyle = 'rgba(251, 243, 226, 0.55)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let s = 0; s < 2; s++) {
    const sx = 856 + s * 12;
    ctx.beginPath();
    ctx.moveTo(sx, 464);
    ctx.quadraticCurveTo(sx + Math.sin(t * 2.5 + s) * 8, 446, sx - Math.sin(t * 2.5 + s) * 6, 430);
    ctx.stroke();
  }

  // Ceramic Dinner Plate & Glow-First Stacked Thought Cards
  const plateX = 690, plateY = 505;
  ctx.save();
  ctx.translate(plateX, plateY);
  const plateOuter = new Path2D();
  plateOuter.ellipse(0, 6, 152, 42, 0, 0, Math.PI * 2);
  drawPaperCutout(ctx, plateOuter, P.cream, { rimWidth: 0, inkColor: P.ink, inkWidth: 2.4, shadowBlur: 12, shadowX: 0, shadowY: 8 });
  ctx.strokeStyle = P.cobalt; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 5, 122, 30, 0, 0, Math.PI * 2); ctx.stroke();

  const plateItems = [
    { lbl: 'WORK',     col: P.cobalt,    at: 0.55, w: 138 },
    { lbl: 'STRESS',   col: P.secondary, at: 2.55, w: 132 },
    { lbl: 'NO SLEEP', col: P.primary,   at: 3.05, w: 136 },
    { lbl: 'WORRIES',  col: P.paper,     at: 3.55, w: 126 },
  ];
  plateItems.forEach((it, idx) => {
    const gr = glowReveal(t, it.at, { glowDur: 0.35, revealDelay: 0.14, revealDur: 0.45 });
    if (gr.glow <= 0.01 && gr.reveal <= 0.01) return;
    const targetY = -10 - idx * 28;
    const py = lerp(targetY - 120, targetY, gr.reveal);
    drawBloomGlow(ctx, 0, targetY, 64 * gr.glow, P.secondary, gr.glow * 0.55);
    if (gr.reveal > 0.01) {
      ctx.save();
      ctx.globalAlpha = gr.reveal;
      ctx.translate(Math.sin(idx * 2.2) * 7, py);
      ctx.rotate((idx % 2 === 0 ? -1 : 1) * 0.035);
      const fp = tornRectPath(-it.w / 2, -13, it.w, 26, { seed: 300 + idx, jag: 1.5, step: 10 });
      drawPaperCutout(ctx, fp, it.col, { rimColor: P.cream, rimWidth: 1.5, inkColor: P.ink, inkWidth: 1.8 });
      ctx.fillStyle = it.col === P.cobalt ? P.cream : P.ink;
      ctx.font = `900 13px 'RisoMono', monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(it.lbl, 0, 1);
      ctx.restore();
    }
  });
  ctx.restore();

  // --- GLOW-FIRST FLOATING MIND THOUGHTS ABOVE BOY'S HEAD (glows softly FIRST, then blooms out!) ---
  if (t < 4.60) {
    const mindFade = 1 - easeIO(clamp((t - 4.0) / 0.55));
    const orbit = [
      { ang: -2.55, rad: 152, kind: 'plane', col: P.paper },
      { ang: -2.05, rad: 162, kind: 'env',   col: P.secondary },
      { ang: -1.52, rad: 148, kind: 'clock', col: P.paper },
      { ang: -1.00, rad: 164, kind: 'plane', col: P.primary },
      { ang: -0.52, rad: 150, kind: 'gear',  col: P.cobalt },
    ];
    ctx.save();
    ctx.globalAlpha = mindFade;
    orbit.forEach((th, i) => {
      const gr = glowReveal(t, 0.25 + i * 0.16, { glowDur: 0.42, revealDelay: 0.16, revealDur: 0.45 });
      if (gr.glow <= 0.01 && gr.reveal <= 0.01) return;
      const pullToPlate = easeIO(clamp((t - 2.66 - i * 0.12) / 0.95)) * 0.52;
      const hx = 475 + Math.cos(th.ang + Math.sin(t * 1.2 + i) * 0.10) * th.rad;
      const hy = 235 + Math.sin(th.ang + Math.sin(t * 1.2 + i) * 0.10) * th.rad * 0.62;
      const tx = lerp(hx, plateX + 28, pullToPlate);
      const ty = lerp(hy, plateY - 125, pullToPlate) - Math.sin(pullToPlate * Math.PI) * 85;

      // Glows softly BEFORE the thought cutout blooms!
      drawBloomGlow(ctx, tx, ty, 44 * gr.glow, P.secondary, gr.glow * 0.60);
      if (gr.reveal > 0.01) {
        ctx.save();
        ctx.globalAlpha = mindFade * gr.reveal;
        ctx.translate(tx, ty);
        ctx.rotate(Math.sin(t * 1.5 + i) * 0.16);
        ctx.scale(gr.reveal * 0.86, gr.reveal * 0.86);
        if (th.kind === 'plane') {
          const p = new Path2D(); p.moveTo(-28, 10); p.lineTo(34, -12); p.lineTo(-8, 22); p.lineTo(-10, 8); p.closePath();
          drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.6 });
        } else if (th.kind === 'env') {
          const p = tornRectPath(-26, -18, 52, 36, { seed: 40 + i, jag: 1.2, step: 10 });
          drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.6 });
          ctx.strokeStyle = P.ink; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(-24, -16); ctx.lineTo(0, 4); ctx.lineTo(24, -16); ctx.stroke();
        } else if (th.kind === 'clock') {
          const p = new Path2D(); p.arc(0, 0, 22, 0, Math.PI * 2);
          drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.8 });
          ctx.strokeStyle = P.primary; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -13); ctx.moveTo(0, 0); ctx.lineTo(10, 3); ctx.stroke();
        } else {
          const p = new Path2D();
          for (let g = 0; g < 14; g++) {
            const ga = (g / 14) * Math.PI * 2 + t * 0.8;
            const rr = g % 2 === 0 ? 22 : 15;
            g === 0 ? p.moveTo(Math.cos(ga) * rr, Math.sin(ga) * rr) : p.lineTo(Math.cos(ga) * rr, Math.sin(ga) * rr);
          }
          p.closePath();
          drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.5 });
        }
        ctx.restore();
      }
    });
    ctx.restore();
  }

  // Luminous Plate-to-Clock flying golden ring morph (4.18 -> 5.32s)
  if (t >= 4.18 && t <= 5.32) {
    const mk = easeIO((t - 4.18) / 1.14);
    const mx = lerp(plateX, clockX, mk);
    const my = lerp(plateY, clockY, mk) - Math.sin(mk * Math.PI) * 85;
    const rx = lerp(145, clockR, mk);
    const ry = lerp(40, clockR, mk);
    const a = Math.sin(mk * Math.PI);
    drawBloomGlow(ctx, mx, my, rx * 0.85, P.secondary, a * 0.45);
    ctx.save();
    ctx.globalAlpha = a * 0.82;
    ctx.strokeStyle = P.primary; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.ellipse(mx, my, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  ctx.restore(); // End continuous loft camera

  // Calm CTC-synced hero words fading smoothly in & out
  if (t >= 1.20 && t < 2.65) {
    const fade = easeIO(clamp((t - 1.20) / 0.35)) * (1 - easeIO(clamp((t - 2.30) / 0.35)));
    ctx.save(); ctx.globalAlpha = fade;
    drawExtruded3DType(ctx, 'A LOT', W * 0.50, H * 0.16, 86, {
      faceColor: P.primary, sideColor: P.accent, outlineColor: P.ink, halftoneColor: P.secondary,
      depth: 12, prog: clamp((t - 1.20) / 0.42), slam: false, rot: -0.03,
    });
    ctx.restore();
  } else if (t >= 3.08 && t < 4.35) {
    const fade = easeIO(clamp((t - 3.08) / 0.35)) * (1 - easeIO(clamp((t - 4.00) / 0.35)));
    ctx.save(); ctx.globalAlpha = fade;
    drawRisoSerif(ctx, 'more on my plate', W * 0.66, H * 0.15, 56, {
      color: P.primary, shadowColor: P.ink, halftoneColor: P.cream, prog: clamp((t - 3.08) / 0.42), t,
    });
    ctx.restore();
  }
}

/** Expressive tactile Close-Up Portrait Bust with warm twilight bokeh behind their faces! */
function drawCloseUpPortrait(ctx, cx, cy, scale, { isGirl = false, P, t = 0, lookDir = 1 } = {}) {
  const b = boilStep(t, 10);
  const jx = ((b * 11) % 3 - 1) * 0.4;
  ctx.save();
  ctx.translate(cx + jx, cy + Math.sin(t * 2.0 + (isGirl ? 1.4 : 0)) * 4);
  ctx.scale(scale, scale);

  // Warm dreamy golden/coral twilight bokeh orbs drifting softly behind portrait
  const bRand = rng(isGirl ? 404 : 303);
  for (let i = 0; i < 6; i++) {
    const bx = (bRand() - 0.5) * 260 + Math.sin(t * 0.8 + i) * 14;
    const by = (bRand() - 0.5) * 240 + Math.cos(t * 0.7 + i) * 12;
    drawBloomGlow(ctx, bx, by, 28 + bRand() * 34, isGirl ? P.primary : P.secondary, 0.28);
  }
  drawBloomGlow(ctx, 0, -10, 175, isGirl ? P.primary : P.secondary, 0.38);

  if (isGirl) {
    const hb = new Path2D();
    hb.moveTo(-88, -86);
    hb.bezierCurveTo(-132, 10, -118, 120, -78, 180);
    hb.lineTo(118, 180);
    hb.bezierCurveTo(148 + Math.sin(t * 2.6) * 9, 60, 128, -95, 42, -124);
    hb.closePath();
    drawPaperCutout(ctx, hb, '#341a28', {
      rimColor: P.cream, rimWidth: 3.2, inkColor: P.ink, inkWidth: 2,
      halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.2, halftoneAlpha: 0.24,
    });
  }

  const sh = new Path2D();
  sh.moveTo(-125, 180); sh.quadraticCurveTo(-110, 96, -34, 82); sh.lineTo(34, 82);
  sh.quadraticCurveTo(110, 96, 125, 180); sh.closePath();
  drawPaperCutout(ctx, sh, isGirl ? P.primary : P.cobalt, {
    rimColor: P.cream, rimWidth: 3, inkColor: P.ink, inkWidth: 2,
    halftoneColor: P.ink, halftoneSpacing: 6, halftoneRadius: 1.3, halftoneAlpha: 0.22,
  });
  if (!isGirl) {
    ctx.fillStyle = P.cream;
    ctx.beginPath(); ctx.moveTo(-24, 84); ctx.lineTo(0, 134); ctx.lineTo(24, 84); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P.primary;
    ctx.beginPath(); ctx.moveTo(-8, 96); ctx.lineTo(8, 96); ctx.lineTo(11, 154); ctx.lineTo(0, 170); ctx.lineTo(-11, 154); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = P.secondary;
    ctx.beginPath(); ctx.ellipse(0, 88, 38, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.stroke();
  }

  ctx.fillStyle = isGirl ? '#f4c69c' : '#f2c191';
  ctx.fillRect(-20, 46, 40, 46);

  const head = new Path2D();
  head.ellipse(0, -14, 78, 86, 0, 0, Math.PI * 2);
  drawPaperCutout(ctx, head, isGirl ? '#f4c69c' : '#f2c191', {
    rimColor: P.cream, rimWidth: 3.2, inkColor: P.ink, inkWidth: 2.2,
    halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.1, halftoneAlpha: 0.16,
  });

  const hair = new Path2D();
  if (!isGirl) {
    hair.moveTo(-80, -14);
    hair.bezierCurveTo(-92, -98, -22, -124, 48, -104);
    hair.bezierCurveTo(86, -92, 92, -48, 72, -32);
    hair.quadraticCurveTo(22, -64, -26, -42);
    hair.quadraticCurveTo(-56, -24, -80, -14);
  } else {
    hair.moveTo(-78, -28);
    hair.bezierCurveTo(-82, -106, 22, -122, 82, -46);
    hair.quadraticCurveTo(22, -74, -24, -46);
    hair.quadraticCurveTo(-56, -34, -78, -28);
  }
  hair.closePath();
  drawPaperCutout(ctx, hair, isGirl ? '#341a28' : P.ink, {
    rimWidth: 0, halftoneColor: isGirl ? P.primary : P.cobalt, halftoneSpacing: 5, halftoneRadius: 1.2, halftoneAlpha: 0.30,
  });

  ctx.fillStyle = P.primary; ctx.globalAlpha = 0.42;
  ctx.beginPath(); ctx.arc(lookDir * 24 - 16, 12, 19, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(lookDir * 24 + 28, 12, 16, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;

  const blink = (t + (isGirl ? 1.1 : 0)) % 3.1 > 2.98;
  const gx = lookDir * 14;
  ctx.strokeStyle = P.ink; ctx.fillStyle = P.ink; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  for (const ex of [gx - 22, gx + 24]) {
    ctx.beginPath(); ctx.moveTo(ex - 12, -36); ctx.quadraticCurveTo(ex, -44, ex + 12, -36); ctx.stroke();
    if (blink) {
      ctx.beginPath(); ctx.arc(ex, -14, 9, Math.PI + 0.25, -0.25); ctx.stroke();
    } else {
      ctx.fillStyle = P.cream; ctx.beginPath(); ctx.ellipse(ex, -14, 11, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = P.ink; ctx.beginPath(); ctx.arc(ex + lookDir * 3.5, -14, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(ex + lookDir * 5.2, -16.5, 2.0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(gx + lookDir * 2, -10); ctx.quadraticCurveTo(gx + lookDir * 11, 6, gx + lookDir * 2, 12); ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.arc(gx, 24, 18, 0.22, Math.PI - 0.22); ctx.stroke();
  ctx.restore();
}

/** Living Animated Arguing-Couple Memory Polaroid ("OLD FIGHTS · THE PAST") */
function drawArguingMemoryPolaroid(ctx, cx, cy, w, h, t, P) {
  ctx.save();
  ctx.translate(cx, cy);
  const frame = tornRectPath(-w / 2, -h / 2, w, h, { seed: 64, jag: 2.2, step: 11 });
  drawPaperCutout(ctx, frame, P.paper, {
    rimWidth: 0, inkColor: P.ink, inkWidth: 2, shadowBlur: 20, shadowX: 8, shadowY: 12,
  });

  const px = -w / 2 + 18, py = -h / 2 + 18, pw = w - 36, ph = h - 56;
  ctx.save();
  ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();

  const sg = ctx.createLinearGradient(0, py, 0, py + ph);
  sg.addColorStop(0, '#2a1228'); sg.addColorStop(0.55, '#6b2234'); sg.addColorStop(1, '#c44b3c');
  ctx.fillStyle = sg; ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = makeHalftonePattern(ctx, P.ink, { spacing: 6, radius: 1.4, alpha: 0.26 });
  ctx.fillRect(px, py, pw, ph);

  ctx.fillStyle = '#1d1226';
  for (const [ox, oy, rr] of [[-70, py + 12, 42], [-20, py + 6, 48], [34, py + 10, 44], [80, py + 16, 36]]) {
    ctx.beginPath(); ctx.arc(ox, oy, rr, 0, Math.PI * 2); ctx.fill();
  }

  const b = boilStep(t, 10);
  ctx.strokeStyle = P.secondary; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-4 + (b % 2) * 3, py + 24); ctx.lineTo(-18, py + 74); ctx.lineTo(8, py + 82); ctx.lineTo(-10, py + 136);
  ctx.stroke();

  ctx.fillStyle = P.primary; ctx.strokeStyle = P.cream; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-22, py + 86, 15, Math.PI * 0.5, Math.PI * 1.6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(22, py + 86, 15, -Math.PI * 0.6, Math.PI * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();

  drawBoy(ctx, -pw * 0.26, py + ph + 28, 0.82, { P, t, facing: 1, pose: 'argue', mood: 'argue', blazerK: 0 });
  drawGirl(ctx, pw * 0.26, py + ph + 28, 0.82, { P, t, facing: -1, pose: 'argue', mood: 'argue' });

  ctx.strokeStyle = P.secondary; ctx.lineWidth = 2.4;
  for (const sx of [-pw * 0.24, pw * 0.24]) {
    ctx.beginPath();
    ctx.moveTo(sx - 16, py + 38); ctx.lineTo(sx - 6, py + 26); ctx.lineTo(sx + 4, py + 40); ctx.lineTo(sx + 16, py + 28);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6; ctx.strokeRect(px, py, pw, ph);
  ctx.fillStyle = P.ink; ctx.font = `900 15px 'RisoMono', monospace`; ctx.textAlign = 'center';
  ctx.fillText('OLD FIGHTS · THE PAST', 0, h / 2 - 17);
  ctx.restore();
}

/**
 * 2) RICH STRING-LIT TWILIGHT ROOFTOP TERRACE (8.20s -> 17.35s):
 *    Fluid continuous acting, dynamic close-up face spread, glow-first arguing flashback Polaroid ->
 *    crumples & tosses into trash bin with golden relief burst -> glowing vertical light seam before Paper Tear!
 */
export function drawTerraceArgumentAndTrash(ctx, W, H, t, P, beatPulse = 0) {
  const nightK = lerp(0.50, 0.78, clamp((t - 8.2) / 8.5));
  drawTerraceExterior(ctx, W, H, t, P, nightK, { showCoupleOutside: false });

  const stepClose = easeIO(clamp((t - 14.55) / 1.50));
  const boyX = lerp(W * 0.33, W * 0.43, stepClose);
  const girlX = lerp(W * 0.67, W * 0.57, stepClose);
  const floorY = H * 0.82;
  const portIn = easeIO(clamp((t - 9.72) / 0.48)) * (1 - easeIO(clamp((t - 11.35) / 0.48)));

  // Smooth continuous pose transitions (ZERO arm teleports!)
  let bPose = 'offerRose', bNext = 'offerRose', bBlend = 0;
  if (t < 12.10) {
    bPose = 'offerRose'; bNext = 'argue'; bBlend = clamp((t - 11.50) / 0.60);
  } else if (t < 14.12) {
    bPose = 'argue'; bNext = 'throwWind'; bBlend = clamp((t - 13.45) / 0.65);
  } else if (t < 15.10) {
    bPose = 'throwWind'; bNext = 'throwEnd'; bBlend = clamp((t - 14.12) / 0.55);
  } else {
    bPose = 'throwEnd'; bNext = 'embrace'; bBlend = clamp((t - 15.10) / 0.85);
  }

  let gPose = 'laugh', gNext = 'laugh', gBlend = 0;
  if (t < 12.10) {
    gPose = 'laugh'; gNext = 'argue'; gBlend = clamp((t - 11.50) / 0.60);
  } else if (t < 14.40) {
    gPose = 'argue'; gNext = 'laugh'; gBlend = clamp((t - 13.85) / 0.55);
  } else {
    gPose = 'laugh'; gNext = 'danceHold'; gBlend = clamp((t - 14.90) / 0.80);
  }

  const bodyAlpha = 1 - portIn;
  if (bodyAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = bodyAlpha;
    drawRedThread(ctx, boyX + 34, floorY - 125, girlX - 34, floorY - 125, t, P.primary, 0.85);
    drawBoy(ctx, boyX, floorY, 1.32, {
      P, t, facing: 1,
      pose: bPose, poseNext: bNext, poseBlend: bBlend,
      mood: t >= 11.85 && t < 13.85 ? 'stressed' : 'happy',
      blazerK: 1, roseK: 1 - easeIO(clamp((t - 11.35) / 0.55)),
    });
    drawGirl(ctx, girlX, floorY, 1.32, {
      P, t, facing: -1,
      pose: gPose, poseNext: gNext, poseBlend: gBlend,
      mood: t >= 11.85 && t < 13.85 ? 'argue' : 'love',
    });
    ctx.restore();
  }

  // Smooth "what you say?" serif
  if (t >= 8.10 && t < 9.95) {
    const fade = easeIO(clamp((t - 8.15) / 0.35)) * (1 - easeIO(clamp((t - 9.55) / 0.40)));
    ctx.save(); ctx.globalAlpha = fade;
    drawRisoSerif(ctx, 'what you say?', W * 0.50, H * 0.25, 62, {
      color: P.secondary, shadowColor: P.ink, halftoneColor: P.cream, prog: clamp((t - 8.15) / 0.45), t,
    });
    ctx.restore();
  }

  // --- DYNAMIC CLOSE-UP PORTRAITS OF THE MAN & WOMAN ("You and me?" — 9.72 -> 11.85s!) ---
  if (portIn > 0.01) {
    const cardW = W * 0.44, cardH = H * 0.64;
    const leftX = lerp(-cardW * 0.65, W * 0.265, portIn);
    const rightX = lerp(W + cardW * 0.65, W * 0.735, portIn);
    const cardY = H * 0.45;

    ctx.fillStyle = `rgba(18, 12, 28, ${portIn * 0.54})`;
    ctx.fillRect(0, 0, W, H);

    const drawPortraitCard = (cx, cy, isGirl, rot, label) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      const card = tornRectPath(-cardW / 2, -cardH / 2, cardW, cardH, { seed: isGirl ? 821 : 811, jag: 2.6, step: 12 });
      drawPaperCutout(ctx, card, P.paper, {
        rimWidth: 0, inkColor: P.ink, inkWidth: 2.2, shadowBlur: 24, shadowX: isGirl ? 8 : -8, shadowY: 12,
      });
      ctx.save();
      const ix = -cardW / 2 + 16, iy = -cardH / 2 + 16, iw = cardW - 32, ih = cardH - 32;
      ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
      const bg = ctx.createLinearGradient(0, iy, 0, iy + ih);
      bg.addColorStop(0, isGirl ? '#3b1e36' : '#1b2b46');
      bg.addColorStop(1, isGirl ? '#c75946' : '#d6973e');
      ctx.fillStyle = bg; ctx.fillRect(ix, iy, iw, ih);
      ctx.fillStyle = makeHalftonePattern(ctx, P.cream, { spacing: 8, radius: 1.3, alpha: 0.16 });
      ctx.fillRect(ix, iy, iw, ih);

      drawCloseUpPortrait(ctx, 0, 52, 1.32, { isGirl, P, t, lookDir: isGirl ? -1 : 1 });
      ctx.restore();
      ctx.strokeStyle = P.ink; ctx.lineWidth = 1.8; ctx.strokeRect(ix, iy, iw, ih);

      drawExtruded3DType(ctx, label, 0, -cardH / 2 + 46, 52, {
        faceColor: isGirl ? P.secondary : P.cream, sideColor: P.accent, outlineColor: P.ink, halftoneColor: P.primary,
        depth: 8, prog: clamp((t - (isGirl ? 10.25 : 9.88)) / 0.38), slam: false, rot: isGirl ? 0.03 : -0.03,
      });
      ctx.restore();
    };

    drawPortraitCard(leftX, cardY, false, -0.025, 'YOU');
    drawPortraitCard(rightX, cardY, true, 0.025, '& ME');
    drawRedThread(ctx, leftX + 75, cardY + 148, rightX - 75, cardY + 148, t * 1.4, P.primary, portIn * 0.95);
  }

  // Persimmon Trash Bin glides smoothly up on the right (13.45 -> 16.1s)
  const binX = W * 0.84, binY = H * 0.72;
  const binIn = easeIO(clamp((t - 13.45) / 0.55)) * (1 - easeIO(clamp((t - 15.65) / 0.55)));
  if (binIn > 0.01) {
    ctx.save();
    ctx.translate(binX, lerp(H + 120, binY, binIn));
    const binP = new Path2D();
    binP.moveTo(-58, -68); binP.lineTo(58, -68); binP.lineTo(44, 72); binP.lineTo(-44, 72); binP.closePath();
    drawPaperCutout(ctx, binP, P.primary, {
      rimColor: P.cream, rimWidth: 2.5, inkColor: P.ink, inkWidth: 2,
      halftoneColor: P.ink, halftoneSpacing: 6, halftoneRadius: 1.4, halftoneAlpha: 0.24,
    });
    ctx.fillStyle = P.cream; ctx.font = `900 13px 'RisoMono', monospace`; ctx.textAlign = 'center';
    ctx.fillText('OLD FIGHTS', 0, 12);
    ctx.restore();

    // Soft golden relief bloom right when the crumpled past lands inside the trash bin (15.15 -> 15.85s)!
    if (t >= 15.10 && t <= 15.90) {
      const bk = Math.sin(clamp((t - 15.10) / 0.80) * Math.PI);
      drawBloomGlow(ctx, binX, binY - 65, 115 * bk, P.secondary, bk * 0.72);
    }
  }

  // --- GLOW-FIRST ARGUING MEMORY POLAROID -> CRUMPLES -> ARCS INTO TRASH (11.65 -> 15.55s) ---
  if (t >= 11.65 && t < 14.12) {
    const gr = glowReveal(t, 11.65, { glowDur: 0.45, revealDelay: 0.20, revealDur: 0.52 });
    const crumpleK = easeIO(clamp((t - 13.38) / 0.70));
    const px = lerp(W * 0.50, boyX + 68, crumpleK);
    const py = lerp(H * 0.35, floorY - 195, crumpleK);
    const sc = gr.reveal * lerp(1.0, 0.24, crumpleK);

    // Glows warmly BEFORE the memory flashback unfolds!
    drawBloomGlow(ctx, px, py, 210 * gr.glow * (1 - crumpleK * 0.5), P.primary, gr.glow * 0.55);
    if (sc > 0.01) {
      ctx.save();
      ctx.globalAlpha = gr.reveal;
      ctx.translate(px, py);
      ctx.rotate(lerp(-0.04, -0.35, crumpleK));
      ctx.scale(sc, sc * lerp(1.0, 0.85, crumpleK));
      drawArguingMemoryPolaroid(ctx, 0, 0, 340, 265, t, P);
      if (crumpleK > 0.08) {
        ctx.strokeStyle = `rgba(21, 15, 28, ${crumpleK * 0.65})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-160, -120); ctx.lineTo(160, 120);
        ctx.moveTo(150, -110); ctx.lineTo(-140, 125);
        ctx.stroke();
      }
      ctx.restore();
    }
  } else if (t >= 14.12 && t < 15.55) {
    const tossK = easeIO(clamp((t - 14.14) / 1.08));
    const x0 = boyX + 68, y0 = floorY - 195;
    const px = lerp(x0, binX, tossK);
    const py = lerp(y0, binY - 52, tossK) - Math.sin(tossK * Math.PI) * 185;
    const landFade = 1 - clamp((t - 15.18) / 0.32);

    ctx.save();
    ctx.globalAlpha = landFade;
    ctx.fillStyle = P.secondary;
    for (let i = 1; i <= 11; i++) {
      const dk = (i / 12) * tossK;
      const dx = lerp(x0, binX, dk);
      const dy = lerp(y0, binY - 52, dk) - Math.sin(dk * Math.PI) * 185;
      ctx.beginPath(); ctx.arc(dx, dy, 3.6, 0, Math.PI * 2); ctx.fill();
    }
    const rand = rng(500 + boilStep(t, 10) * 31);
    const rBall = lerp(50, 30, clamp((t - 14.12) / 0.25));
    const ball = new Path2D();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const rr = rBall * (0.72 + rand() * 0.36);
      i === 0 ? ball.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr) : ball.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr);
    }
    ball.closePath();
    drawPaperCutout(ctx, ball, P.paper, {
      rimWidth: 0, inkColor: P.ink, inkWidth: 2, shadowBlur: 12, shadowX: 5, shadowY: 7,
      halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.4, halftoneAlpha: 0.30,
    });
    ctx.restore();
  } else if (t >= 15.55) {
    // GLOW-FIRST vertical golden light seam glowing right out of their clasped hands BEFORE the Paper Tear opens!
    const seamGlow = easeIO(clamp((t - 15.80) / 1.45));
    drawBloomGlow(ctx, W * 0.5, H * 0.62, 40 + seamGlow * 145, P.secondary, seamGlow * 0.72);
    if (seamGlow > 0.2) {
      const sg = ctx.createLinearGradient(W * 0.5 - 32, 0, W * 0.5 + 32, 0);
      sg.addColorStop(0, 'rgba(251, 243, 226, 0)');
      sg.addColorStop(0.5, `rgba(251, 243, 226, ${seamGlow * 0.65})`);
      sg.addColorStop(1, 'rgba(251, 243, 226, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(W * 0.5 - 32, 0, 64, H);
    }
    const gr = glowReveal(t, 15.65, { glowDur: 0.45, revealDelay: 0.18, revealDur: 0.50 });
    ctx.save(); ctx.globalAlpha = gr.reveal;
    drawRisoSerif(ctx, 'you & me', W * 0.50, H * 0.32, 70, {
      color: P.secondary, shadowColor: P.ink, halftoneColor: P.cream, prog: gr.reveal, t,
    });
    ctx.restore();
  }
}

/**
 * 3) SILKY POP-UP WORLD-BUILDING DATE MONTAGE -> WEIGHTLESS LEAP INTO CONTINUOUS ACT 3 (17.35s -> 24.80s):
 *    Zero frantic speed — umbrellas, glowing Ferris wheel, bunting, heart balloons, and twilight skyline
 *    unfold upward smoothly like a living Risograph pop-up book!
 */
export function drawContinuousDateMontage(ctx, W, H, t, P, beatPulse = 0) {
  const p = clamp((t - 17.50) / 7.30);
  const pan = easeIO(p) * 1820;

  const skyNight = clamp((p - 0.14) / 0.86) * 0.98;
  drawRisoSky(ctx, W, H, t, P, { night: skyNight, stripedSun: p < 0.42 });

  const leapK = easeIO(clamp((t - 23.40) / 1.40));

  ctx.save();
  ctx.translate(-pan * 0.55, leapK * 460);
  ctx.globalAlpha = 1 - leapK;

  // ZONE 1: Pastel Riviera Boardwalk & Striped Turquoise Sea
  ctx.fillStyle = P.cobalt;
  ctx.fillRect(-100, H * 0.68, 1100, H * 0.32);
  ctx.fillStyle = P.cream;
  for (let wy = H * 0.71; wy < H; wy += 22) ctx.fillRect(-100, wy, 1100, 5);
  for (const [ux, delay] of [[240, 0.0], [520, 0.08], [800, 0.16]]) {
    const pop = easeOut(clamp((p - delay) / 0.18));
    ctx.save(); ctx.translate(0, (1 - pop) * 160);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ux, H * 0.72); ctx.lineTo(ux, H * 0.55); ctx.stroke();
    const umb = new Path2D(); umb.arc(ux, H * 0.56, 60, Math.PI, 0); umb.closePath();
    drawPaperCutout(ctx, umb, ux === 520 ? P.secondary : P.primary, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 2 });
    ctx.restore();
  }

  // ZONE 2: Glowing Pop-Up Carnival Ferris Wheel + Bunting + Floating Balloons (descends smoothly as they leap!)
  const wheelPop = easeOut(clamp((p - 0.16) / 0.25));
  ctx.save();
  ctx.translate(0, (1 - wheelPop) * 260);
  drawBloomGlow(ctx, 1190, H * 0.44, 210 * wheelPop, P.secondary, 0.28 * wheelPop);
  drawFerrisWheel(ctx, 1190, H * 0.44, 152, t, { ...P, secondary: P.cobalt });
  ctx.strokeStyle = P.cream; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(860, 148); ctx.quadraticCurveTo(1230, 224, 1620, 148); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const k = i / 11;
    const fx = lerp(880, 1600, k);
    const fy = 148 + Math.sin(k * Math.PI) * 38;
    ctx.fillStyle = i % 3 === 0 ? P.primary : (i % 3 === 1 ? P.secondary : P.cobalt);
    ctx.beginPath(); ctx.moveTo(fx - 12, fy); ctx.lineTo(fx + 12, fy); ctx.lineTo(fx, fy + 24); ctx.closePath(); ctx.fill();
  }
  for (const [bx, by, col] of [[1010, 265, P.primary], [1390, 225, P.secondary], [1520, 290, P.primary]]) {
    const bobY = by + Math.sin(t * 2.1 + bx) * 12;
    ctx.strokeStyle = P.cream; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(bx, bobY + 26); ctx.lineTo(bx, bobY + 92); ctx.stroke();
    const bp = new Path2D(); bp.ellipse(bx, bobY, 23, 29, 0, 0, Math.PI * 2);
    drawPaperCutout(ctx, bp, col, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
  }
  ctx.restore();
  ctx.restore();

  // ZONE 3: Starlit European Skyline Rooftops aligning pixel-exact to Act 3's starting skyline (`H * 0.92`, `panX = 0`) at t = 24.80s!
  const skyPop = easeOut(clamp((p - 0.36) / 0.25));
  const skyBaseY = lerp(H * 0.80 + (1 - skyPop) * 180, H * 0.92, leapK);
  const skyPan = lerp(pan * 0.14, 0, leapK);
  drawCitySkyline(ctx, W, H, skyBaseY, t, P, { panX: skyPan, night: 0.98, seed: 512 });

  // Foreground boardwalk ledge glides smoothly down out of frame as they leap off (23.4 -> 24.8s)!
  const ledgeY = H * 0.78 + leapK * 260;
  const crumbleK = clamp((t - 21.85) / 2.0);
  const deckEnd = lerp(W + 40, W * 0.76, easeIO(crumbleK));
  if (ledgeY < H + 40) {
    const deck = tornRectPath(-20, ledgeY, deckEnd + 20, 190, { seed: 711, jag: 2, step: 16 });
    drawPaperCutout(ctx, deck, mixHex('#c77a52', P.primary, crumbleK), {
      rimColor: P.cream, rimWidth: 2.5, inkColor: P.ink, inkWidth: 2,
      halftoneColor: P.ink, halftoneSpacing: 7, halftoneRadius: 1.4, halftoneAlpha: 0.22,
    });
    ctx.fillStyle = P.secondary;
    ctx.fillRect(-20, ledgeY, deckEnd + 20, 10);
  }

  if (t >= 21.63 && t < 24.6) {
    const letters = ['B', 'A', 'C', 'K'];
    letters.forEach((ch, idx) => {
      const fk = clamp((t - 22.0 - idx * 0.14) / 1.55);
      const bx = W * 0.10 + idx * 72 - fk * 70;
      const by = ledgeY + 24 + fk * fk * 280;
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-fk * (0.8 + idx * 0.22));
      const bp = tornRectPath(-30, -30, 60, 60, { seed: 740 + idx, jag: 2, step: 12 });
      drawPaperCutout(ctx, bp, idx % 2 === 0 ? P.cobalt : P.accent, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 2 });
      ctx.fillStyle = P.cream; ctx.font = `900 34px 'RisoBlock', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ch, 0, 2);
      ctx.restore();
    });
  }

  // Fluid Couple smoothly blending runHappy -> floatFall right into Act 3's exact coordinates (W*0.5 ± 56, H*0.64)!
  const coupleX = lerp(lerp(W * 0.36, W * 0.60, easeIO(clamp(p / 0.80))), W * 0.50, leapK);
  const coupleY = lerp(H * 0.78 + 4, H * 0.64, leapK);
  const boyOffX = lerp(-58, -56, leapK);
  const girlOffX = lerp(66, 56, leapK);

  drawRedThread(ctx, coupleX - 110, coupleY - 120, coupleX + 110, coupleY - 118, t * 1.4, P.primary, 0.90);
  drawGirl(ctx, coupleX + girlOffX, coupleY, lerp(1.22, 1.15, leapK), {
    P, t, facing: leapK > 0.55 ? -1 : 1,
    pose: 'runHappy', poseNext: 'floatFall', poseBlend: leapK,
    mood: 'love', walkPhase: t * 3.0,
  });
  drawBoy(ctx, coupleX + boyOffX, coupleY, lerp(1.22, 1.15, leapK), {
    P, t, facing: 1,
    pose: 'runHappy', poseNext: 'floatFall', poseBlend: leapK,
    mood: leapK > 0.45 ? 'love' : 'happy', blazerK: 1, walkPhase: t * 3.0,
  });

  // Gentle early golden spark starting to glow between their hands right at 24.30 -> 24.80s (seamlessly continues into Act 3!)
  if (t >= 24.25) {
    const preGlow = easeIO(clamp((t - 24.25) / 0.55));
    drawBloomGlow(ctx, coupleX, coupleY - 108, 22 * preGlow, P.secondary, preGlow * 0.55);
  }

  if (t >= 19.05 && t < 21.60) {
    const fade = easeIO(clamp((t - 19.05) / 0.40)) * (1 - easeIO(clamp((t - 21.20) / 0.40)));
    ctx.save(); ctx.globalAlpha = fade;
    drawRisoSerif(ctx, 'live the life we never had', W * 0.50, H * 0.19, 54, {
      color: P.cream, shadowColor: P.ink, halftoneColor: P.secondary, prog: clamp((t - 19.05) / 0.45), t,
    });
    ctx.restore();
  } else if (t >= 21.63 && t < 24.05) {
    const fade = easeIO(clamp((t - 21.63) / 0.35)) * (1 - easeIO(clamp((t - 23.45) / 0.55)));
    ctx.save(); ctx.globalAlpha = fade;
    drawExtruded3DType(ctx, 'NEVER GOING BACK', W * 0.52, H * 0.20, 66, {
      faceColor: P.secondary, sideColor: P.accent, outlineColor: P.ink, halftoneColor: P.primary,
      depth: 12, prog: clamp((t - 21.63) / 0.40), slam: false, rot: -0.02,
    });
    ctx.restore();
  }
}

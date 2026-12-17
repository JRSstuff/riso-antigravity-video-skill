// Fluid Kinematic Risograph Papercraft Couple Actors (Boy & Girl) — v4 Recreation
// ZERO robotic pose snaps: every joint (torso lean, head tilt, upper arm, bent forearm, legs, blush, blazer)
// supports smooth continuous numerical parameters OR smoothly-blended pose presets, gentle breathing motion,
// and cheek-to-cheek embrace framing where BOTH smiling faces remain 100% visible!
import { boilStep, clamp, easeIO, lerp } from './lib.js';
import { drawPaperCutout } from './riso-textures.js';

/** Continuous pose table so any two poses can be smoothly cross-blended (`mixPose(A, B, k)`) with ZERO snaps! */
const BOY_POSES = {
  sitThink:   { lean: 0.04,  headTilt: 0.09,  armA: -1.35, foreA: -1.15, legs: 0, walkAmp: 0,  bobAmp: 2.0 },
  eatThought: { lean: 0.06,  headTilt: 0.05,  armA: -0.78, foreA: -0.72, legs: 0, walkAmp: 0,  bobAmp: 2.0 },
  suitUp:     { lean: 0.00,  headTilt: -0.02, armA: -0.95, foreA: -1.05, legs: 1, walkAmp: 0,  bobAmp: 2.4 },
  walkHappy:  { lean: 0.10,  headTilt: -0.02, armA: -0.42, foreA: -0.35, legs: 1, walkAmp: 26, bobAmp: 9.0 },
  offerRose:  { lean: 0.04,  headTilt: 0.02,  armA: -0.72, foreA: -0.32, legs: 1, walkAmp: 0,  bobAmp: 2.2 },
  argue:      { lean: 0.07,  headTilt: -0.05, armA: -0.82, foreA: -0.58, legs: 1, walkAmp: 0,  bobAmp: 2.5 },
  throwWind:  { lean: -0.16, headTilt: -0.06, armA: -2.05, foreA: -0.65, legs: 1, walkAmp: 0,  bobAmp: 2.5 },
  throwEnd:   { lean: 0.18,  headTilt: 0.04,  armA: -0.40, foreA: -0.18, legs: 1, walkAmp: 0,  bobAmp: 2.5 },
  runHappy:   { lean: 0.13,  headTilt: -0.02, armA: -0.48, foreA: -0.32, legs: 1, walkAmp: 31, bobAmp: 12.0 },
  floatFall:  { lean: -0.18, headTilt: 0.05,  armA: -0.95, foreA: -0.25, legs: 1, walkAmp: 12, bobAmp: 4.5 },
  embrace:    { lean: 0.05,  headTilt: 0.11,  armA: -0.52, foreA: -0.45, legs: 1, walkAmp: 0,  bobAmp: 2.2 },
};

const GIRL_POSES = {
  wave:      { lean: -0.03, headTilt: -0.04, armA: -1.25, foreA: -0.75, walkAmp: 0,  bobAmp: 2.4, wind: 0.25 },
  laugh:     { lean: 0.02,  headTilt: -0.06, armA: -0.70, foreA: -0.55, walkAmp: 0,  bobAmp: 3.0, wind: 0.25 },
  argue:     { lean: 0.06,  headTilt: -0.06, armA: -0.88, foreA: -0.52, walkAmp: 0,  bobAmp: 2.5, wind: 0.20 },
  danceHold: { lean: 0.03,  headTilt: -0.04, armA: -0.58, foreA: -0.36, walkAmp: 0,  bobAmp: 2.4, wind: 0.30 },
  runHappy:  { lean: 0.13,  headTilt: -0.02, armA: -0.50, foreA: -0.30, walkAmp: 29, bobAmp: 11.5, wind: 0.95 },
  floatFall: { lean: -0.16, headTilt: 0.06,  armA: -0.95, foreA: -0.22, walkAmp: 12, bobAmp: 4.5,  wind: 1.00 },
  embrace:   { lean: 0.06,  headTilt: -0.09, armA: -0.48, foreA: -0.42, walkAmp: 0,  bobAmp: 2.2,  wind: 0.28 },
};

function samplePose(table, poseA, poseB, blend = 0) {
  const a = table[poseA] || table.embrace;
  const b = (poseB && table[poseB]) ? table[poseB] : a;
  const k = easeIO(clamp(blend));
  const out = {};
  for (const key of Object.keys(a)) out[key] = lerp(a[key], b[key], k);
  return out;
}

/** Draw a smooth two-segment jointed papercraft arm (upper arm + bent forearm + hand!) */
function drawJointedArm(ctx, sx, sy, upperLen, foreLen, thick, armAng, foreAng, col, skinCol, P, propFn = null) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(armAng);
  const up = new Path2D();
  up.roundRect(-thick / 2, -2, thick, upperLen + 4, thick / 2);
  drawPaperCutout(ctx, up, col, { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.7 });

  // Elbow hinge -> forearm!
  ctx.translate(0, upperLen);
  ctx.rotate(foreAng);
  const lo = new Path2D();
  lo.roundRect(-thick * 0.45, -2, thick * 0.90, foreLen + 4, thick * 0.45);
  drawPaperCutout(ctx, lo, col, { rimColor: P.cream, rimWidth: 1.6, inkColor: P.ink, inkWidth: 1.6 });

  // Expressive hand at wrist
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.arc(0, foreLen + 4, thick * 0.50, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 1.7; ctx.stroke();

  if (propFn) propFn(ctx, 0, foreLen + 4);
  ctx.restore();
}

/**
 * Fluid Hero Boy Character with smooth continuous pose blending (`pose` -> `poseNext` via `poseBlend`),
 * smooth blazer glow transition (`blazerK: 0..1`), smooth rose bloom (`roseK: 0..1`), and organic breathing!
 */
export function drawBoy(ctx, x, y, scale, {
  P, t = 0, facing = 1,
  pose = 'sitThink', poseNext = null, poseBlend = 0,
  mood = 'neutral', // 'stressed'|'happy'|'argue'|'love'|'blush'
  poseK = 0, blazerK = 0, roseK = 0, forkK = 0, walkPhase = 0,
  // Backward-compatible booleans
  hasBlazer = false, holdingRose = false,
} = {}) {
  const bk = hasBlazer ? Math.max(blazerK, 1) : clamp(blazerK);
  const rk = holdingRose ? Math.max(roseK, 1) : clamp(roseK);
  const ps = samplePose(BOY_POSES, pose, poseNext, poseBlend);

  const b = boilStep(t, 10);
  const jx = ((b * 13) % 3 - 1) * 0.45;
  const jy = ((b * 29) % 3 - 1) * 0.45;

  // Natural continuous chest breath & smooth walk/float bob
  const breath = Math.sin(t * 2.4) * 0.015;
  const bob = ps.walkAmp > 15
    ? -Math.abs(Math.sin(walkPhase * Math.PI)) * ps.bobAmp
    : Math.sin(t * 2.4) * ps.bobAmp;

  ctx.save();
  ctx.translate(x + jx, y + jy + bob);
  ctx.scale(facing * scale, scale);

  // --- LEGS (fade smoothly when standing up from chair!) ---
  if (ps.legs > 0.05) {
    const stride = ps.walkAmp > 0 ? Math.sin(walkPhase * Math.PI) * ps.walkAmp : 0;
    const isFloat = pose === 'floatFall' || poseNext === 'floatFall';
    ctx.save();
    ctx.globalAlpha = clamp(ps.legs);
    for (const [hipX, sw, back] of [[-10, -stride, true], [10, stride, false]]) {
      ctx.save();
      ctx.translate(hipX, -76);
      ctx.rotate(sw * 0.015 + (isFloat ? (back ? 0.28 : -0.14) * (pose === 'floatFall' ? 1 - poseBlend : poseBlend) : 0));
      const lp = new Path2D(); lp.roundRect(-12, 0, 24, 74, 10);
      drawPaperCutout(ctx, lp, back ? P.ink : P.nightTop, {
        rimColor: P.cream, rimWidth: 2.0, inkColor: P.ink, inkWidth: 1.7, shadowBlur: 6, shadowX: 3, shadowY: 4,
      });
      const shoe = new Path2D(); shoe.roundRect(-11, 64, 36, 15, 7);
      drawPaperCutout(ctx, shoe, P.primary, { rimColor: P.cream, rimWidth: 1.6, inkColor: P.ink, inkWidth: 1.7 });
      ctx.restore();
    }
    ctx.restore();
  }

  // --- TORSO (gentle breathing + smooth sweater -> cobalt blazer & persimmon tie morph!) ---
  ctx.save();
  ctx.translate(0, -76);
  ctx.rotate(ps.lean + Math.sin(t * 2.0) * 0.018);
  ctx.scale(1 + breath, 1 - breath * 0.6);

  const torso = new Path2D();
  torso.moveTo(-33, 6);
  torso.lineTo(-39, -78);
  torso.quadraticCurveTo(0, -90, 39, -78);
  torso.lineTo(33, 6);
  torso.closePath();
  drawPaperCutout(ctx, torso, bk > 0.5 ? P.cobalt : '#3c5b70', {
    rimColor: P.cream, rimWidth: 2.6, inkColor: P.ink, inkWidth: 1.9,
    halftoneColor: P.ink, halftoneSpacing: 6, halftoneRadius: 1.3, halftoneAlpha: 0.24,
  });

  // Smoothly appearing crisp collar & swaying persimmon tie when wearing blazer!
  if (bk > 0.02) {
    ctx.save();
    ctx.globalAlpha = easeIO(bk);
    ctx.fillStyle = P.cream;
    ctx.beginPath(); ctx.moveTo(-14, -84); ctx.lineTo(0, -52); ctx.lineTo(14, -84); ctx.closePath(); ctx.fill();
    ctx.save();
    ctx.translate(0, -76);
    ctx.rotate(Math.sin(t * 3.2) * 0.05 - ps.lean * 0.45);
    ctx.fillStyle = P.primary;
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(7, 38); ctx.lineTo(0, 48); ctx.lineTo(-7, 38); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // --- EXPRESSIVE HEAD & FACE (slightly taller `-128` so in cheek-to-cheek embrace his face stays 100% visible!) ---
  ctx.save();
  ctx.translate(4, -128);
  ctx.rotate(ps.headTilt + Math.sin(t * 2.1) * 0.022);

  const head = new Path2D();
  head.arc(0, 0, 38, 0, Math.PI * 2);
  drawPaperCutout(ctx, head, '#f2c191', {
    rimColor: P.cream, rimWidth: 2.6, inkColor: P.ink, inkWidth: 2,
    halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.1, halftoneAlpha: 0.16,
  });

  // Swept dark ink hair cutout
  const hair = new Path2D();
  hair.moveTo(-36, 4);
  hair.bezierCurveTo(-46, -34, -22, -52, 16, -46);
  hair.bezierCurveTo(42, -42, 46, -18, 34, -12);
  hair.quadraticCurveTo(12, -26, -12, -16);
  hair.quadraticCurveTo(-24, -4, -36, 4);
  hair.closePath();
  drawPaperCutout(ctx, hair, P.ink, {
    rimWidth: 0, halftoneColor: P.cobalt, halftoneSpacing: 5, halftoneRadius: 1.2, halftoneAlpha: 0.34,
  });

  // Warm Risograph cheek blush
  ctx.fillStyle = P.primary;
  ctx.globalAlpha = mood === 'blush' || mood === 'love' ? 0.50 : 0.26;
  ctx.beginPath(); ctx.arc(16, 12, 10, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;

  // Expressive Eyes & Eyebrows
  ctx.strokeStyle = P.ink; ctx.fillStyle = P.ink; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  const blink = (t % 3.4) > 3.28;
  if (mood === 'love' || blink) {
    ctx.beginPath(); ctx.arc(16, -2, 6, Math.PI + 0.2, -0.2); ctx.stroke();
  } else if (mood === 'stressed' || mood === 'argue') {
    ctx.beginPath(); ctx.arc(16, -2, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, -13); ctx.lineTo(25, -8); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(16, -2, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(9, -12); ctx.quadraticCurveTo(16, -16, 24, -12); ctx.stroke();
  }

  // Expressive Mouth
  ctx.beginPath();
  if (mood === 'happy' || mood === 'love' || mood === 'blush') {
    ctx.arc(14, 14, 9, 0.15, Math.PI - 0.3);
  } else if (mood === 'argue') {
    ctx.ellipse(16, 18, 6, 4.5, 0, 0, Math.PI * 2);
  } else {
    ctx.moveTo(8, 18); ctx.lineTo(20, 17);
  }
  ctx.stroke();
  ctx.restore();

  // --- FLUID JOINTED FRONT ARM ---
  const eatWave = (pose === 'eatThought' || poseNext === 'eatThought') ? Math.sin(poseK * Math.PI) * -0.58 : 0;
  const runWave = ps.walkAmp > 15 ? Math.sin(walkPhase * Math.PI) * 0.20 : 0;
  const argWave = (pose === 'argue') ? Math.sin(t * 7.5) * 0.18 : 0;
  const suitWave = (pose === 'suitUp') ? Math.sin(t * 4.5) * 0.14 : 0;

  const armAng = ps.armA + eatWave * 0.55 + runWave + argWave + suitWave;
  const foreAng = ps.foreA + eatWave * 0.55;

  drawJointedArm(ctx, 13, -68, 34, 30, 18, armAng, foreAng, bk > 0.5 ? P.cobalt : '#3c5b70', '#f2c191', P, (c, hx, hy) => {
    const fk = forkK > 0 ? forkK : (pose === 'eatThought' ? 1 : 0);
    if (fk > 0.02) {
      c.save(); c.globalAlpha = fk;
      c.strokeStyle = P.ink; c.lineWidth = 2.8;
      c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 24, hy + 12); c.stroke();
      // Glowing golden thought-spark on fork tip!
      const fg = c.createRadialGradient(hx + 27, hy + 13, 2, hx + 27, hy + 13, 16);
      fg.addColorStop(0, P.cream); fg.addColorStop(0.55, P.secondary); fg.addColorStop(1, 'rgba(239,180,58,0)');
      c.fillStyle = fg; c.beginPath(); c.arc(hx + 27, hy + 13, 16, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    if (rk > 0.02) {
      const rs = easeIO(rk);
      c.save(); c.translate(hx, hy); c.scale(rs, rs);
      c.strokeStyle = '#2d7a5b'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -30); c.stroke();
      c.fillStyle = P.primary;
      c.beginPath(); c.arc(20, -34, 12, 0, Math.PI * 2); c.fill();
      c.strokeStyle = P.ink; c.lineWidth = 1.6; c.stroke();
      c.restore();
    }
  });

  ctx.restore(); // end torso
  ctx.restore(); // end boy
}

/**
 * Fluid Hero Girl Character with continuous pose blending, wind-swept hair physics, jointed arm, & breathing!
 */
export function drawGirl(ctx, x, y, scale, {
  P, t = 0, facing = -1,
  pose = 'runHappy', poseNext = null, poseBlend = 0,
  mood = 'happy', walkPhase = 0,
} = {}) {
  const ps = samplePose(GIRL_POSES, pose, poseNext, poseBlend);
  const b = boilStep(t, 10);
  const jx = ((b * 19) % 3 - 1) * 0.45;
  const jy = ((b * 37) % 3 - 1) * 0.45;

  const breath = Math.sin(t * 2.4 + 0.8) * 0.015;
  const bob = ps.walkAmp > 15
    ? -Math.abs(Math.sin(walkPhase * Math.PI + 0.5)) * ps.bobAmp
    : Math.sin(t * 2.4 + 0.8) * ps.bobAmp;

  ctx.save();
  ctx.translate(x + jx, y + jy + bob);
  ctx.scale(facing * scale, scale);

  // Legs
  const stride = ps.walkAmp > 0 ? Math.sin(walkPhase * Math.PI + 0.45) * ps.walkAmp : 0;
  const isFloat = pose === 'floatFall' || poseNext === 'floatFall';
  for (const [hx, sw, back] of [[-8, -stride, true], [8, stride, false]]) {
    ctx.save();
    ctx.translate(hx, -66);
    ctx.rotate(sw * 0.015 + (isFloat ? (back ? 0.26 : -0.12) * (pose === 'floatFall' ? 1 - poseBlend : poseBlend) : 0));
    const lp = new Path2D(); lp.roundRect(-8.5, 0, 17, 64, 8);
    drawPaperCutout(ctx, lp, '#f0be92', { rimColor: P.cream, rimWidth: 1.8, inkColor: P.ink, inkWidth: 1.6 });
    const shoe = new Path2D(); shoe.roundRect(-9, 56, 28, 13, 6);
    drawPaperCutout(ctx, shoe, P.cobalt, { rimColor: P.cream, rimWidth: 1.6, inkColor: P.ink, inkWidth: 1.6 });
    ctx.restore();
  }

  ctx.save();
  ctx.translate(0, -72);
  ctx.rotate(ps.lean + Math.sin(t * 2.0 + 0.7) * 0.018);
  ctx.scale(1 + breath, 1 - breath * 0.6);

  // Flowing back hair wave (smooth continuous wind physics, never blocks partner!)
  const w = ps.wind;
  const hairBack = new Path2D();
  hairBack.moveTo(-14, -140);
  hairBack.bezierCurveTo(-36 - w * 24, -136 + Math.sin(t * 5.5) * 9, -42 - w * 30, -76, -20 - w * 20, -38 + Math.cos(t * 5.0) * 8);
  hairBack.quadraticCurveTo(-8, -56, 6, -96);
  hairBack.closePath();
  drawPaperCutout(ctx, hairBack, '#381e2c', {
    rimColor: P.cream, rimWidth: 2.3, inkColor: P.ink, inkWidth: 1.7,
    halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.2, halftoneAlpha: 0.25,
  });

  // Flared Persimmon-Coral Dress
  const dress = new Path2D();
  dress.moveTo(-25, -74);
  dress.quadraticCurveTo(0, -84, 27, -74);
  dress.lineTo(42, 16);
  dress.quadraticCurveTo(0, 26, -42, 16);
  dress.closePath();
  drawPaperCutout(ctx, dress, P.primary, {
    rimColor: P.cream, rimWidth: 2.6, inkColor: P.ink, inkWidth: 1.9,
    halftoneColor: P.secondary, halftoneSpacing: 6, halftoneRadius: 1.3, halftoneAlpha: 0.28,
  });

  // Marigold scarf/collar accent
  ctx.fillStyle = P.secondary;
  ctx.beginPath(); ctx.ellipse(0, -76, 21, 8.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6; ctx.stroke();

  // Head + Expressive Face
  ctx.save();
  ctx.translate(2, -116);
  ctx.rotate(ps.headTilt + Math.sin(t * 2.2 + 1.0) * 0.022);
  const head = new Path2D(); head.arc(0, 0, 34, 0, Math.PI * 2);
  drawPaperCutout(ctx, head, '#f4c69c', {
    rimColor: P.cream, rimWidth: 2.5, inkColor: P.ink, inkWidth: 1.9,
    halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.0, halftoneAlpha: 0.16,
  });

  const bangs = new Path2D();
  bangs.moveTo(-33, -4);
  bangs.bezierCurveTo(-35, -37, 12, -45, 31, -20);
  bangs.quadraticCurveTo(8, -25, -12, -10);
  bangs.closePath();
  drawPaperCutout(ctx, bangs, '#381e2c', { rimWidth: 0 });

  ctx.fillStyle = P.primary;
  ctx.globalAlpha = mood === 'love' || mood === 'happy' ? 0.48 : 0.24;
  ctx.beginPath(); ctx.arc(14, 11, 9, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = P.ink; ctx.fillStyle = P.ink; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  const blink = (t + 1.3) % 3.3 > 3.18;
  if (mood === 'love' || mood === 'happy' || blink) {
    ctx.beginPath(); ctx.arc(14, -2, 5.8, Math.PI + 0.25, -0.25); ctx.stroke();
    ctx.beginPath(); ctx.arc(12, 13, 8, 0.15, Math.PI - 0.3); ctx.stroke();
  } else if (mood === 'argue') {
    ctx.beginPath(); ctx.arc(14, -2, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6, -12); ctx.lineTo(22, -7); ctx.stroke();
    ctx.beginPath(); ctx.arc(14, 21, 7, Math.PI + 0.4, -0.4); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(14, -2, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(12, 14, 7, 0.2, Math.PI - 0.4); ctx.stroke();
  }
  ctx.restore();

  // Fluid Jointed Arm
  const waveAng = pose === 'wave' ? Math.sin(t * 5.2) * 0.22 : (pose === 'argue' ? Math.sin(t * 7.5 + 1) * 0.18 : 0);
  const runAng = ps.walkAmp > 15 ? Math.sin(walkPhase * Math.PI) * 0.18 : 0;
  drawJointedArm(ctx, 9, -64, 30, 26, 15, ps.armA + waveAng + runAng, ps.foreA, P.primary, '#f4c69c', P);

  ctx.restore(); // end torso
  ctx.restore(); // end girl
}

/** Glowing wavy Red Thread of Fate with smooth glow-first halo! */
export function drawRedThread(ctx, x1, y1, x2, y2, t, color = '#e85842', alpha = 0.85) {
  if (alpha <= 0.01) return;
  const mx = (x1 + x2) * 0.5;
  const my = (y1 + y2) * 0.5 + Math.sin(t * 2.6) * 24;
  ctx.save();
  ctx.lineCap = 'round';
  // Soft warm outer glow halo FIRST so the thread feels alive & luminous!
  ctx.globalAlpha = alpha * 0.32;
  ctx.strokeStyle = color;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.bezierCurveTo(lerp(x1, mx, 0.6), y1 + Math.cos(t * 2.2) * 20, lerp(x2, mx, 0.6), my, x2, y2);
  ctx.stroke();

  ctx.globalAlpha = alpha;
  ctx.lineWidth = 3.0;
  ctx.stroke();
  ctx.restore();
}

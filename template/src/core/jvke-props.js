// Custom Handcrafted Procedural Papercraft Props for JVKE — "this is what falling in love feels like"
// 100% original visual storytelling in Risograph Papercraft style (45° halftones, deckle edges, 10 fps boil).
import { boilStep, clamp, easeIO, easeOut, lerp, mixHex, rng, spring } from './lib.js';
import { drawPaperCutout, makeHalftonePattern, tornRectPath } from './riso-textures.js';
import { drawExtruded3DType, drawRisoSerif } from './riso-type.js';

/**
 * 1) Act 1A ("I got a lot on my mind"):
 *    Bold editorial profile silhouette with swirling paper airplanes, tiny gears, envelopes & clock dials!
 */
export function drawMindHead(ctx, W, H, prog, t, P) {
  const cx = W * 0.48, cy = H * 0.88;
  const k = clamp(prog);
  const b = boilStep(t, 10);

  // Soft marigold halftone aura radiating behind the head
  const auraR = 230 + Math.sin(t * 3.5) * 10;
  ctx.save();
  const grd = ctx.createRadialGradient(cx, cy - 230, 30, cx, cy - 230, auraR);
  grd.addColorStop(0, 'rgba(239, 180, 58, 0.85)');
  grd.addColorStop(0.65, 'rgba(232, 88, 66, 0.25)');
  grd.addColorStop(1, 'rgba(239, 180, 58, 0)');
  ctx.fillStyle = grd;
  ctx.beginPath(); ctx.arc(cx, cy - 230, auraR, 0, Math.PI * 2); ctx.fill();

  // Orbiting paper-cut thoughts bursting out of the mind (spaced cleanly below "A LOT"!)
  const thoughts = [
    { ang: -2.60, rad: 185, kind: 'plane', col: P.paper },
    { ang: -2.18, rad: 192, kind: 'env',   col: P.secondary },
    { ang: -1.56, rad: 175, kind: 'clock', col: P.paper },
    { ang: -0.95, rad: 195, kind: 'plane', col: P.primary },
    { ang: -0.52, rad: 185, kind: 'gear',  col: P.cobalt },
    { ang: -2.92, rad: 175, kind: 'gear',  col: P.primary },
  ];
  thoughts.forEach((th, i) => {
    const pop = spring(clamp((k - i * 0.06) / 0.35), 1.4);
    if (pop <= 0.01) return;
    const a = th.ang + Math.sin(t * 1.4 + i) * 0.08;
    const tx = cx + Math.cos(a) * th.rad * pop;
    const ty = cy - 210 + Math.sin(a) * th.rad * 0.86 * pop;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(Math.sin(t * 2.0 + i * 1.3) * 0.18 + (b % 2) * 0.015);
    ctx.scale(pop, pop);

    if (th.kind === 'plane') {
      const p = new Path2D();
      p.moveTo(-36, 12); p.lineTo(42, -14); p.lineTo(-10, 26); p.lineTo(-14, 10); p.closePath();
      drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
    } else if (th.kind === 'env') {
      const p = tornRectPath(-34, -22, 68, 44, { seed: 30 + i, jag: 1.5, step: 10 });
      drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
      ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-32, -20); ctx.lineTo(0, 4); ctx.lineTo(32, -20); ctx.stroke();
    } else if (th.kind === 'clock') {
      const p = new Path2D(); p.arc(0, 0, 28, 0, Math.PI * 2);
      drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 2 });
      ctx.strokeStyle = P.primary; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -16); ctx.moveTo(0, 0); ctx.lineTo(12, 4); ctx.stroke();
    } else {
      const p = new Path2D();
      for (let g = 0; g < 16; g++) {
        const ga = (g / 16) * Math.PI * 2 + t * 0.9;
        const rr = g % 2 === 0 ? 28 : 20;
        g === 0 ? p.moveTo(Math.cos(ga) * rr, Math.sin(ga) * rr) : p.lineTo(Math.cos(ga) * rr, Math.sin(ga) * rr);
      }
      p.closePath();
      drawPaperCutout(ctx, p, th.col, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
      ctx.fillStyle = P.paper; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  });

  // Sculpted Risograph Profile Silhouette Bust (warm cobalt coat + halftone portrait!)
  ctx.save();
  ctx.translate(cx, cy + (1 - easeOut(clamp(k * 2.5))) * 90);
  const shoulders = new Path2D();
  shoulders.moveTo(-170, 40);
  shoulders.quadraticCurveTo(-150, -90, -45, -105);
  shoulders.lineTo(45, -105);
  shoulders.quadraticCurveTo(155, -88, 175, 40);
  shoulders.closePath();
  drawPaperCutout(ctx, shoulders, P.cobalt, {
    rimColor: P.cream, rimWidth: 3.5, inkColor: P.ink, inkWidth: 2,
    halftoneColor: P.ink, halftoneSpacing: 6, halftoneRadius: 1.5, halftoneAlpha: 0.28,
  });

  // Profile head looking gracefully to the right
  const head = new Path2D();
  head.moveTo(-36, -100);
  head.lineTo(-34, -155);
  head.bezierCurveTo(-92, -168, -96, -278, -14, -296);
  head.bezierCurveTo(56, -308, 86, -264, 78, -214);
  head.lineTo(94, -196); // nose
  head.lineTo(76, -184);
  head.lineTo(80, -166); // lips
  head.quadraticCurveTo(72, -138, 36, -136); // chin
  head.lineTo(32, -100);
  head.closePath();
  drawPaperCutout(ctx, head, '#f0bf8c', {
    rimColor: P.cream, rimWidth: 3.2, inkColor: P.ink, inkWidth: 2,
    halftoneColor: P.primary, halftoneSpacing: 7, halftoneRadius: 1.3, halftoneAlpha: 0.24,
  });

  // Swept vintage ink hair cap
  const hair = new Path2D();
  hair.moveTo(-36, -168);
  hair.bezierCurveTo(-98, -192, -98, -296, -4, -310);
  hair.bezierCurveTo(66, -320, 94, -276, 78, -242);
  hair.quadraticCurveTo(32, -262, -4, -228);
  hair.quadraticCurveTo(-18, -190, -36, -168);
  hair.closePath();
  drawPaperCutout(ctx, hair, P.ink, {
    rimWidth: 0, halftoneColor: P.cobalt, halftoneSpacing: 5, halftoneRadius: 1.3, halftoneAlpha: 0.38,
  });

  // Subtle serene eye & cheek halftone blush
  ctx.fillStyle = P.primary;
  ctx.globalAlpha = 0.45;
  ctx.beginPath(); ctx.arc(46, -186, 15, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(54, -214, 11, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/**
 * 2) Act 1B ("Got some more on my plate"):
 *    Oversized Risograph ceramic dinner plate piling up with manila folders, notes & coffee rings!
 */
export function drawOverloadedPlate(ctx, W, H, prog, t, P) {
  const cx = W * 0.5, cy = H * 0.64;
  const k = clamp(prog);

  // Checkered cafe tablecloth stripes
  ctx.save();
  ctx.fillStyle = P.paper;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = makeHalftonePattern(ctx, P.cobalt, { spacing: 10, radius: 2.2, alpha: 0.14 });
  ctx.fillRect(0, 0, W, H);

  // Subtle vintage coffee-cup ring stain on tablecloth
  ctx.strokeStyle = 'rgba(138, 35, 59, 0.18)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(W * 0.16, H * 0.78, 56, 0, Math.PI * 2); ctx.stroke();

  // Tilted elliptical Risograph dinner plate
  ctx.save();
  ctx.translate(cx, cy);
  const plateOuter = new Path2D();
  plateOuter.ellipse(0, 48, 290, 96, 0, 0, Math.PI * 2);
  drawPaperCutout(ctx, plateOuter, P.cream, {
    rimWidth: 0, inkColor: P.ink, inkWidth: 2.8, shadowBlur: 22, shadowX: 0, shadowY: 16,
  });
  ctx.strokeStyle = P.cobalt; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(0, 46, 250, 76, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = P.primary; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 46, 200, 56, 0, 0, Math.PI * 2); ctx.stroke();

  // Stacked paper folders & memos dropping onto the plate one by one!
  const items = [
    { label: 'DEADLINES', col: P.cobalt,    w: 250, h: 46, rot: -0.04, dropAt: 0.04 },
    { label: 'OVERTIME',  col: P.secondary, w: 235, h: 46, rot:  0.05, dropAt: 0.18 },
    { label: 'NO SLEEP',  col: P.primary,   w: 245, h: 48, rot: -0.03, dropAt: 0.34 },
    { label: 'WORRIES',   col: P.paper,     w: 225, h: 46, rot:  0.04, dropAt: 0.50 },
  ];
  items.forEach((it, idx) => {
    const dk = spring(clamp((k - it.dropAt) / 0.34), 1.35);
    if (dk <= 0.01) return;
    const yTarget = 16 - idx * 46;
    const yCur = lerp(-420, yTarget, dk);
    ctx.save();
    ctx.translate(Math.sin(idx * 2.1) * 14, yCur);
    ctx.rotate(it.rot);
    const fp = tornRectPath(-it.w / 2, -it.h / 2, it.w, it.h, { seed: 210 + idx, jag: 2, step: 12 });
    drawPaperCutout(ctx, fp, it.col, {
      rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 2, shadowBlur: 10, shadowX: 4, shadowY: 6,
    });
    ctx.fillStyle = it.col === P.cobalt ? P.cream : P.ink;
    ctx.font = `900 20px 'RisoMono', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(it.label, 0, 2);
    ctx.restore();
  });
  ctx.restore();
  ctx.restore();
}

/**
 * 3) Act 2 ("My baby got me looking forward to the end of the day"):
 *    European hilltop viaduct bridge with a paper-cut tram gliding toward a glowing oversized sunset clock!
 */
export function drawSunsetTramBridge(ctx, W, H, prog, t, P) {
  const k = clamp(prog);
  const clockX = W * 0.5, clockY = H * 0.36;
  const clockR = 148 * spring(clamp((k - 0.1) / 0.35), 1.25);

  // Oversized glowing warm paper sunset clock rising behind the viaduct!
  if (clockR > 4) {
    ctx.save();
    ctx.translate(clockX, clockY);
    const grd = ctx.createRadialGradient(0, 0, clockR * 0.5, 0, 0, clockR * 1.9);
    grd.addColorStop(0, 'rgba(239, 180, 58, 0.55)');
    grd.addColorStop(1, 'rgba(239, 180, 58, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(0, 0, clockR * 1.9, 0, Math.PI * 2); ctx.fill();

    const dial = new Path2D(); dial.arc(0, 0, clockR, 0, Math.PI * 2);
    drawPaperCutout(ctx, dial, P.cream, {
      rimColor: P.primary, rimWidth: 5, inkColor: P.ink, inkWidth: 2.5,
      halftoneColor: P.secondary, halftoneSpacing: 8, halftoneRadius: 1.6, halftoneAlpha: 0.22,
    });
    // Hour tick marks & swiftly advancing sunset hands approaching 6:00 PM!
    ctx.strokeStyle = P.ink;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.lineWidth = i % 3 === 0 ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (clockR - 20), Math.sin(a) * (clockR - 20));
      ctx.lineTo(Math.cos(a) * (clockR - 8), Math.sin(a) * (clockR - 8));
      ctx.stroke();
    }
    const minAng = -Math.PI / 2 + easeIO(k) * Math.PI * 3.5;
    const hrAng = -Math.PI * 0.1 + easeIO(k) * Math.PI * 0.45;
    ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hrAng) * clockR * 0.48, Math.sin(hrAng) * clockR * 0.48); ctx.stroke();
    ctx.strokeStyle = P.primary; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(minAng) * clockR * 0.72, Math.sin(minAng) * clockR * 0.72); ctx.stroke();
    ctx.restore();
  }

  // Arched stone-paper viaduct bridge across foreground (y = H*0.74)
  const by = H * 0.74;
  ctx.save();
  const bridge = new Path2D();
  bridge.moveTo(-20, by);
  bridge.lineTo(W + 20, by);
  bridge.lineTo(W + 20, H + 20);
  bridge.lineTo(-20, H + 20);
  bridge.closePath();
  drawPaperCutout(ctx, bridge, P.cobalt, {
    rimColor: P.cream, rimWidth: 3, inkColor: P.ink, inkWidth: 2,
    halftoneColor: P.ink, halftoneSpacing: 7, halftoneRadius: 1.5, halftoneAlpha: 0.25,
  });
  // Cutout bridge arches showing glowing twilight water underneath
  for (let ax = 80; ax < W + 60; ax += 180) {
    ctx.fillStyle = mixHex(P.duskBot, P.nightTop, k * 0.6);
    ctx.beginPath();
    ctx.arc(ax, H + 4, 68, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.stroke();
  }

  // Charming vintage paper-cut tram gliding smoothly across the viaduct from left -> right!
  const tramX = lerp(-180, W * 0.72, easeIO(k));
  const bounce = Math.sin(t * 14) * 1.8;
  ctx.save();
  ctx.translate(tramX, by - 46 + bounce);
  const tramP = tornRectPath(-95, -42, 190, 74, { seed: 71, jag: 1.2, step: 14 });
  drawPaperCutout(ctx, tramP, P.secondary, {
    rimColor: P.cream, rimWidth: 2.5, inkColor: P.ink, inkWidth: 2.2,
    halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.2, halftoneAlpha: 0.2,
  });
  ctx.fillStyle = P.primary;
  ctx.fillRect(-95, 2, 190, 20);
  // Glowing tram windows
  for (let wx = -74; wx <= 44; wx += 38) {
    ctx.fillStyle = P.cream;
    ctx.fillRect(wx, -30, 28, 26);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2;
    ctx.strokeRect(wx, -30, 28, 26);
  }
  // Roof pantograph wire
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-18, -42); ctx.lineTo(0, -64); ctx.lineTo(18, -42); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/**
 * 4) Act 3 ("What you say? You and me?"):
 *    Two vintage serrated cinema/train tickets ("YOU" & "ME") sliding together and locking with sparkles!
 */
export function drawAdmitTickets(ctx, W, H, prog, t, P) {
  const k = clamp(prog);
  const joinK = spring(clamp((k - 0.18) / 0.50), 1.35);
  const cx = W * 0.5, cy = H * 0.52;
  const tw = 270, th = 165;

  const drawTicket = (side, word, fillCol, textCol) => {
    const gap = lerp(W * 0.48, tw * 0.5 + 3, joinK);
    const tx = cx + side * gap;
    const rot = side * lerp(0.22, 0.03, joinK) + Math.sin(t * 2.5 + side) * 0.015;
    ctx.save();
    ctx.translate(tx, cy);
    ctx.rotate(rot);

    // Classic notched vintage ticket silhouette
    const p = new Path2D();
    const hw = tw / 2, hh = th / 2, nr = 18;
    p.moveTo(-hw, -hh);
    p.lineTo(hw, -hh);
    p.lineTo(hw, -nr);
    p.arc(hw, 0, nr, -Math.PI / 2, Math.PI / 2, true);
    p.lineTo(hw, hh);
    p.lineTo(-hw, hh);
    p.lineTo(-hw, nr);
    p.arc(-hw, 0, nr, Math.PI / 2, -Math.PI / 2, true);
    p.closePath();

    drawPaperCutout(ctx, p, fillCol, {
      rimColor: P.cream, rimWidth: 3, inkColor: P.ink, inkWidth: 2.2, shadowBlur: 18, shadowX: 6, shadowY: 10,
      halftoneColor: P.ink, halftoneSpacing: 7, halftoneRadius: 1.3, halftoneAlpha: 0.16,
    });

    // Inner ticket border + perforated serial number
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2;
    ctx.strokeRect(-hw + 16, -hh + 14, tw - 32, th - 28);
    ctx.fillStyle = P.ink;
    ctx.font = `700 13px 'RisoMono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('★  ADMIT ONE  ·  NO. 0428  ★', 0, -hh + 34);
    ctx.fillText('VALID FOREVER · GOOD FOR TWO', 0, hh - 26);

    ctx.fillStyle = textCol;
    ctx.font = `900 72px 'RisoBlock', sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.fillText(word, 0, 6);
    ctx.restore();
  };

  drawTicket(-1, 'YOU', P.primary, P.cream);
  drawTicket( 1, 'ME',  P.secondary, P.ink);

  // Golden Risograph starburst flash right at the perforated seam when the two tickets click together!
  if (k > 0.56) {
    const sk = clamp((k - 0.56) / 0.34);
    const sr = easeOut(sk) * 74;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t * 1.6);
    ctx.globalAlpha = 1 - sk * 0.55;
    ctx.fillStyle = P.cream;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = i % 2 === 0 ? sr : sr * 0.28;
      i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/**
 * 5) Act 6A ("Live the life we never had"):
 *    Tilted vintage Polaroid frame dropping onto velvet dusk with two silhouettes watching a persimmon sunset!
 */
export function drawPolaroidHarbor(ctx, W, H, prog, t, P) {
  const sc = spring(clamp(prog), 1.25);
  if (sc <= 0.01) return;
  const pw = 370, ph = 435;
  ctx.save();
  ctx.translate(W * 0.5, H * 0.49);
  ctx.rotate(-0.045 + Math.sin(t * 1.4) * 0.015);
  ctx.scale(sc, sc);

  const frame = tornRectPath(-pw / 2, -ph / 2, pw, ph, { seed: 444, jag: 1.8, step: 16 });
  drawPaperCutout(ctx, frame, P.cream, {
    rimWidth: 0, inkColor: P.ink, inkWidth: 2, shadowBlur: 26, shadowX: 10, shadowY: 16,
  });

  // Inner developed Polaroid photo (warm persimmon sunset over cobalt harbor water + couple silhouettes!)
  const px = -pw / 2 + 24, py = -ph / 2 + 24, iw = pw - 48, ih = pw - 48;
  ctx.save();
  ctx.beginPath(); ctx.rect(px, py, iw, ih); ctx.clip();
  const g = ctx.createLinearGradient(0, py, 0, py + ih);
  g.addColorStop(0, P.primary); g.addColorStop(0.55, P.secondary); g.addColorStop(1, P.cobalt);
  ctx.fillStyle = g; ctx.fillRect(px, py, iw, ih);
  // Setting sun disc
  ctx.fillStyle = P.cream;
  ctx.beginPath(); ctx.arc(0, py + ih * 0.62, 74, 0, Math.PI * 2); ctx.fill();
  // Shimmering water horizon
  ctx.fillStyle = P.cobalt; ctx.fillRect(px, py + ih * 0.64, iw, ih * 0.36);
  ctx.fillStyle = P.secondary;
  for (let wy = 0; wy < 6; wy++) {
    const rw = 110 - wy * 14;
    ctx.fillRect(-rw / 2 + Math.sin(t * 3 + wy) * 6, py + ih * 0.67 + wy * 16, rw, 5);
  }
  // Two hand-in-hand silhouettes on the harbor pier!
  ctx.fillStyle = P.ink;
  ctx.fillRect(px, py + ih * 0.84, iw, ih * 0.16);
  for (const sx of [-24, 24]) {
    ctx.beginPath(); ctx.arc(sx, py + ih * 0.56, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(sx - 13, py + ih * 0.61, 26, 78);
  }
  ctx.lineWidth = 6; ctx.strokeStyle = P.ink;
  ctx.beginPath(); ctx.moveTo(-12, py + ih * 0.69); ctx.lineTo(12, py + ih * 0.69); ctx.stroke();

  // Vintage halftone texture over photo
  ctx.fillStyle = makeHalftonePattern(ctx, P.ink, { spacing: 5, radius: 1.0, alpha: 0.18 });
  ctx.fillRect(px, py, iw, ih);
  ctx.restore();

  ctx.strokeStyle = P.ink; ctx.lineWidth = 2;
  ctx.strokeRect(px, py, iw, ih);

  // Handwritten italic Polaroid caption underneath!
  ctx.fillStyle = P.ink;
  ctx.font = `italic 700 26px 'RisoSerif', Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.fillText('live the life we never had', 0, ph / 2 - 42);
  ctx.restore();
}

/**
 * 6) Act 6B ("Like we're never going back"):
 *    Parapet ledge with tumbling persimmon-and-marigold letter blocks peeling off into starry night!
 */
export function drawPeelingBridgeTrack(ctx, W, H, prog, t, P) {
  const k = clamp(prog);
  const ly = H * 0.68;

  // Solid left ledge + tumbling right blocks spelling "B A C K" falling into the night!
  const ledge = tornRectPath(-20, ly, W * 0.66, 66, { seed: 612, jag: 2, step: 14 });
  drawPaperCutout(ctx, ledge, P.primary, {
    rimColor: P.cream, rimWidth: 2.5, inkColor: P.ink, inkWidth: 2,
    halftoneColor: P.ink, halftoneSpacing: 6, halftoneRadius: 1.4, halftoneAlpha: 0.22,
  });
  ctx.fillStyle = P.secondary;
  ctx.fillRect(-20, ly, W * 0.66, 12);

  // Animated walking red sneakers stepping confidently forward across the ledge!
  const stepX = lerp(W * 0.22, W * 0.56, easeIO(k));
  const walkCycle = t * 5.2;
  for (const leg of [-1, 1]) {
    const phase = walkCycle + (leg < 0 ? 0 : Math.PI);
    const sx = stepX + Math.cos(phase) * 28;
    const sy = ly - Math.max(0, Math.sin(phase)) * 22;
    ctx.save();
    ctx.strokeStyle = P.cobalt; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(stepX, ly - 155); ctx.lineTo(sx, sy - 10); ctx.stroke();
    // Crisp retro red sneaker cutout
    const shoe = new Path2D();
    shoe.roundRect(sx - 18, sy - 18, 56, 20, 8);
    drawPaperCutout(ctx, shoe, P.primary, { rimColor: P.cream, rimWidth: 2.2, inkColor: P.ink, inkWidth: 2 });
    ctx.fillStyle = P.cream; ctx.fillRect(sx - 18, sy - 4, 56, 6);
    ctx.restore();
  }

  // Tumbling "B A C K" paper-cut blocks peeling off the right edge!
  const letters = ['B', 'A', 'C', 'K'];
  letters.forEach((ch, idx) => {
    const fk = clamp((k - 0.22 - idx * 0.10) / 0.62);
    const bx = W * 0.68 + idx * 78 + fk * 46;
    const by = ly + 32 + fk * fk * 290;
    const rot = fk * (0.65 + idx * 0.35);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(rot);
    const bp = tornRectPath(-34, -34, 68, 68, { seed: 620 + idx, jag: 2, step: 12 });
    drawPaperCutout(ctx, bp, idx % 2 === 0 ? P.cream : P.secondary, {
      rimWidth: 0, inkColor: P.ink, inkWidth: 2.2, shadowBlur: 12, shadowX: 5, shadowY: 8,
    });
    ctx.fillStyle = P.accent;
    ctx.font = `900 38px 'RisoBlock', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 2);
    ctx.restore();
  });
}

/**
 * 7) Act 8B ("like sun on my skin"):
 *    Radiant striped Risograph Sun pouring diagonal halftone golden beams across a closed-eye peaceful face!
 */
export function drawSunOnSkin(ctx, W, H, prog, t, P) {
  const k = clamp(prog);
  // Warm golden-apricot halftone paper backdrop
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, P.cream); g.addColorStop(0.5, P.secondary); g.addColorStop(1, P.primary);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Slanted golden sunbeams radiating from upper-left Risograph sun
  const sunX = W * 0.24, sunY = H * 0.30;
  ctx.save();
  ctx.translate(sunX, sunY);
  ctx.rotate(t * 0.16);
  for (let i = 0; i < 14; i++) {
    const a0 = (i / 14) * Math.PI * 2;
    const a1 = a0 + 0.14;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, W * 1.1, a0, a1);
    ctx.closePath();
    ctx.fillStyle = 'rgba(251, 243, 226, 0.26)';
    ctx.fill();
  }
  // Striped Risograph Sun Disc!
  const sr = 128 * spring(clamp(k * 2.2), 1.3);
  ctx.beginPath(); ctx.arc(0, 0, sr, 0, Math.PI * 2);
  ctx.save(); ctx.clip();
  ctx.fillStyle = P.primary; ctx.fillRect(-sr, -sr, sr * 2, sr * 2);
  ctx.fillStyle = P.secondary;
  for (let y = -sr; y < sr; y += 20) ctx.fillRect(-sr, y, sr * 2, 10);
  ctx.restore();
  ctx.strokeStyle = P.cream; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 0, sr, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  // Serene closed-eye face illustration on right catching the golden rays!
  ctx.save();
  ctx.translate(W * 0.76, H * 0.44);
  const cheek = ctx.createRadialGradient(-30, 80, 10, -30, 80, 180);
  cheek.addColorStop(0, 'rgba(232, 88, 66, 0.45)');
  cheek.addColorStop(1, 'rgba(232, 88, 66, 0)');
  ctx.fillStyle = cheek;
  ctx.beginPath(); ctx.arc(-30, 80, 180, 0, Math.PI * 2); ctx.fill();

  // Graceful ink eyebrow & closed eyelashes
  ctx.strokeStyle = P.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-110, -78); ctx.quadraticCurveTo(-15, -118, 95, -82); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-105, -20); ctx.quadraticCurveTo(-8, 46, 98, -16); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const lx = lerp(-80, 74, i / 5);
    const ly = 14 - Math.pow((i - 2.5) / 2.5, 2) * 18;
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + (i - 2.5) * 6, ly + 26); ctx.stroke();
  }
  ctx.restore();

  drawExtruded3DType(ctx, 'SUN', W * 0.48, H * 0.56, 136, {
    faceColor: P.secondary, sideColor: P.primary, outlineColor: P.ink, halftoneColor: P.cream,
    depth: 16, prog: clamp(k * 2.4), slam: false, rot: -0.04,
  });
}

/**
 * 8) Act 9A ("So this is love, I know it is"):
 *    Warm glowing Risograph sky lanterns & folded red origami hearts floating upward over starry skyline!
 */
export function drawSkyLanterns(ctx, W, H, prog, t, P, beatPulse = 0) {
  const rand = rng(912);
  for (let i = 0; i < 16; i++) {
    const lx = rand() * W;
    const baseY = H * (0.25 + rand() * 0.78);
    const speed = 28 + rand() * 34;
    const y = ((baseY - t * speed) % (H + 140) + (H + 140)) % (H + 140) - 70;
    const x = lx + Math.sin(t * 1.4 + i) * 18;
    const sc = 0.55 + rand() * 0.75;
    const isHeart = i % 3 === 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    // Warm golden halo
    const grd = ctx.createRadialGradient(0, 0, 4, 0, 0, 62 * (1 + beatPulse * 0.14));
    grd.addColorStop(0, isHeart ? 'rgba(232, 88, 66, 0.52)' : 'rgba(239, 180, 58, 0.58)');
    grd.addColorStop(1, 'rgba(239, 180, 58, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();

    if (isHeart) {
      const hs = 28;
      const hp = new Path2D();
      hp.moveTo(0, hs);
      hp.bezierCurveTo(-hs * 1.3, hs * 0.1, -hs * 1.1, -hs, 0, -hs * 0.32);
      hp.bezierCurveTo(hs * 1.1, -hs, hs * 1.3, hs * 0.1, 0, hs);
      hp.closePath();
      drawPaperCutout(ctx, hp, P.primary, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
    } else {
      const lp = new Path2D();
      lp.moveTo(-22, -28); lp.lineTo(22, -28); lp.lineTo(15, 22); lp.lineTo(-15, 22); lp.closePath();
      drawPaperCutout(ctx, lp, P.secondary, {
        rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6,
        halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.3, halftoneAlpha: 0.28,
      });
      ctx.fillStyle = P.cream;
      ctx.beginPath(); ctx.arc(0, 14, 7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}

/**
 * 9) Act 10A ("But you make me feel some type of way"):
 *    Paper-cut vintage wooden signpost whose directional arrows flip out one by one!
 */
export function drawCrossroadsSignpost(ctx, W, H, prog, t, P) {
  const cx = W * 0.5, k = clamp(prog);
  // Central vertical wood post
  const post = tornRectPath(cx - 14, H * 0.14, 28, H * 0.88, { seed: 801, jag: 1.4, step: 18 });
  drawPaperCutout(ctx, post, P.cream, { rimWidth: 0, inkColor: P.ink, inkWidth: 2.5 });

  const signs = [
    { text: 'SOME', dir: -1, y: H * 0.28, rot: -0.06, at: 0.05, col: P.cream,     ink: P.ink },
    { text: 'TYPE', dir:  1, y: H * 0.42, rot:  0.05, at: 0.22, col: P.secondary, ink: P.ink },
    { text: 'OF',   dir: -1, y: H * 0.55, rot: -0.04, at: 0.38, col: P.primary,   ink: P.cream },
    { text: 'WAY',  dir:  1, y: H * 0.68, rot:  0.04, at: 0.54, col: P.cream,     ink: P.accent },
  ];

  signs.forEach((sg, idx) => {
    const sk = spring(clamp((k - sg.at) / 0.30), 1.45);
    if (sk <= 0.01) return;
    const sw = 240, sh = 66;
    ctx.save();
    ctx.translate(cx, sg.y);
    ctx.rotate(sg.rot);
    ctx.scale(sk, 1);

    // Pointed directional wooden arrow board!
    const p = new Path2D();
    if (sg.dir < 0) {
      p.moveTo(22, -sh / 2); p.lineTo(-sw + 36, -sh / 2); p.lineTo(-sw, 0); p.lineTo(-sw + 36, sh / 2); p.lineTo(22, sh / 2); p.closePath();
    } else {
      p.moveTo(-22, -sh / 2); p.lineTo(sw - 36, -sh / 2); p.lineTo(sw, 0); p.lineTo(sw - 36, sh / 2); p.lineTo(-22, sh / 2); p.closePath();
    }
    drawPaperCutout(ctx, p, sg.col, {
      rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 2.4, shadowBlur: 14, shadowX: 5, shadowY: 8,
    });

    ctx.fillStyle = sg.ink;
    ctx.font = `900 38px 'RisoBlock', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sg.text, sg.dir * (sw * 0.44), 3);
    ctx.restore();
  });
}

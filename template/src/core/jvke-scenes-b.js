// ONE UNIFIED CONTINUOUS SECOND-HALF WORLD (24.80s -> 53.70s) — v4 Full Recreation
// ZERO FUNCTION SEAM AT 31.80s!! ZERO POP-IN PARTICLES, ZERO POP-IN HEARTS, ZERO HIDDEN FACES!
// Every single transition flows seamlessly inside ONE continuous world:
//   24.80 -> 26.15: Starry weightless breath (exact match from Date Montage leap) -> golden spark swells!
//   26.15 -> 30.55: Spark blooms into 16 golden sunbeams ("FEEL") -> pan upper-left into Striped Sun & Sunlit Portrait ("sun on my skin")
//   30.55 -> 35.33: Sun physically sets behind rising skyline -> lanterns, warm aura, BOTH-FACES-VISIBLE couple & glow-first Heart bloom smoothly!
//   35.20 -> 37.95: Living Pop-Up Theater Stage ("SUPER CLICHÉ") — curtains, moon-on-a-string, origami doves, marquee heart!
//   37.30 -> 39.85: Gravity reverses — skyline drifts downward, fluid embrace->float blend, glowing tracing wind ribbon ("some type of way")!
//   39.45 -> 45.65: Slow-motion starlight fall & blooming rose-petal clouds ("falling, falling in love") -> clouds smoothly part!
//   44.25 -> 53.70: Moonlit harbor pier rebuilds underneath — cafe lights, shooting-star heart, glow-first butterflies, fireworks & live Polaroid matte!
import { clamp, easeIO, easeOut, invLerp, lerp, mixHex, rng } from './lib.js';
import { drawPaperCutout, makeHalftonePattern, tornRectPath } from './riso-textures.js';
import { drawExtruded3DType, drawRisoSerif, drawRubberStamp } from './riso-type.js';
import { drawCitySkyline, drawFerrisWheel, drawFireworks, drawRisoSky } from './riso-props.js';
import { drawSkyLanterns } from './jvke-props.js';
import { drawBoy, drawGirl, drawRedThread } from './couple-actors.js';
import { drawBloomGlow, glowReveal } from './global-atmosphere.js';

/** Sunlit close-up portrait + slender warm hand cradling her cheek ("sun on my skin") */
function drawSunlitSkinPortrait(ctx, x, y, t, P, sunWashProg, touchProg) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4) * 5);

  const hair = new Path2D();
  hair.moveTo(-40, -240);
  hair.bezierCurveTo(180, -250, 260, -40, 220, 260);
  hair.lineTo(-140, 260);
  hair.bezierCurveTo(-180, 60, -140, -200, -40, -240);
  hair.closePath();
  drawPaperCutout(ctx, hair, '#341a28', { rimColor: P.cream, rimWidth: 3.5, inkColor: P.ink, inkWidth: 2 });

  const skinShape = new Path2D();
  skinShape.moveTo(-190, 260);
  skinShape.quadraticCurveTo(-175, 130, -56, 105);
  skinShape.lineTo(-50, 35);
  skinShape.bezierCurveTo(-125, 18, -142, -138, -45, -182);
  skinShape.bezierCurveTo(60, -210, 128, -130, 110, -28);
  skinShape.quadraticCurveTo(96, 62, 56, 108);
  skinShape.quadraticCurveTo(175, 135, 195, 260);
  skinShape.closePath();
  drawPaperCutout(ctx, skinShape, '#f4c599', {
    rimColor: P.cream, rimWidth: 3.2, inkColor: P.ink, inkWidth: 2.2,
    halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.2, halftoneAlpha: 0.22,
  });

  ctx.save();
  ctx.clip(skinShape);
  const sweepX = lerp(-230, 190, easeIO(sunWashProg));
  const sunWash = ctx.createLinearGradient(sweepX - 140, -220, sweepX + 140, 220);
  sunWash.addColorStop(0, 'rgba(255, 244, 210, 0)');
  sunWash.addColorStop(0.5, 'rgba(255, 240, 185, 0.72)');
  sunWash.addColorStop(1, 'rgba(255, 244, 210, 0)');
  ctx.fillStyle = sunWash;
  ctx.fillRect(-240, -240, 480, 520);
  const blush = ctx.createRadialGradient(-38, -40, 8, -38, -40, 82);
  blush.addColorStop(0, 'rgba(232, 88, 66, 0.45)');
  blush.addColorStop(1, 'rgba(232, 88, 66, 0)');
  ctx.fillStyle = blush;
  ctx.beginPath(); ctx.arc(-38, -40, 82, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  const frontBangs = new Path2D();
  frontBangs.moveTo(-112, -110);
  frontBangs.bezierCurveTo(-105, -200, 48, -215, 118, -115);
  frontBangs.quadraticCurveTo(34, -155, -28, -148);
  frontBangs.quadraticCurveTo(-78, -142, -112, -110);
  frontBangs.closePath();
  drawPaperCutout(ctx, frontBangs, '#341a28', {
    rimWidth: 0, halftoneColor: P.primary, halftoneSpacing: 6, halftoneRadius: 1.1, halftoneAlpha: 0.22,
  });

  ctx.strokeStyle = P.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 4.2;
  ctx.beginPath(); ctx.moveTo(-80, -100); ctx.quadraticCurveTo(-46, -116, -12, -100); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-78, -68); ctx.quadraticCurveTo(-45, -46, -10, -68); ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-72, -62); ctx.lineTo(-80, -56);
  ctx.moveTo(-58, -57); ctx.lineTo(-63, -49);
  ctx.moveTo(-36, -57); ctx.lineTo(-32, -49);
  ctx.stroke();
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-82, -74); ctx.quadraticCurveTo(-96, -34, -84, -22); ctx.quadraticCurveTo(-76, -18, -68, -22);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-66, 8); ctx.quadraticCurveTo(-42, 24, -14, 8); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-98, 152); ctx.quadraticCurveTo(-36, 168, -6, 152); ctx.stroke();

  const tk = easeIO(touchProg);
  ctx.save();
  ctx.translate(lerp(-340, -118, tk), lerp(155, 48, tk));
  ctx.rotate(lerp(-0.30, -0.04, tk));
  const hand = new Path2D();
  hand.moveTo(-165, 138); hand.lineTo(-34, 34);
  hand.quadraticCurveTo(-18, 6, 4, -8); hand.quadraticCurveTo(16, -14, 18, -2); hand.quadraticCurveTo(18, 10, 0, 26);
  hand.quadraticCurveTo(28, -22, 48, -18); hand.quadraticCurveTo(58, -14, 46, 6); hand.lineTo(18, 40);
  hand.quadraticCurveTo(52, 8, 60, 18); hand.quadraticCurveTo(66, 28, 48, 44); hand.lineTo(14, 62);
  hand.quadraticCurveTo(44, 48, 46, 60); hand.quadraticCurveTo(46, 72, 16, 82); hand.lineTo(-108, 182);
  hand.closePath();
  drawPaperCutout(ctx, hand, '#f0be90', {
    rimColor: P.cream, rimWidth: 2.6, inkColor: P.ink, inkWidth: 2.1,
    halftoneColor: P.secondary, halftoneSpacing: 6, halftoneRadius: 1.1, halftoneAlpha: 0.22,
  });
  ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(4, 24); ctx.lineTo(24, 2);
  ctx.moveTo(10, 46); ctx.lineTo(34, 26);
  ctx.moveTo(10, 66); ctx.lineTo(28, 56);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/**
 * ONE SINGLE CONTINUOUS WORLD FROM 24.80s ALL THE WAY TO 53.70s — ZERO BOUNDARY SEAMS!
 */
export function drawContinuousSecondHalf(ctx, W, H, t, P, beatPulse = 0) {
  // === CONTINUOUS TIMELINE ENVELOPES (every single transition smoothly ramps 0 -> 1!) ===
  const sparkBloom = easeIO(clamp((t - 25.95) / 0.45));
  const panToSun = easeIO(clamp((t - 27.45) / 0.90));
  const portraitIn = easeIO(clamp((t - 27.75) / 0.85));
  const sunExit = easeIO(clamp((t - 30.48) / 0.62));
  const sunsetRebuild = easeIO(clamp((t - 30.55) / 1.35)); // Sun sets, skyline & lanterns emerge smoothly!
  const coupleRise = easeIO(clamp((t - 31.02) / 0.92));    // Opaque cheek-to-cheek couple rises cleanly above skyline!
  const heartGR = glowReveal(t, 31.50, { glowDur: 0.55, revealDelay: 0.22, revealDur: 0.60 }); // Glows FIRST, then heart blooms!

  const clicheK = easeIO(clamp((t - 35.15) / 0.72)) * (1 - easeIO(clamp((t - 37.25) / 0.75)));
  const zeroGravK = easeIO(clamp((t - 37.30) / 1.85));
  const fallBloomK = easeIO(clamp((t - 39.45) / 1.30)) * (1 - easeIO(clamp((t - 44.20) / 1.50)));
  const harborRiseK = easeIO(clamp((t - 44.25) / 1.85));
  const landK = easeIO(clamp((t - 45.65) / 1.55));
  const polaroidK = easeIO(clamp((t - 50.10) / 1.45));

  // 1) ONE PERSISTENT STARRY NIGHT SKY UNDERNEATH EVERYTHING (never flashes or cuts!)
  drawRisoSky(ctx, W, H, t, P, { night: 0.97 });

  // 2) PRE-CHORUS WEIGHTLESS BREATH (24.80 -> 26.45s — pixel-exact continuation from Date Montage leap!)
  if (t < 26.45) {
    const preP = invLerp(24.80, 26.15, t);
    const fadeOut = 1 - easeIO(clamp((t - 26.05) / 0.35));
    ctx.save();
    ctx.globalAlpha = fadeOut;
    drawCitySkyline(ctx, W, H, H * 0.92 + preP * 75, t, P, { night: 0.98, seed: 512 });
    const floatY = lerp(H * 0.64, H * 0.56, easeIO(preP));
    drawRedThread(ctx, W * 0.5 - 95, floatY - 110, W * 0.5 + 95, floatY - 110, t * 1.4, P.primary, 0.88);
    drawGirl(ctx, W * 0.5 + 56, floatY, 1.15, { P, t, facing: -1, pose: 'floatFall', mood: 'love' });
    drawBoy(ctx, W * 0.5 - 56, floatY, 1.15, { P, t, facing: 1, pose: 'floatFall', mood: 'love', blazerK: 1 });

    // Glowing golden heartbeat orb swelling steadily from 22px (matching end of Act 2!) -> 340px!
    const spR = 22 + Math.pow(clamp(preP), 1.85) * 320;
    drawBloomGlow(ctx, W * 0.5, floatY - 108, spR, P.secondary, lerp(0.55, 1.0, clamp(preP)));
    ctx.restore();
  }

  // 3) GOLDEN SUNBEAMS WORLD (blooms at 26.0s -> glides upper-left -> sets gently into twilight by 31.9s!)
  const sunWorldAlpha = sparkBloom * (1 - sunsetRebuild);
  if (sunWorldAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = sunWorldAlpha;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, mixHex(P.nightTop, P.cream, panToSun));
    g.addColorStop(0.48, P.secondary);
    g.addColorStop(1, P.primary);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    const rayX = lerp(W * 0.50, W * 0.20, panToSun);
    const rayY = lerp(H * 0.50, H * 0.28, panToSun) + sunsetRebuild * 310;
    const rad = Math.hypot(W, H) * 1.15;
    const rayCols = [P.nightTop, P.primary, P.paper, P.secondary];

    ctx.save();
    ctx.translate(rayX, rayY);
    ctx.rotate(t * 0.16);
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = ((i + 1) / 16) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, rad, a0, a1); ctx.closePath();
      ctx.fillStyle = panToSun < 0.99
        ? mixHex(rayCols[i % 4], i % 2 === 0 ? '#f6d57a' : '#e69844', panToSun)
        : (i % 2 === 0 ? 'rgba(251, 243, 226, 0.26)' : 'rgba(232, 88, 66, 0.14)');
      ctx.fill();
    }
    ctx.fillStyle = makeHalftonePattern(ctx, P.ink, { spacing: 7, radius: 1.4, alpha: 0.16 * (1 - panToSun * 0.5) });
    ctx.fillRect(-rad, -rad, rad * 2, rad * 2);

    if (panToSun > 0.15) {
      const sPop = easeOut(clamp((panToSun - 0.15) / 0.85));
      const sr = 120 * sPop * (1 + beatPulse * 0.03);
      ctx.beginPath(); ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.save(); ctx.clip();
      ctx.fillStyle = P.primary; ctx.fillRect(-sr, -sr, sr * 2, sr * 2);
      ctx.fillStyle = P.secondary;
      for (let y = -sr; y < sr; y += 18) ctx.fillRect(-sr, y, sr * 2, 9);
      ctx.restore();
      ctx.strokeStyle = P.cream; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, sr, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // Smooth 3D "FEEL" (CTC 26.15s) gliding out gracefully
  if (t >= 26.08 && t < 28.10) {
    const feelOut = 1 - easeIO(clamp((t - 27.45) / 0.55));
    ctx.save();
    ctx.globalAlpha = feelOut;
    drawExtruded3DType(ctx, 'FEEL', lerp(W * 0.50, W * 0.34, panToSun), lerp(H * 0.48, H * 0.36, panToSun), lerp(210, 140, panToSun), {
      faceColor: P.cream, sideColor: P.accent, outlineColor: P.ink, halftoneColor: P.primary,
      depth: 20, prog: clamp((t - 26.12) / 0.38), slam: true, rot: -0.035,
    });
    ctx.restore();
  }

  // Sunlit Skin Close-Up Portrait gliding up & exiting cleanly BEFORE twilight couple rises!
  if (portraitIn > 0.01 && sunExit < 0.99) {
    const portY = lerp(H + 280, H * 0.56, portraitIn) + sunExit * 420;
    const portX = W * 0.72 + sunExit * 160;
    ctx.save();
    ctx.globalAlpha = 1 - sunExit;
    drawSunlitSkinPortrait(ctx, portX, portY, t, P, clamp((t - 28.0) / 2.4), clamp((t - 28.25) / 1.40));
    if (t >= 27.72) {
      drawExtruded3DType(ctx, 'SUN', W * 0.34, H * 0.55, 130, {
        faceColor: P.cream, sideColor: P.primary, outlineColor: P.ink, halftoneColor: P.secondary,
        depth: 15, prog: clamp((t - 27.75) / 0.42), slam: false, rot: -0.035,
      });
    }
    if (t >= 29.48) {
      drawRisoSerif(ctx, 'on my skin', W * 0.36, H * 0.71, 56, {
        color: P.ink, shadowColor: P.cream, halftoneColor: P.primary, prog: clamp((t - 29.50) / 0.38), t,
      });
    }
    ctx.restore();
  }

  // === FROM 30.55s ONWARD: ONE UNBROKEN CONTINUOUS TWILIGHT WORLD (ZERO SEAM AT 31.80s!) ===
  if (sunsetRebuild > 0.01) {
    // 4) FLOATING SKY-LANTERNS (smoothly lift right out of the fading golden sunbeams — NEVER pop!)
    const lanternAlpha = sunsetRebuild * clamp(1 - fallBloomK * 0.75) * (1 - harborRiseK * 0.65);
    if (lanternAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = lanternAlpha;
      drawSkyLanterns(ctx, W, H, 1, t, P, beatPulse);
      ctx.restore();
    }

    // 5) TWILIGHT CITY SKYLINE (rises smoothly out of sunset -> later tilts & drifts downward on zero-gravity lift!)
    if (zeroGravK < 0.99) {
      ctx.save();
      const baseTop = lerp(H + 140, H * 0.90, sunsetRebuild);
      const sinkY = zeroGravK * 290;
      const tilt = zeroGravK * 0.09;
      ctx.translate(W * 0.5, baseTop + sinkY);
      ctx.rotate(tilt);
      ctx.translate(-W * 0.5, -baseTop);
      drawCitySkyline(ctx, W, H, baseTop, t, P, { night: 0.98, seed: 519 });
      ctx.restore();
    }

    // 6) CREATIVE POP-UP MOVIE CLICHÉ STAGE (35.15 -> 37.95s — glow-first marquee heart, hanging moon/stars, doves!)
    if (clicheK > 0.01) {
      drawBloomGlow(ctx, W * 0.50, H * 0.56, 200 * clicheK, P.primary, clicheK * 0.38);
      ctx.save();
      ctx.globalAlpha = clicheK;
      ctx.translate(W * 0.50, H * 0.56);
      ctx.scale(0.65 + 0.35 * clicheK, 0.65 + 0.35 * clicheK);
      const hs = 152 * (1 + beatPulse * 0.025);
      const mh = new Path2D();
      mh.moveTo(0, hs); mh.bezierCurveTo(-hs * 1.42, hs * 0.12, -hs * 1.18, -hs * 1.05, 0, -hs * 0.34);
      mh.bezierCurveTo(hs * 1.18, -hs * 1.05, hs * 1.42, hs * 0.12, 0, hs); mh.closePath();
      ctx.strokeStyle = P.secondary; ctx.lineWidth = 5;
      ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 28;
      ctx.stroke(mh); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(232, 88, 66, 0.18)'; ctx.fill(mh);
      ctx.restore();

      // Cardboard crescent moon & paper stars lowering smoothly on golden stage strings
      const propDrop = lerp(-180, 0, clicheK);
      const props = [
        { x: W * 0.23, y: H * 0.24, kind: 'moon' },
        { x: W * 0.78, y: H * 0.22, kind: 'star' },
        { x: W * 0.33, y: H * 0.15, kind: 'star' },
        { x: W * 0.68, y: H * 0.18, kind: 'heart' },
      ];
      for (const pr of props) {
        const swayX = Math.sin(t * 2.0 + pr.x) * 8;
        ctx.strokeStyle = P.secondary; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(pr.x, -10); ctx.lineTo(pr.x + swayX, pr.y + propDrop); ctx.stroke();
        ctx.save();
        ctx.translate(pr.x + swayX, pr.y + propDrop);
        ctx.rotate(Math.sin(t * 1.8 + pr.x) * 0.10);
        if (pr.kind === 'moon') {
          const mp = new Path2D();
          mp.arc(0, 0, 42, 0.45, Math.PI * 1.65);
          mp.quadraticCurveTo(-8, 0, Math.cos(0.45) * 42, Math.sin(0.45) * 42);
          mp.closePath();
          drawPaperCutout(ctx, mp, P.secondary, { rimColor: P.cream, rimWidth: 2.4, inkColor: P.ink, inkWidth: 2 });
        } else if (pr.kind === 'heart') {
          const hp = new Path2D();
          hp.moveTo(0, 22); hp.bezierCurveTo(-28, 0, -24, -22, 0, -6); hp.bezierCurveTo(24, -22, 28, 0, 0, 22); hp.closePath();
          drawPaperCutout(ctx, hp, P.primary, { rimColor: P.cream, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
        } else {
          const sp = new Path2D();
          for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
            const rr = k % 2 === 0 ? 22 : 9;
            k === 0 ? sp.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) : sp.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
          }
          sp.closePath();
          drawPaperCutout(ctx, sp, P.cream, { rimColor: P.secondary, rimWidth: 2, inkColor: P.ink, inkWidth: 1.6 });
        }
        ctx.restore();
      }

      // Origami paper doves gliding gently across stage
      for (let d = 0; d < 2; d++) {
        const dx = lerp(d === 0 ? -80 : W + 80, d === 0 ? W * 0.34 : W * 0.66, clicheK);
        const dy = H * (d === 0 ? 0.42 : 0.38) + Math.sin(t * 3.8 + d) * 14;
        ctx.save();
        ctx.translate(dx, dy); ctx.scale(d === 0 ? 1 : -1, 1);
        const wing = Math.sin(t * 8.5 + d) * 14;
        const dove = new Path2D();
        dove.moveTo(-26, 4); dove.lineTo(24, -4); dove.lineTo(-4, -24 + wing); dove.lineTo(-10, 6); dove.lineTo(10, 14); dove.closePath();
        drawPaperCutout(ctx, dove, P.cream, { rimWidth: 0, inkColor: P.ink, inkWidth: 1.8 });
        ctx.restore();
      }
    }

    // 7) SLOW-MOTION STARLIGHT FALL & BLOOMING ROSE-PETAL CLOUDS (39.45 -> 45.65s — clouds smoothly part left/right!)
    if (fallBloomK > 0.01) {
      ctx.save();
      ctx.globalAlpha = fallBloomK;
      const sRand = rng(909);
      ctx.strokeStyle = 'rgba(251, 243, 226, 0.35)'; ctx.lineWidth = 2;
      for (let i = 0; i < 24; i++) {
        const sx = sRand() * W;
        const len = 45 + sRand() * 90;
        const sy = ((sRand() * (H + 200) - t * (160 + sRand() * 140)) % (H + 200) + (H + 200)) % (H + 200) - 100;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + len); ctx.stroke();
      }

      const partShift = harborRiseK * W * 0.58;
      ctx.save();
      ctx.translate(W * 0.5, H * 0.52);
      for (let layer = 2; layer >= 0; layer--) {
        const petals = 8;
        const rad = (118 + layer * 88) * (0.35 + fallBloomK * 0.80) * (1 + beatPulse * 0.025);
        const col = layer === 2 ? P.accent : (layer === 1 ? P.primary : P.secondary);
        ctx.save();
        ctx.rotate(t * (layer % 2 === 0 ? 0.18 : -0.14) + layer * 0.4);
        for (let i = 0; i < petals; i++) {
          const a = (i / petals) * Math.PI * 2;
          const side = Math.cos(a) >= 0 ? 1 : -1;
          ctx.save();
          ctx.translate(side * partShift * 0.45, 0);
          ctx.rotate(a);
          const pet = new Path2D();
          pet.moveTo(0, 0);
          pet.bezierCurveTo(-rad * 0.52, -rad * 0.55, -rad * 0.42, -rad * 1.15, 0, -rad);
          pet.bezierCurveTo(rad * 0.42, -rad * 1.15, rad * 0.52, -rad * 0.55, 0, 0);
          pet.closePath();
          drawPaperCutout(ctx, pet, col, {
            rimColor: P.cream, rimWidth: 2.2, inkColor: P.ink, inkWidth: 1.5, shadowBlur: 14, shadowX: 3, shadowY: 5,
            halftoneColor: P.ink, halftoneSpacing: 7, halftoneRadius: 1.2, halftoneAlpha: 0.20,
          });
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();
    }

    // 8) REBUILDING MOONLIT HARBOR PIER, CAFE STRING LIGHTS, FERRIS WHEEL & FIREWORKS (44.25 -> 53.70s)
    if (harborRiseK > 0.01) {
      const riseY = (1 - harborRiseK) * 280;
      ctx.save();
      ctx.translate(0, riseY);

      if (t >= 47.0) {
        ctx.save();
        ctx.globalAlpha = easeIO(clamp((t - 47.0) / 1.4));
        drawFireworks(ctx, W, H, t, P);
        ctx.restore();
      }

      // 2nd Chorus "Super Cliché" Shooting Star & Glow-First Heart Arc across the moonlit sky (44.55 -> 46.85s)
      if (t >= 44.55 && t < 46.85) {
        const starK = easeIO(clamp((t - 44.70) / 1.40));
        const fadeS = 1 - easeIO(clamp((t - 46.20) / 0.65));
        ctx.save(); ctx.globalAlpha = fadeS;
        const sx = lerp(W * 0.14, W * 0.84, starK);
        const sy = lerp(H * 0.24, H * 0.16, starK) - Math.sin(starK * Math.PI) * 55;
        const tg = ctx.createLinearGradient(sx - 180, sy + 20, sx, sy);
        tg.addColorStop(0, 'rgba(239, 180, 58, 0)');
        tg.addColorStop(1, 'rgba(251, 243, 226, 0.92)');
        ctx.strokeStyle = tg; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sx - 180, sy + 24); ctx.lineTo(sx, sy); ctx.stroke();
        drawBloomGlow(ctx, sx, sy, 28, P.secondary, 0.85);

        const hgr = glowReveal(t, 44.95, { glowDur: 0.45, revealDelay: 0.16, revealDur: 0.50 });
        drawBloomGlow(ctx, W * 0.50, H * 0.30, 95 * hgr.glow, P.primary, hgr.glow * 0.50);
        if (hgr.reveal > 0.01) {
          ctx.save();
          ctx.translate(W * 0.50, H * 0.30); ctx.scale(hgr.reveal, hgr.reveal);
          const hsz = 64;
          const hp = new Path2D();
          hp.moveTo(0, hsz); hp.bezierCurveTo(-hsz * 1.35, 0, -hsz * 1.15, -hsz, 0, -hsz * 0.3);
          hp.bezierCurveTo(hsz * 1.15, -hsz, hsz * 1.35, 0, 0, hsz); hp.closePath();
          ctx.strokeStyle = P.primary; ctx.lineWidth = 4; ctx.setLineDash([7, 7]); ctx.stroke(hp); ctx.setLineDash([]);
          ctx.restore();
        }
        ctx.restore();
      }

      drawFerrisWheel(ctx, W * 0.20, H * 0.55, 136, t, { ...P, secondary: P.cobalt });
      drawCitySkyline(ctx, W, H, H * 0.78, t, P, { night: 0.98, seed: 888 });

      ctx.fillStyle = '#142338';
      ctx.fillRect(0, H * 0.76, W, H * 0.24);
      ctx.fillStyle = 'rgba(239, 180, 58, 0.32)';
      for (let r = 0; r < 6; r++) {
        const rw = 160 - r * 20 + Math.sin(t * 3 + r) * 18;
        ctx.fillRect(W * 0.50 - rw / 2, H * 0.79 + r * 14, rw, 3.5);
      }
      const pier = tornRectPath(W * 0.34, H * 0.79, W * 0.72, 160, { seed: 912, jag: 1.8, step: 16 });
      drawPaperCutout(ctx, pier, '#22152e', { rimColor: P.secondary, rimWidth: 2.2, inkColor: P.ink, inkWidth: 2 });

      // Cafe string lights overhead on the harbor pier
      ctx.strokeStyle = 'rgba(251, 243, 226, 0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-20, 62); ctx.quadraticCurveTo(W * 0.50, 148, W + 20, 62); ctx.stroke();
      for (let b = 0; b < 13; b++) {
        const bk = (b + 0.5) / 13;
        const bx = lerp(-10, W + 10, bk);
        const by = 62 + Math.sin(bk * Math.PI) * 44;
        drawBloomGlow(ctx, bx, by, 18, P.secondary, 0.72);
      }
      ctx.restore();
    }

    // 9) GLOW-FIRST GOLDEN ZERO-GRAVITY WIND RIBBON TRACING SMOOTHLY ACROSS SKY (37.30 -> 39.85s)
    if (t >= 37.25 && t < 39.90) {
      const traceK = easeIO(clamp((t - 37.30) / 0.85));
      const ribOut = 1 - easeIO(clamp((t - 39.30) / 0.55));
      ctx.save();
      ctx.globalAlpha = ribOut;
      // Soft wide glowing ribbon halo FIRST, then crisp golden filament tracing smoothly left -> right!
      for (const [lw, al] of [[14, 0.28], [4.2, 0.92]]) {
        ctx.strokeStyle = P.secondary; ctx.lineWidth = lw; ctx.lineCap = 'round';
        ctx.globalAlpha = ribOut * al;
        ctx.beginPath();
        const steps = Math.max(2, Math.round(40 * traceK));
        for (let s = 0; s <= steps; s++) {
          const u = s / 40;
          const rx = lerp(W * 0.10, W * 0.90, u);
          const ry = H * 0.50 + Math.sin(u * Math.PI * 2.2 - t * 2.2) * 145;
          s === 0 ? ctx.moveTo(rx, ry) : ctx.lineTo(rx, ry);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = ribOut;
      const ribbonWords = [
        { txt: 'some', at: 38.28, x: W * 0.22, y: H * 0.30, col: P.cream },
        { txt: 'type', at: 38.48, x: W * 0.78, y: H * 0.30, col: P.secondary },
        { txt: 'of',   at: 38.76, x: W * 0.24, y: H * 0.68, col: P.primary },
        { txt: 'way',  at: 38.92, x: W * 0.76, y: H * 0.68, col: P.secondary },
      ];
      for (const rw of ribbonWords) {
        if (t < rw.at) continue;
        const gr = glowReveal(t, rw.at, { glowDur: 0.28, revealDelay: 0.08, revealDur: 0.28 });
        drawBloomGlow(ctx, rw.x, rw.y, 68 * gr.glow, P.secondary, gr.glow * 0.45 * ribOut);
        ctx.save();
        ctx.globalAlpha = ribOut * gr.reveal;
        ctx.translate(rw.x, rw.y + (1 - gr.reveal) * 14);
        ctx.scale(0.84 + 0.16 * gr.reveal, 0.84 + 0.16 * gr.reveal);
        drawRisoSerif(ctx, rw.txt, 0, 0, 62, { color: rw.col, shadowColor: P.ink, halftoneColor: P.cream, prog: gr.reveal, t });
        ctx.restore();
      }
      ctx.restore();
    }

    // 10) ONE CONTINUOUS FLUID COUPLE FROM 31.02s -> 53.70s (ZERO 31.80s SNAP! BOTH FACES 100% VISIBLE IN EMBRACE!)
    if (coupleRise > 0.01) {
      const sway = Math.sin(t * 1.9) * (10 * (1 - zeroGravK) + 5 * zeroGravK) * (1 - landK * 0.65);
      const baseCx = lerp(W * 0.50, W * 0.56, landK) + sway;
      const targetCy = lerp(lerp(H * 0.72, H * 0.58, zeroGravK), H * 0.80, landK) + Math.cos(t * 1.7) * 5 * (1 - landK);
      const cy = lerp(H + 240, targetCy, coupleRise);

      // Cheek-to-cheek spacing `sep = 46` (was 32!) + Boy slightly taller -> BOTH smiling faces 100% VISIBLE!
      const sep = lerp(lerp(46, 56, zeroGravK), 42, landK);
      const scCouple = lerp(lerp(1.32, 0.98, zeroGravK), 1.22, landK);
      const rotCouple = (zeroGravK * (1 - landK)) * Math.sin(t * 1.35) * 0.12;

      // Smooth continuous pose cross-blend: embrace -> floatFall -> embrace (NEVER teleports!)
      const floatBlend = zeroGravK * (1 - landK);

      // Warm golden romantic aura blooms SMOOTHLY from 0 -> 1 as they rise (NEVER pops on at 31.80s!)
      const auraAlpha = easeIO(clamp((t - 31.05) / 1.15)) * 0.52;
      drawBloomGlow(ctx, baseCx, cy - 115 * scCouple * 0.72, 225, P.secondary, auraAlpha);

      ctx.save();
      ctx.translate(baseCx, cy);
      ctx.rotate(rotCouple);
      if (floatBlend > 0.15) {
        drawRedThread(ctx, -sep, -95 * scCouple * 0.75, sep, -95 * scCouple * 0.75, t * 1.6, P.cream, floatBlend * 0.90);
      }
      // Boy stands slightly taller (`-8px`) left of center so BOTH faces are warmly cheek-to-cheek & unobstructed!
      drawBoy(ctx, -sep, -6 * (1 - floatBlend), scCouple, {
        P, t, facing: 1, pose: 'embrace', poseNext: 'floatFall', poseBlend: floatBlend, mood: 'love', blazerK: 1,
      });
      drawGirl(ctx, sep, 0, scCouple, {
        P, t, facing: -1, pose: 'embrace', poseNext: 'floatFall', poseBlend: floatBlend, mood: 'love',
      });

      // GLOW-FIRST PULSING ORIGAMI HEART: glows softly FIRST at 31.50s, then blooms smoothly out of the light (0 -> 1)!
      const heartExit = 1 - easeIO(clamp((t - 37.15) / 0.85));
      const hGlowA = heartGR.glow * heartExit;
      const hRev = heartGR.reveal * heartExit;
      if (hGlowA > 0.01) {
        drawBloomGlow(ctx, 0, -112, 84 * hGlowA, P.primary, hGlowA * 0.72);
      }
      if (hRev > 0.01) {
        const hs = (30 + beatPulse * 4) * hRev;
        ctx.save();
        ctx.globalAlpha = hRev;
        ctx.translate(0, -112);
        const hp = new Path2D();
        hp.moveTo(0, hs); hp.bezierCurveTo(-hs * 1.35, hs * 0.1, -hs * 1.15, -hs, 0, -hs * 0.32);
        hp.bezierCurveTo(hs * 1.15, -hs, hs * 1.35, hs * 0.1, 0, hs); hp.closePath();
        drawPaperCutout(ctx, hp, P.primary, {
          rimColor: P.cream, rimWidth: 2.2, inkColor: P.ink, inkWidth: 1.8,
          halftoneColor: P.secondary, halftoneSpacing: 6, halftoneRadius: 1.2, halftoneAlpha: 0.30,
        });
        ctx.restore();
      }
      ctx.restore();
    }

    // 11) GLOW-FIRST PAPER BUTTERFLIES RISING SOFTLY FROM SHIMMERING HARBOR WATER (45.75 -> 53.70s!)
    if (t >= 45.75) {
      const rand = rng(991);
      for (let i = 0; i < 20; i++) {
        const delay = i * 0.09;
        const gr = glowReveal(t, 45.75 + delay, { glowDur: 0.45, revealDelay: 0.18, revealDur: 0.55 });
        const startX = W * (0.18 + rand() * 0.66);
        const speedY = 44 + rand() * 62;
        if (gr.glow <= 0.01 && gr.reveal <= 0.01) continue;
        const elapsed = Math.max(0, t - (45.75 + delay));
        const bx = startX + Math.sin(t * (1.3 + rand()) + i) * 58;
        const by = H * 0.84 - (elapsed * speedY) % (H * 0.88);
        const flap = Math.abs(Math.sin(t * 10 + i * 1.3));
        const sz = (9 + rand() * 10) * gr.reveal;

        // Soft glowing firefly spark FIRST before butterfly wings unfold!
        drawBloomGlow(ctx, bx, by, 22 * gr.glow, P.secondary, gr.glow * 0.62);
        if (gr.reveal > 0.02) {
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(Math.sin(t * 1.8 + i) * 0.22);
          ctx.globalAlpha = gr.reveal * 0.88;
          ctx.fillStyle = i % 2 === 0 ? P.secondary : P.primary;
          ctx.beginPath(); ctx.ellipse(-sz * 0.55 * flap, 0, sz * 0.65 * flap, sz * 0.85, -0.3, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse( sz * 0.55 * flap, 0, sz * 0.65 * flap, sz * 0.85,  0.3, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
    }

    // 12) VELVET THEATER CURTAINS & CENTERED "SUPER CLICHÉ" STAMP (35.15 -> 37.95s)
    if (clicheK > 0.01) {
      const cw = lerp(0, 172, clicheK);
      for (const side of [-1, 1]) {
        ctx.save();
        const xEdge = side < 0 ? 0 : W;
        const cp = new Path2D();
        cp.moveTo(xEdge, -10);
        cp.lineTo(xEdge - side * cw * 1.15, -10);
        cp.quadraticCurveTo(xEdge - side * cw * 0.58, H * 0.50, xEdge - side * cw * 1.05, H + 10);
        cp.lineTo(xEdge, H + 10);
        cp.closePath();
        drawPaperCutout(ctx, cp, P.accent, {
          rimColor: P.secondary, rimWidth: 3.5, inkColor: P.ink, inkWidth: 2,
          halftoneColor: P.ink, halftoneSpacing: 7, halftoneRadius: 1.4, halftoneAlpha: 0.25,
        });
        ctx.restore();
      }
      if (t >= 36.20) {
        const stampFade = 1 - easeIO(clamp((t - 37.25) / 0.55));
        ctx.save(); ctx.globalAlpha = stampFade;
        drawRubberStamp(ctx, 'SUPER CLICHÉ', 'ROMANCE EDITION', W * 0.50, H * 0.19, clamp((t - 36.22) / 0.40), {
          color: P.primary, size: 42, rot: -0.05,
        });
        ctx.restore();
      }
    }

    // 13) EXACT CTC-SYNCED POETIC HERO TYPOGRAPHY (smooth fade-in & fade-out!)
    if (t >= 31.30 && t < 35.45) {
      const fade = easeIO(clamp((t - 31.30) / 0.42)) * (1 - easeIO(clamp((t - 34.95) / 0.48)));
      ctx.save(); ctx.globalAlpha = fade;
      drawRisoSerif(ctx, 'so this is love', W * 0.50, H * 0.15, 70, {
        color: P.secondary, shadowColor: P.ink, halftoneColor: P.cream, prog: clamp((t - 31.33) / 0.45), t,
      });
      if (t >= 33.68) {
        drawRisoSerif(ctx, 'i know it is', W * 0.50, H * 0.24, 44, {
          color: P.cream, shadowColor: P.ink, halftoneColor: P.primary, prog: clamp((t - 33.71) / 0.40), t,
        });
      }
      ctx.restore();
    } else if (t >= 40.55 && t < 44.55) {
      const fade = easeIO(clamp((t - 40.55) / 0.40)) * (1 - easeIO(clamp((t - 44.05) / 0.48)));
      ctx.save(); ctx.globalAlpha = fade;
      drawExtruded3DType(ctx, 'FALLING', W * 0.50, H * 0.16, 108, {
        faceColor: P.cream, sideColor: P.accent, outlineColor: P.ink, halftoneColor: P.secondary,
        depth: 14, prog: clamp((t - 40.60) / 0.42), slam: false, rot: -0.03,
      });
      if (t >= 43.05) {
        drawRisoSerif(ctx, 'in love', W * 0.50, H * 0.78, 86, {
          color: P.secondary, shadowColor: P.ink, halftoneColor: P.cream, prog: clamp((t - 43.10) / 0.42), t,
        });
      }
      ctx.restore();
    } else if (t >= 47.20 && t < 49.15) {
      const fade = easeIO(clamp((t - 47.20) / 0.40)) * (1 - easeIO(clamp((t - 48.65) / 0.48)));
      ctx.save(); ctx.globalAlpha = fade;
      drawRisoSerif(ctx, 'some type of way', W * 0.50, H * 0.24, 64, {
        color: P.secondary, shadowColor: P.ink, halftoneColor: P.cream, prog: clamp((t - 47.25) / 0.42), t,
      });
      ctx.restore();
    }

    // 14) GRAND FINALE LIVE KEEPSAKE POLAROID MATTE (50.10 -> 53.70s — frames LIVE fireworks & couple!)
    if (polaroidK > 0.01) {
      const padX = lerp(0, 125, polaroidK);
      const padTop = lerp(0, 44, polaroidK);
      const padBot = lerp(0, 128, polaroidK);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.rect(padX, padTop, W - padX * 2, H - padTop - padBot);
      ctx.fillStyle = P.paper;
      ctx.fill('evenodd');
      ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5;
      ctx.strokeRect(padX, padTop, W - padX * 2, H - padTop - padBot);

      if (t >= 50.60) {
        drawRisoSerif(ctx, 'this is what falling in love feels like', W * 0.50, H - padBot * 0.54, 38, {
          color: P.primary, shadowColor: P.ink, halftoneColor: P.secondary, prog: clamp((t - 50.60) / 0.65), t,
        });
      }
      ctx.restore();
    }
  }
}

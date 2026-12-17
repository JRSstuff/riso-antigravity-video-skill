// Silky, Rock-Steady 20ms CTC Word-by-Word Kinetic Torn-Tape Lyric Engine
// Zero horizontal box jitter: each phrase settles onto one stable torn cream paper tape strip,
// with upcoming words softly inked in warm muted taupe and EACH EXACT WORD illuminating in
// crisp Persimmon-Red with a gentle lift right on its 20ms Wav2Vec2 CTC vocal onset!
import { clamp, easeIO, easeOut, lerp } from './lib.js';
import { drawPaperCutout, tornRectPath } from './riso-textures.js';

export const PHRASE_GROUPS = [
  { id: 'mind',    from: 0,   to: 6,   pos: [0.50, 0.905] }, // "I got a lot on my mind,"
  { id: 'plate',   from: 7,   to: 12,  pos: [0.50, 0.905] }, // "got some more on my plate."
  { id: 'day',     from: 13,  to: 24,  pos: [0.50, 0.905] }, // "My baby got me looking forward to the end of the day."
  { id: 'wys1',    from: 25,  to: 30,  pos: [0.50, 0.905] }, // "What you say? You and me?"
  { id: 'past',    from: 31,  to: 40,  pos: [0.50, 0.905] }, // "Just forget about the past, throw it in the trash."
  { id: 'wys2',    from: 41,  to: 46,  pos: [0.50, 0.905] }, // "What you say? You and me?"
  { id: 'never',   from: 47,  to: 57,  pos: [0.50, 0.905] }, // "Live the life we never had like we're never going back."
  { id: 'sun',     from: 58,  to: 63,  pos: [0.50, 0.905] }, // "Feel like sun on my skin."
  { id: 'love',    from: 64,  to: 71,  pos: [0.50, 0.905] }, // "So this is love, I know it is."
  { id: 'cliche1', from: 72,  to: 77,  pos: [0.50, 0.905] }, // "I know I sound super cliché,"
  { id: 'way1',    from: 78,  to: 86,  pos: [0.50, 0.905] }, // "but you make me feel some type of way."
  { id: 'fall1',   from: 87,  to: 92,  pos: [0.50, 0.905] }, // "This is falling, falling in love."
  { id: 'cliche2', from: 93,  to: 98,  pos: [0.50, 0.905] }, // "I know I sound super cliché,"
  { id: 'way2',    from: 99,  to: 107, pos: [0.50, 0.905] }, // "but you make me feel some type of way."
  { id: 'fall2',   from: 108, to: 113, pos: [0.50, 0.915] }, // "This is falling, falling in love."
];

export function makeWordSync(wordsData) {
  const words = wordsData?.words || [];

  function activePhrase(t) {
    for (let i = 0; i < PHRASE_GROUPS.length; i++) {
      const g = PHRASE_GROUPS[i];
      const wStart = words[g.from];
      const wEnd = words[Math.min(g.to, words.length - 1)];
      if (!wStart || !wEnd) continue;
      const nextStart = i < PHRASE_GROUPS.length - 1 && words[PHRASE_GROUPS[i + 1].from]
        ? words[PHRASE_GROUPS[i + 1].from].s
        : wEnd.e + 0.9;
      const showStart = wStart.s - 0.16;
      const showEnd = Math.min(wEnd.e + 0.45, nextStart - 0.08);
      if (t >= showStart && t <= showEnd) {
        return { group: g, list: words.slice(g.from, g.to + 1), start: showStart, end: showEnd };
      }
    }
    return null;
  }

  function drawSyncedTape(ctx, W, H, t, P) {
    const active = activePhrase(t);
    if (!active) return;

    const fadeIn = easeOut(clamp((t - active.start) / 0.22));
    const fadeOut = easeOut(clamp((active.end - t) / 0.20));
    const alpha = fadeIn * fadeOut;
    if (alpha <= 0.01) return;

    const list = active.list;
    const fontSize = 22;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `900 ${fontSize}px 'RisoBlock', 'Arial Narrow', sans-serif`;

    // Measure the FULL phrase ONCE so the torn paper strip NEVER jumps or jitters width!
    const spaceW = ctx.measureText(' ').width * 1.15;
    const widths = list.map((w) => ctx.measureText(w.w.toUpperCase()).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, list.length - 1) * spaceW;
    const padX = 24, padY = 9;
    const boxW = Math.min(W * 0.88, totalW + padX * 2);
    const scaleFit = totalW + padX * 2 > boxW ? (boxW - padX * 2) / totalW : 1;
    const boxH = fontSize + padY * 2;
    const cx = W * active.group.pos[0];
    const cy = H * active.group.pos[1] + (1 - fadeIn) * 10;

    ctx.translate(cx, cy);
    ctx.rotate(-0.006);

    const tape = tornRectPath(-boxW / 2, -boxH / 2, boxW, boxH, {
      seed: 400 + active.group.from * 17, jag: 2.2, step: 9, sides: 'left,right',
    });
    drawPaperCutout(ctx, tape, P.tape, {
      rimWidth: 0, shadow: 'rgba(14, 8, 22, 0.38)', shadowBlur: 12, shadowX: 3, shadowY: 5,
    });

    ctx.save();
    ctx.clip(tape);
    ctx.scale(scaleFit, 1);
    let xCur = -totalW / 2;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    for (let i = 0; i < list.length; i++) {
      const w = list[i];
      const ww = widths[i];
      const uw = w.w.toUpperCase();

      // Smooth arrival & active highlight locked strictly to CTC [w.s, w.e]
      const lit = easeIO(clamp((t - (w.s - 0.04)) / 0.10));
      const isCurrent = t >= w.s - 0.04 && t <= w.e + 0.14;
      const past = t > w.e + 0.14;
      const liftY = isCurrent ? -2.2 * Math.sin(clamp((t - w.s + 0.04) / Math.max(0.18, w.e - w.s + 0.12)) * Math.PI) : 0;

      ctx.save();
      ctx.translate(xCur + ww / 2, 1.5 + liftY);
      const sc = isCurrent ? 1.0 + 0.055 * lit : 1.0;
      ctx.scale(sc, sc);
      if (isCurrent) {
        ctx.fillStyle = P.primary;
        ctx.globalAlpha = alpha;
      } else if (past) {
        ctx.fillStyle = P.ink;
        ctx.globalAlpha = alpha * 0.92;
      } else {
        ctx.fillStyle = P.ink;
        ctx.globalAlpha = alpha * lerp(0.28, 0.92, lit);
      }
      ctx.fillText(uw, 0, 0);
      ctx.restore();
      xCur += ww + spaceW;
    }

    ctx.restore();
    ctx.restore();
  }

  return { words, activePhrase, drawSyncedTape };
}

// Core easing, stop-motion posterize-time boil, seeded PRNG, and color math for Riso Collage.
export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => clamp((v - a) / Math.max(1e-6, b - a));
export const ease = (t) => { const c = clamp(t); return c * c * (3 - 2 * c); };
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = (t) => Math.pow(clamp(t), 3);
export const easeIO = (t) => {
  const c = clamp(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
// Snappy After Effects Whip-Pan / Easy-Ease-In-Out quintic curve
export const whipEase = (t) => {
  const c = clamp(t);
  return c < 0.5 ? 16 * c * c * c * c * c : 1 - Math.pow(-2 * c + 2, 5) / 2;
};
// Tactile stamp slam & cutout pop overshoot spring
export const spring = (t, overshoot = 1.65) => {
  const c = clamp(t);
  if (c === 0 || c === 1) return c;
  return 1 - Math.exp(-6.5 * c) * Math.cos(c * Math.PI * overshoot * 2.1);
};
// Stop-motion "animate on 2s / 3s" frame quantizer (key to tactile paper-cut boil!)
export const boilStep = (t, fps = 10) => Math.floor(t * fps);
export const boilTime = (t, fps = 10) => Math.floor(t * fps) / fps;

export function rng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let r = Math.imul(s ^ (s >>> 15), 1 | s);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixHex(a, b, t) {
  const ca = hexToRgb(a), cb = hexToRgb(b);
  const k = clamp(t);
  const r = Math.round(lerp(ca[0], cb[0], k));
  const g = Math.round(lerp(ca[1], cb[1], k));
  const bl = Math.round(lerp(ca[2], cb[2], k));
  return `rgb(${r},${g},${bl})`;
}

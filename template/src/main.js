// Bootloader for JVKE — "this is what falling in love feels like" (16:9 Continuous Riso Collage)
import { makeBeatSampler } from './core/beats.js';
import { buildFilm } from './shots.js';

const params = new URLSearchParams(location.search);
const isVertical = params.get('aspect') === '9x16';
const W = isVertical ? 1080 : 1280;
const H = isVertical ? 1920 : 720;

const cv = document.getElementById('cv');
cv.width = W;
cv.height = H;
const ctx = cv.getContext('2d');
const bar = document.getElementById('bar');
const isCapture = params.has('capture');
if (isCapture) bar.classList.add('hide');

window.OP = { ready: false, bootError: null };

async function boot() {
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const [beatsData, wordsData] = await Promise.all([
      fetch('./data/beats.json').then((r) => r.json()).catch(() => null),
      fetch('./data/words.json').then((r) => r.json()).catch(() => ({ words: [] })),
    ]);
    const beatSampler = beatsData ? makeBeatSampler(beatsData) : { sample: () => ({ pulse: 0, bass: 0, mid: 0 }) };
    const film = buildFilm(W, H, beatSampler, wordsData);

    const drawFrame = (t) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, H);
      film.draw(ctx, t);
    };

    window.OP = {
      ready: true,
      bootError: null,
      dims: () => ({ w: W, h: H }),
      duration: () => film.duration,
      shots: () => film.shots,
      draw: drawFrame,
      frame: (t, q = 0.94) => {
        drawFrame(t);
        return cv.toDataURL('image/jpeg', q);
      },
    };

    if (!isCapture) {
      const scrub = document.getElementById('scrub');
      const timeEl = document.getElementById('time');
      const playBtn = document.getElementById('play');
      scrub.max = String(film.duration);
      let playing = false, curT = 0, lastMs = performance.now();

      const renderAt = (t) => {
        curT = Math.max(0, Math.min(film.duration, t));
        drawFrame(curT);
        scrub.value = String(curT);
        timeEl.textContent = `${curT.toFixed(2)}s`;
      };
      renderAt(1.3);

      playBtn.onclick = () => {
        playing = !playing;
        playBtn.textContent = playing ? 'Pause' : 'Play';
        lastMs = performance.now();
      };
      scrub.oninput = () => { playing = false; playBtn.textContent = 'Play'; renderAt(Number(scrub.value)); };
      const tick = (now) => {
        if (playing) {
          const dt = (now - lastMs) / 1000;
          lastMs = now;
          renderAt((curT + dt) % film.duration);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  } catch (err) {
    console.error(err);
    window.OP.bootError = err?.stack || String(err);
  }
}

boot();

// SCR-04: Opening Cinematic 60fps — Tersinkronisasi Penuh dengan Narator Perempuan Muda Indonesia Studio (Tak Pernah Memotong Suara!)
import { CinematicFilmEngine, FILM_ACTS } from '../engine/cinematicEngine.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

export function renderOpeningIntroScreen(container) {
  let paused = false;

  container.innerHTML = `
    <div class="screen-film-cinema">
      <canvas id="cinema-canvas" class="cinema-canvas"></canvas>

      <div class="cinema-controls-top">
        <button class="cinema-btn" id="btn-cinema-pause">⏸ Jeda</button>
        <button class="cinema-btn" id="btn-cinema-skip">Lewati ⏭</button>
      </div>

      <div class="cinema-title-overlay" id="cinema-title-overlay">
        <h1 class="cinema-title" id="cinema-title"></h1>
        <div class="cinema-subtitle-tag" id="cinema-subtag" style="display:none;"></div>
        <div class="cinema-cta-wrap" id="cinema-cta" style="display:none;">
          <button class="btn-sanctuary-confirm" id="btn-begin-journey">✦ Mulai Petualanganmu ▸</button>
        </div>
      </div>

      <div class="cinema-bottom">
        <p class="cinema-caption" id="cinema-caption"></p>
        <div class="cinema-hairline">
          <div class="cinema-hairline-fill" id="cinema-progress" style="width:0%"></div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#cinema-canvas');
  const titleEl = container.querySelector('#cinema-title');
  const subtagEl = container.querySelector('#cinema-subtag');
  const captionEl = container.querySelector('#cinema-caption');
  const ctaEl = container.querySelector('#cinema-cta');
  const progEl = container.querySelector('#cinema-progress');
  const pauseBtn = container.querySelector('#btn-cinema-pause');

  sound.preloadVoiceOvers(FILM_ACTS.map((a) => a.voSrc).filter(Boolean));
  sound.startAmbient('cinema');

  const engine = new CinematicFilmEngine(canvas, store.state?.player?.appearance, {
    onActChange: (act) => {
      titleEl.textContent = act.title || '';
      titleEl.className = `cinema-title ${act.id === 'reveal' ? 'is-grand-reveal' : ''} ${act.title ? 'cinema-fade-in' : ''}`;
      subtagEl.textContent = act.subtitle || '';
      subtagEl.style.display = act.subtitle ? 'inline-block' : 'none';
      captionEl.textContent = act.caption || '';
      captionEl.classList.toggle('is-visible', Boolean(act.caption));

      // Efek suara tersinkronisasi per babak
      if (act.id === 'imbalance') {
        sound.playStormSwell();
      } else if (act.id === 'convergence') {
        sound.playConvergenceRise();
      } else if (act.id === 'reveal') {
        sound.fanfare();
        ctaEl.style.display = 'flex';
      } else if (act.crystal === 'pip-flight') {
        sound.playKingdomWhoosh();
      }

      // Narator selesai berbicara -> baru izinkan engine berpindah ke babak berikutnya!
      const voEnabled = store.state?.settings?.voiceOverEnabled ?? true;
      if (act.caption) {
        sound.narrate(act.caption, {
          enabled: voEnabled,
          audioSrc: act.voSrc || null,
          rate: act.rate ?? 0.96,
          pitch: act.pitch ?? 1.04,
          onDone: () => engine.notifySpeechFinished(act.id),
        });
      } else {
        engine.notifySpeechFinished(act.id);
      }
    },
    onProgress: (ratio) => {
      if (progEl) progEl.style.width = `${Math.min(100, ratio * 100).toFixed(2)}%`;
    },
    onFinish: () => {
      ctaEl.style.display = 'flex';
    },
  });

  engine.start();

  function finishIntro() {
    engine.destroy();
    sound.stopSpeech();
    sound.stopAmbient();
    store.markIntroSeen();
    sound.sparkle();
    store.navigate('hub');
  }

  pauseBtn?.addEventListener('click', () => {
    sound.click();
    paused = !paused;
    engine.setPaused(paused);
    pauseBtn.textContent = paused ? '▶ Lanjut' : '⏸ Jeda';
    if (paused) {
      sound.pauseSpeech();
      sound.stopAmbient();
    } else {
      sound.resumeSpeech();
      sound.startAmbient('cinema');
    }
  });

  container.querySelector('#btn-cinema-skip')?.addEventListener('click', () => {
    sound.click();
    finishIntro();
  });

  container.querySelector('#btn-begin-journey')?.addEventListener('click', () => {
    finishIntro();
  });

  return () => {
    engine.destroy();
    sound.stopSpeech();
    sound.stopAmbient();
  };
}

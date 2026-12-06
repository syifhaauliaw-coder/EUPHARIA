// SCR-04: Opening Cinematic Film Animasi 60fps (Canvas + Parallax + 3D Pharmacrystal + Musik Orkestral)
import { CinematicFilmEngine } from '../engine/cinematicEngine.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

export function renderOpeningIntroScreen(container) {
  let paused = false;

  container.innerHTML = `
    <div class="screen-film-cinema">
      <canvas id="cinema-canvas" class="cinema-canvas"></canvas>

      <!-- Subtle corner controls (NO Scene 1 / Scene 2 labels!) -->
      <div class="cinema-controls-top">
        <button class="cinema-btn" id="btn-cinema-pause">⏸ Jeda</button>
        <button class="cinema-btn" id="btn-cinema-skip">Lewati ⏭</button>
      </div>

      <!-- Floating Film Title & Final CTA Overlay -->
      <div class="cinema-title-overlay" id="cinema-title-overlay">
        <h1 class="cinema-title" id="cinema-title"></h1>
        <div class="cinema-subtitle-tag" id="cinema-subtag"></div>
        <div class="cinema-cta-wrap" id="cinema-cta" style="display:none;">
          <button class="btn-sanctuary-confirm" id="btn-begin-journey">✦ Mulai Petualanganmu ▸</button>
        </div>
      </div>

      <!-- Subtle Cinema Subtitle & Thin Hairline -->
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

  sound.startAmbient('cinema');

  const engine = new CinematicFilmEngine(canvas, store.state?.player?.appearance, {
    onActChange: (act) => {
      titleEl.textContent = act.title || '';
      titleEl.className = `cinema-title ${act.id === 'reveal' ? 'is-grand-reveal' : ''} ${act.title ? 'cinema-fade-in' : ''}`;
      subtagEl.textContent = act.subtitle || '';
      subtagEl.style.display = act.subtitle ? 'block' : 'none';
      captionEl.textContent = act.caption || '';
      captionEl.style.opacity = act.caption ? '1' : '0';

      // Synchronized cinematic SFX per act!
      if (act.id === 'imbalance') {
        sound.error();
      } else if (act.id === 'convergence') {
        sound.sparkle();
      } else if (act.id === 'reveal') {
        sound.fanfare();
        ctaEl.style.display = 'flex';
      } else if (act.crystal === 'pip-flight') {
        sound.door();
      }

      if (act.caption) {
        const voEnabled = store.state?.settings?.voiceOverEnabled ?? true;
        sound.speak(act.caption, voEnabled);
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
      sound.stopSpeech();
      sound.stopAmbient();
    } else {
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

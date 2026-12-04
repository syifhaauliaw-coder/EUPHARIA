// SCR-04: 60-Second Interactive Opening Intro (PRD Section 6)
import { INTRO_SCENES, INTRO_TOTAL_SECONDS } from '../data/introScript.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

export function renderOpeningIntroScreen(container, params = {}) {
  let elapsed = 0;
  let lastSceneId = null;
  let paused = false;
  let finished = false;
  let intervalId = null;

  container.innerHTML = `
    <div class="screen-intro" id="intro-stage">
      <div class="intro-visual-layer" id="intro-visual"></div>
      <div class="intro-particles" aria-hidden="true">
        <span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span><span>✧</span>
      </div>

      <div class="intro-top-controls">
        <span class="intro-badge" id="intro-badge">Scene 1 · 00:00 – 00:08</span>
        <div class="intro-btn-group">
          <button class="btn-intro-ghost" id="btn-intro-pause">⏸ Pause</button>
          <button class="btn-intro-ghost" id="btn-intro-skip">Skip Intro ⏭</button>
        </div>
      </div>

      <div class="intro-center" id="intro-center">
        <div class="pharmacrystal-orb" id="crystal-orb">
          <div class="crystal-facet"></div>
          <div class="crystal-ring"></div>
        </div>
        <div class="intro-kingdom-icon" id="intro-k-icon"></div>
        <h1 class="intro-title" id="intro-title">Welcome to Eupharia.</h1>
        <div class="intro-domain" id="intro-domain"></div>
        <p class="intro-subtitle" id="intro-subtitle"></p>
        <div class="intro-cta-wrap" id="intro-cta-wrap" style="display:none;">
          <button class="btn-gold btn-xl" id="btn-begin-journey">✦ Begin Your Journey ▸</button>
        </div>
      </div>

      <div class="intro-timeline">
        <span id="intro-time">00:00</span>
        <div class="intro-bar-track">
          <div class="intro-bar-fill" id="intro-bar-fill" style="width:0%"></div>
        </div>
        <span>01:00</span>
      </div>
    </div>
  `;

  const visualEl = container.querySelector('#intro-visual');
  const badgeEl = container.querySelector('#intro-badge');
  const titleEl = container.querySelector('#intro-title');
  const domainEl = container.querySelector('#intro-domain');
  const subEl = container.querySelector('#intro-subtitle');
  const iconEl = container.querySelector('#intro-k-icon');
  const orbEl = container.querySelector('#crystal-orb');
  const ctaWrap = container.querySelector('#intro-cta-wrap');
  const timeEl = container.querySelector('#intro-time');
  const fillEl = container.querySelector('#intro-bar-fill');
  const pauseBtn = container.querySelector('#btn-intro-pause');

  function formatSec(sec) {
    const s = Math.min(INTRO_TOTAL_SECONDS, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function applyScene(scene) {
    if (!scene || scene.id === lastSceneId) return;
    lastSceneId = scene.id;

    badgeEl.textContent = scene.badge;
    titleEl.textContent = scene.title;
    domainEl.textContent = scene.domain || '';
    domainEl.style.display = scene.domain ? 'block' : 'none';
    subEl.textContent = scene.subtitle || '';
    iconEl.textContent = scene.icon || '';
    iconEl.style.display = scene.icon ? 'block' : 'none';

    visualEl.className = `intro-visual-layer mode-${scene.visualMode}`;
    orbEl.className = `pharmacrystal-orb orb-${scene.visualMode}`;
    orbEl.style.setProperty('--orb-accent', scene.accent);

    // Trigger subtle entrance animation
    titleEl.classList.remove('fade-in-up');
    void titleEl.offsetWidth;
    titleEl.classList.add('fade-in-up');

    if (scene.subtitle) {
      const voEnabled = store.state?.settings?.voiceOverEnabled ?? true;
      sound.speak(scene.subtitle, voEnabled);
    }
    if (scene.id === 'scene-5') {
      sound.fanfare();
      ctaWrap.style.display = 'flex';
    }
  }

  function finishAndProceed() {
    clearInterval(intervalId);
    sound.stopSpeech();
    store.markIntroSeen();
    sound.sparkle();
    store.navigate('hub');
  }

  function tick() {
    if (paused || finished) return;
    elapsed += 0.25;
    if (elapsed >= INTRO_TOTAL_SECONDS) {
      elapsed = INTRO_TOTAL_SECONDS;
      finished = true;
      ctaWrap.style.display = 'flex';
      clearInterval(intervalId);
    }
    timeEl.textContent = formatSec(elapsed);
    fillEl.style.width = `${(elapsed / INTRO_TOTAL_SECONDS) * 100}%`;

    const scene =
      INTRO_SCENES.find((s) => elapsed >= s.start && elapsed < s.end) ||
      INTRO_SCENES[INTRO_SCENES.length - 1];
    applyScene(scene);
  }

  applyScene(INTRO_SCENES[0]);
  intervalId = setInterval(tick, 250);

  pauseBtn?.addEventListener('click', () => {
    sound.click();
    paused = !paused;
    pauseBtn.textContent = paused ? '▶ Resume' : '⏸ Pause';
    if (paused) sound.stopSpeech();
  });

  container.querySelector('#btn-intro-skip')?.addEventListener('click', () => {
    sound.click();
    finishAndProceed();
  });

  container.querySelector('#btn-begin-journey')?.addEventListener('click', () => {
    finishAndProceed();
  });

  return () => {
    clearInterval(intervalId);
    sound.stopSpeech();
  };
}

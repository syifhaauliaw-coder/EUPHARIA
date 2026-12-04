// SCR-01: Landing Page (PRD Sections 3.2 & 4.2)
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { openModal } from '../components/OverlayModals.js';

export function renderLandingScreen(container) {
  const hasSave = store.hasSavedGame();

  container.innerHTML = `
    <div class="screen-landing">
      <div class="landing-bg-layer" style="background-image:url('./assets/images/landing_bg.jpg')"></div>
      <div class="landing-overlay-grad"></div>
      <div class="stars-layer" aria-hidden="true">
        <span class="star s1">✦</span><span class="star s2">✧</span><span class="star s3">✦</span>
        <span class="star s4">✧</span><span class="star s5">✦</span><span class="star s6">✧</span>
      </div>

      <div class="landing-content">
        <div class="landing-left">
          <div class="landing-companion-card">
            <img src="./assets/images/pip_portrait.jpg" alt="Pip Knowledge Companion" class="landing-pip-img" />
            <div class="landing-pip-bubble">
              "Selamat datang di Eupharia! Lima kerajaan ilmu farmasi menantimu ✨"
            </div>
          </div>
        </div>

        <div class="landing-right">
          <div class="logo-emblem">
            <span class="logo-subtag">✦ WHERE PHARMACY MEETS PLAY ✦</span>
            <h1 class="logo-title">EUPHARIA</h1>
            <p class="logo-tagline">Unveiling the Adventure Behind Pharmacy</p>
          </div>

          <div class="landing-actions">
            ${
              hasSave
                ? `<button class="btn-continue-hero" id="btn-continue">
                    <span>✦ Continue Adventure</span>
                    <small>${store.state.player.name} · Lv.${store.state.player.level}</small>
                  </button>`
                : ''
            }
            <button class="btn-start-hero" id="btn-start">
              Start Adventure ▸
            </button>

            <div class="landing-secondary-row">
              <button class="btn-landing-soft" id="btn-how">❓ How to Play</button>
              <button class="btn-landing-soft" id="btn-login">🔑 Login</button>
            </div>
            <div class="landing-secondary-row">
              <button class="btn-landing-soft" id="btn-codex">📖 Codex</button>
              <button class="btn-landing-soft" id="btn-settings">⚙️ Settings</button>
            </div>
          </div>

          <div class="landing-mvp-pill">
            MVP Build · World 1 Apothecaria & World 2 Alchemora
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#btn-start')?.addEventListener('click', () => {
    sound.sparkle();
    store.navigate('access', { mode: 'choose' });
  });

  container.querySelector('#btn-continue')?.addEventListener('click', () => {
    sound.sparkle();
    if (!store.state.progress.introSeen) {
      store.navigate('intro');
    } else {
      store.navigate('hub');
    }
  });

  container.querySelector('#btn-login')?.addEventListener('click', () => {
    sound.click();
    store.navigate('access', { mode: 'login' });
  });

  container.querySelector('#btn-how')?.addEventListener('click', () => {
    sound.click();
    openModal('help');
  });

  container.querySelector('#btn-codex')?.addEventListener('click', () => {
    sound.click();
    openModal('codex');
  });

  container.querySelector('#btn-settings')?.addEventListener('click', () => {
    sound.click();
    openModal('settings');
  });
}

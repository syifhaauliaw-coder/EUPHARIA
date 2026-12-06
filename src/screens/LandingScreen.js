// SCR-01: Halaman Pembuka — Logo EUPHARIA Tepat di Tengah, Bahasa Indonesia, Tagline Inggris (Bagian A)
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

      <div class="landing-center-stage">
        <div class="logo-emblem-center">
          <span class="logo-subtag">✦ WHERE PHARMACY MEETS PLAY ✦</span>
          <h1 class="logo-title">EUPHARIA</h1>
          <p class="logo-tagline">Unveiling the Adventure Behind Pharmacy</p>
        </div>

        <div class="landing-center-actions">
          ${
            hasSave
              ? `<button class="btn-continue-hero" id="btn-continue">
                  <span>✦ Lanjutkan Petualangan</span>
                  <small>${store.state.player.name} · Lv.${store.state.player.level}</small>
                </button>`
              : ''
          }
          <button class="btn-start-hero" id="btn-start">
            Mulai Petualangan ▸
          </button>

          <div class="landing-pill-row">
            <button class="btn-landing-soft" id="btn-how">❓ Cara Bermain</button>
            <button class="btn-landing-soft" id="btn-login">🔑 Masuk</button>
            <button class="btn-landing-soft" id="btn-codex">📖 Kodeks</button>
            <button class="btn-landing-soft" id="btn-settings">⚙️ Pengaturan</button>
          </div>
        </div>

        <div class="landing-pip-center">
          <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
          <div class="landing-pip-text">
            <strong>Pip · Sahabat Pengetahuan</strong>
            <span>"Halo, Apprentice! Lima kerajaan farmasi menanti langkah pertamamu — ayo pecahkan misteri, racik ilmu, dan nyalakan kembali cahaya The Pharmacrystal bersama! ✨"</span>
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

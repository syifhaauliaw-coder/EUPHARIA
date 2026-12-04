// SCR-02: Gerbang Akses — Tamu | Buat Akun | Masuk (Bahasa Indonesia + Latar Fantasi)
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

export function renderAccessScreen(container, params = {}) {
  let activeTab = params.mode === 'login' ? 'login' : params.mode === 'register' ? 'register' : 'guest';

  function render() {
    container.innerHTML = `
      <div class="screen-access">
        <div class="env-full-bg" style="background-image:url('./assets/images/hub_academy.jpg')"></div>
        <div class="env-full-scrim"></div>

        <div class="access-card">
          <button class="back-link" id="access-back">← Kembali</button>

          <div class="access-header">
            <span class="access-badge">✦ GERBANG EUPHARIA ✦</span>
            <h2>Pilih Akses Petualangan</h2>
          </div>

          <div class="access-tabs">
            <button class="access-tab ${activeTab === 'guest' ? 'active' : ''}" data-tab="guest">🌟 Main sebagai Tamu</button>
            <button class="access-tab ${activeTab === 'register' ? 'active' : ''}" data-tab="register">✨ Buat Akun</button>
            <button class="access-tab ${activeTab === 'login' ? 'active' : ''}" data-tab="login">🔑 Masuk</button>
          </div>

          <div class="access-panel">
            ${
              activeTab === 'guest'
                ? `
                  <div class="guest-panel">
                    <div class="guest-perk-list">
                      <div>✦ Langsung bermain tanpa pendaftaran</div>
                      <div>✦ Progres bisa ditautkan ke Akun kapan saja</div>
                    </div>
                    <div class="guest-warning-banner">
                      ⚠ Progres mode Tamu disimpan sementara di peramban ini.
                    </div>
                    <div class="guest-btn-row">
                      <button class="btn-primary btn-lg" id="btn-play-guest">Masuk sebagai Tamu ▸</button>
                      ${
                        localStorage.getItem('eupharia_guest_save_v1')
                          ? `<button class="btn-secondary" id="btn-new-guest">Buat Karakter Baru</button>`
                          : ''
                      }
                    </div>
                  </div>
                `
                : activeTab === 'register'
                ? `
                  <form id="register-form" class="auth-form">
                    <label>Email
                      <input type="email" id="reg-email" required placeholder="nama@farmasi.edu" />
                    </label>
                    <label>Kata Sandi (min. 4 karakter)
                      <input type="password" id="reg-pass" required minlength="4" placeholder="Buat kata sandi" />
                    </label>
                    <div id="auth-error" class="form-error"></div>
                    <button type="submit" class="btn-primary btn-lg">Buat Akun & Mulai ▸</button>
                  </form>
                `
                : `
                  <form id="login-form" class="auth-form">
                    <label>Email
                      <input type="email" id="login-email" required placeholder="nama@farmasi.edu" />
                    </label>
                    <label>Kata Sandi
                      <input type="password" id="login-pass" required placeholder="Kata sandi akunmu" />
                    </label>
                    <div id="auth-error" class="form-error"></div>
                    <button type="submit" class="btn-primary btn-lg">Masuk & Lanjutkan ▸</button>
                  </form>
                `
            }
          </div>
        </div>
      </div>
    `;

    container.querySelector('#access-back')?.addEventListener('click', () => {
      sound.click();
      store.navigate('landing');
    });

    container.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        activeTab = btn.getAttribute('data-tab');
        render();
      });
    });

    container.querySelector('#btn-play-guest')?.addEventListener('click', () => {
      sound.sparkle();
      store.startAsGuest(false);
    });

    container.querySelector('#btn-new-guest')?.addEventListener('click', () => {
      sound.sparkle();
      store.startAsGuest(true);
    });

    container.querySelector('#register-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = container.querySelector('#reg-email').value;
      const pass = container.querySelector('#reg-pass').value;
      const res = store.createAccount(email, pass);
      if (!res.ok) {
        sound.error();
        container.querySelector('#auth-error').textContent = res.error;
      } else {
        sound.success();
      }
    });

    container.querySelector('#login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = container.querySelector('#login-email').value;
      const pass = container.querySelector('#login-pass').value;
      const res = store.loginAccount(email, pass);
      if (!res.ok) {
        sound.error();
        container.querySelector('#auth-error').textContent = res.error;
      } else {
        sound.success();
      }
    });
  }

  render();
}

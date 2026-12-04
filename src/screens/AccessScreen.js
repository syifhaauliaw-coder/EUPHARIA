// SCR-02: Pilihan Akses — Play as Guest | Create Account | Login (PRD Section 3.2 & 9.5)
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

export function renderAccessScreen(container, params = {}) {
  let activeTab = params.mode === 'login' ? 'login' : params.mode === 'register' ? 'register' : 'guest';

  function render() {
    container.innerHTML = `
      <div class="screen-access">
        <div class="access-card">
          <button class="back-link" id="access-back">← Kembali ke Landing Page</button>

          <div class="access-header">
            <span class="access-badge">✦ EUPHARIA GATEWAY ✦</span>
            <h2>Pilih Cara Memulai Petualangan</h2>
            <p>Guest dan Account menikmati gameplay serta fitur yang sama persis.</p>
          </div>

          <div class="access-tabs">
            <button class="access-tab ${activeTab === 'guest' ? 'active' : ''}" data-tab="guest">🌟 Play as Guest</button>
            <button class="access-tab ${activeTab === 'register' ? 'active' : ''}" data-tab="register">✨ Create Account</button>
            <button class="access-tab ${activeTab === 'login' ? 'active' : ''}" data-tab="login">🔑 Login</button>
          </div>

          <div class="access-panel">
            ${
              activeTab === 'guest'
                ? `
                  <div class="guest-panel">
                    <div class="guest-perk-list">
                      <div>✓ Langsung bermain tanpa registrasi email atau password</div>
                      <div>✓ Seluruh fitur MVP (Level 1, Level 2, Codex, Wardrobe) tersedia penuh</div>
                      <div>✓ Dapat menautkan progres ke Akun kapan saja tanpa mengulang</div>
                    </div>
                    <div class="guest-warning-banner">
                      ⚠ <strong>Pengingat Guest:</strong> Progres hanya disimpan sementara di browser perangkat ini dan dapat hilang jika data/cache browser dihapus.
                    </div>
                    <div class="guest-btn-row">
                      <button class="btn-primary btn-lg" id="btn-play-guest">Mulai sebagai Guest ▸</button>
                      ${
                        localStorage.getItem('eupharia_guest_save_v1')
                          ? `<button class="btn-secondary" id="btn-new-guest">Buat Karakter Guest Baru</button>`
                          : ''
                      }
                    </div>
                  </div>
                `
                : activeTab === 'register'
                ? `
                  <form id="register-form" class="auth-form">
                    <p class="auth-desc">Simpan progres petualangan Anda ke akun Eupharia agar dapat diakses dan dilanjutkan kembali.</p>
                    <label>Email
                      <input type="email" id="reg-email" required placeholder="nama@farmasi.edu" />
                    </label>
                    <label>Password (min. 4 karakter)
                      <input type="password" id="reg-pass" required minlength="4" placeholder="Buat password" />
                    </label>
                    <div id="auth-error" class="form-error"></div>
                    <button type="submit" class="btn-primary btn-lg">Buat Akun & Mulai ▸</button>
                  </form>
                `
                : `
                  <form id="login-form" class="auth-form">
                    <p class="auth-desc">Masuk menggunakan akun Eupharia yang sudah terdaftar untuk melanjutkan progres Anda.</p>
                    <label>Email
                      <input type="email" id="login-email" required placeholder="nama@farmasi.edu" />
                    </label>
                    <label>Password
                      <input type="password" id="login-pass" required placeholder="Password Anda" />
                    </label>
                    <div id="auth-error" class="form-error"></div>
                    <button type="submit" class="btn-primary btn-lg">Login & Lanjutkan ▸</button>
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

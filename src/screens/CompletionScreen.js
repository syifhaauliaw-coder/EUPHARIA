// SCR-13: Ringkasan Petualangan Tuntas (Bahasa Indonesia + Ilustrasi Kerajaan Mendatang)
import { WORLDS } from '../data/worlds.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from '../components/AvatarRenderer.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { openModal } from '../components/OverlayModals.js';

export function renderCompletionScreen(container) {
  const s = store.state;
  const p = s?.player;
  const prog = s?.progress;

  container.innerHTML = `
    <div class="screen-completion">
      <div class="env-full-bg" style="background-image:url('./assets/images/hub_academy.jpg')"></div>
      <div class="env-full-scrim scrim-soft"></div>
      ${renderTopHud({ activeRoute: 'completion' })}

      <main class="completion-main">
        <div class="completion-card">
          <div class="result-ribbon">✦ PETUALANGAN BAB PERTAMA TUNTAS ✦</div>
          <h1>Cahaya Dua Kerajaan Telah Pulih!</h1>
          <p class="completion-lead">
            Selamat, <strong>${p?.name || 'Apprentice'}</strong>! Bersama Pip, kamu berhasil memulihkan cahaya
            <strong>Apothecaria (Terapeutika)</strong> dan <strong>Alchemora (Formulasi)</strong> menuju The Pharmacrystal.
          </p>

          <div class="completion-showcase">
            <div class="completion-hero-avatar">${renderAvatarSVG(p?.appearance, 'full')}</div>
            <div class="completion-stats">
              <div class="stat-tile"><span>👑 Level</span><strong>Lv. ${p?.level || 1}</strong></div>
              <div class="stat-tile"><span>🪙 Koin Eupharia</span><strong>${p?.coins || 0}</strong></div>
              <div class="stat-tile"><span>💎 Artefak</span><strong>${prog?.storyItems?.length || 0}</strong></div>
              <div class="stat-tile"><span>📖 Kodeks</span><strong>${prog?.codex?.length || 0} Entri</strong></div>
              <div class="stat-tile"><span>🏆 Lencana</span><strong>${prog?.badges?.length || 0}</strong></div>
            </div>
          </div>

          <div class="upcoming-realms">
            <h3>Tiga Kerajaan Berikutnya yang Menantimu</h3>
            <div class="upcoming-grid">
              ${WORLDS.filter((w) => !w.mvpUnlocked)
                .map(
                  (w) => `
                <div class="upcoming-visual-card">
                  <img src="${w.envImg}" alt="${w.name}" />
                  <div class="upcoming-visual-caption">
                    <strong>${w.icon} ${w.name}</strong>
                    <small>${w.domain}</small>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="completion-actions">
            <button class="btn-gold" id="comp-wardrobe">✨ Buka Koleksi Karakter (${p?.coins || 0} Koin)</button>
            <button class="btn-primary" id="comp-codex">📖 Baca Kodeks Farmasi</button>
            <button class="btn-secondary" id="comp-hub">🏰 Kembali ke Akademi</button>
          </div>
        </div>
      </main>
    </div>
  `;

  bindTopHudEvents(container);

  container.querySelector('#comp-wardrobe')?.addEventListener('click', () => {
    sound.click();
    openModal('profile');
  });
  container.querySelector('#comp-codex')?.addEventListener('click', () => {
    sound.click();
    openModal('codex');
  });
  container.querySelector('#comp-hub')?.addEventListener('click', () => {
    sound.click();
    store.navigate('hub');
  });
}

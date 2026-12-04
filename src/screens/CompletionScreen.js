// SCR-13: Adventure Completed (MVP Summary Screen — PRD Section 3.2)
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
      ${renderTopHud({ activeRoute: 'completion' })}

      <main class="completion-main">
        <div class="completion-card">
          <div class="result-ribbon">✦ ADVENTURE COMPLETED (MVP) ✦</div>
          <h1>Cahaya Dua Kerajaan Telah Pulih!</h1>
          <p class="completion-lead">
            Selamat, <strong>${p?.name || 'Apprentice'}</strong>! Bersama Pip, kamu telah menuntaskan misi di
            <strong>Apothecaria (Therapeutics)</strong> dan <strong>Alchemora (Formulation)</strong>, membawa dua cahaya baru menuju The Pharmacrystal.
          </p>

          <div class="completion-showcase">
            <div class="completion-hero-avatar">${renderAvatarSVG(p?.appearance, 'full')}</div>
            <div class="completion-stats">
              <div class="stat-tile"><span>👑 Level Karakter</span><strong>Lv. ${p?.level || 1}</strong></div>
              <div class="stat-tile"><span>🪙 Eupharia Coins</span><strong>${p?.coins || 0}</strong></div>
              <div class="stat-tile"><span>💎 Story Artifacts</span><strong>${prog?.storyItems?.length || 0}</strong></div>
              <div class="stat-tile"><span>📖 Codex Terbuka</span><strong>${prog?.codex?.length || 0} Entri</strong></div>
              <div class="stat-tile"><span>🏆 Badges</span><strong>${prog?.badges?.length || 0}</strong></div>
            </div>
          </div>

          <div class="upcoming-realms">
            <h3>Kerajaan Berikutnya yang Menanti Update Konten</h3>
            <div class="upcoming-grid">
              ${WORLDS.filter((w) => !w.mvpUnlocked)
                .map(
                  (w) => `
                <div class="upcoming-chip">
                  <span>${w.icon}</span>
                  <div>
                    <strong>${w.name}</strong>
                    <small>${w.domain} · Coming Soon</small>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="completion-actions">
            <button class="btn-gold" id="comp-wardrobe">✨ Belanja di Wardrobe (${p?.coins || 0} Coins)</button>
            <button class="btn-primary" id="comp-codex">📖 Baca Codex Library</button>
            <button class="btn-secondary" id="comp-hub">🏰 Kembali ke Eupharia Central</button>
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

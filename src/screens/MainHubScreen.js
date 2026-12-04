// SCR-05: Main Hub — Eupharia Central (PRD Section 3.2 & PDF pages 2, 9)
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { openModal } from '../components/OverlayModals.js';

export function renderMainHubScreen(container) {
  const s = store.state;
  const lv1Done = s?.progress?.levels?.['1']?.status === 'completed';
  const lv2Done = s?.progress?.levels?.['2']?.status === 'completed';
  const completedCount = (lv1Done ? 1 : 0) + (lv2Done ? 1 : 0);
  const nextQuestLabel = !lv1Done
    ? 'Level 1: The Patient’s Puzzle (Apothecaria)'
    : !lv2Done
    ? 'Level 2: The Incomplete Formula (Alchemora)'
    : 'Semua Quest MVP Selesai — Lihat Ringkasan!';

  container.innerHTML = `
    <div class="screen-hub">
      ${renderTopHud({ activeRoute: 'hub' })}

      <main class="hub-main">
        <!-- Isometric Fantasy Academy Hero Banner -->
        <section class="hub-hero-card">
          <img src="./assets/images/hub_academy.jpg" alt="Eupharia Pharmaceutical Academy" class="hub-hero-bg" />
          <div class="hub-hero-overlay">
            <div class="hub-welcome">
              <span class="hub-realm-pill">✦ EUPHARIA CENTRAL · PHARMACEUTICAL ACADEMY</span>
              <h2>Selamat Datang, ${s?.player?.name || 'Apprentice'}!</h2>
              <p>The Pharmacrystal menantikan cahaya pengetahuan dari Lima Kerajaan. Lanjutkan petualanganmu sekarang.</p>

              <div class="hub-progress-strip">
                <span>Progres MVP: <strong>${completedCount} / 2 Level</strong></span>
                <div class="progress-track"><div class="progress-fill" style="width:${(completedCount / 2) * 100}%"></div></div>
              </div>

              <div class="hub-hero-cta">
                <button class="btn-gold btn-lg" id="hub-continue-btn">
                  ✦ ${nextQuestLabel} ▸
                </button>
                <button class="btn-primary" id="hub-worldmap-btn">🗺️ Buka World Map</button>
              </div>
            </div>

            <div class="hub-pip-box">
              <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
              <div>
                <strong>Pip</strong>
                <p>${
                  !lv1Done
                    ? '"Aurelia di Apothecaria membutuhkan bantuan kita untuk kasus pasien pertama!"'
                    : !lv2Done
                    ? '"Jalur menuju Alchemora telah bersinar! Elara menunggu di laboratorium!"'
                    : '"Luar biasa! Dua cahaya kerajaan telah pulih. Kunjungi Wardrobe untuk membelanjakan Eupharia Coins-mu!"'
                }</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Fitur Utama Eupharia (PDF Page 9 Grid) -->
        <section class="hub-features-section">
          <div class="section-heading">
            <h3>✦ Fitur Utama Eupharia</h3>
            <span>Akses cepat ke seluruh sistem akademi & petualangan</span>
          </div>

          <div class="hub-feature-grid">
            <button class="hub-feature-tile" data-hub-tile="world-map">
              <span class="tile-icon">🗺️</span>
              <strong>World Map</strong>
              <small>5 Kerajaan Eupharia</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="quest-board">
              <span class="tile-icon">📜</span>
              <strong>Quest Board</strong>
              <small>Level 1 & Level 2</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="inventory">
              <span class="tile-icon">🎒</span>
              <strong>Inventory</strong>
              <small>${s?.progress?.storyItems?.length || 0} Artifact</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="codex">
              <span class="tile-icon">📖</span>
              <strong>Codex Library</strong>
              <small>${s?.progress?.codex?.length || 0} Entri Ilmu</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="achievements">
              <span class="tile-icon">🏆</span>
              <strong>Achievement</strong>
              <small>${s?.progress?.badges?.length || 0} Badge</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="profile">
              <span class="tile-icon">👑</span>
              <strong>Profile & Wardrobe</strong>
              <small>🪙 ${s?.player?.coins || 0} Coins</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="replay-intro">
              <span class="tile-icon">🎬</span>
              <strong>Opening Intro</strong>
              <small>Putar Ulang 60 dtk</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="settings">
              <span class="tile-icon">⚙️</span>
              <strong>Settings & Help</strong>
              <small>Suara & Akun</small>
            </button>
          </div>
        </section>
      </main>
    </div>
  `;

  bindTopHudEvents(container);

  container.querySelector('#hub-continue-btn')?.addEventListener('click', () => {
    sound.sparkle();
    if (!lv1Done) {
      store.navigate('world-lobby', { worldId: 'apothecaria' });
    } else if (!lv2Done) {
      if (!s.progress.world2TransitionSeen) {
        store.navigate('world-map', { transitionToAlchemora: true });
      } else {
        store.navigate('world-lobby', { worldId: 'alchemora' });
      }
    } else {
      store.navigate('completion');
    }
  });

  container.querySelector('#hub-worldmap-btn')?.addEventListener('click', () => {
    sound.click();
    store.navigate('world-map');
  });

  container.querySelectorAll('[data-hub-tile]').forEach((tile) => {
    tile.addEventListener('click', () => {
      const action = tile.getAttribute('data-hub-tile');
      sound.click();
      if (action === 'world-map') store.navigate('world-map');
      else if (action === 'replay-intro') store.navigate('intro', { replay: true });
      else openModal(action);
    });
  });
}

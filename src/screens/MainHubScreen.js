// SCR-05: Akademi Pusat Eupharia (Bahasa Indonesia Penuh, Visual Imersif)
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
    ? 'Level 1 · Teka-Teki Pasien Mira (Apothecaria)'
    : !lv2Done
    ? 'Level 2 · Formula yang Hilang (Alchemora)'
    : 'Lihat Ringkasan Petualangan';

  container.innerHTML = `
    <div class="screen-hub">
      ${renderTopHud({ activeRoute: 'hub' })}

      <main class="hub-main">
        <section class="hub-hero-card">
          <img src="./assets/images/hub_academy.jpg" alt="Akademi Farmasi Eupharia" class="hub-hero-bg" />
          <div class="hub-hero-overlay">
            <div class="hub-welcome">
              <span class="hub-realm-pill">✦ AKADEMI PUSAT EUPHARIA ✦</span>
              <h2>Selamat Datang, ${s?.player?.name || 'Apprentice'}!</h2>
              <p>The Pharmacrystal menantikan cahaya ilmu dari Lima Kerajaan. Langkah mana yang akan kau tempuh hari ini?</p>

              <div class="hub-progress-strip">
                <span>Cahaya Kerajaan Pulih: <strong>${completedCount} / 2</strong></span>
                <div class="progress-track"><div class="progress-fill" style="width:${(completedCount / 2) * 100}%"></div></div>
              </div>

              <div class="hub-hero-cta">
                <button class="btn-gold btn-lg" id="hub-continue-btn">
                  ✦ ${nextQuestLabel} ▸
                </button>
                <button class="btn-primary" id="hub-worldmap-btn">🗺️ Jelajahi Peta Dunia</button>
              </div>
            </div>

            <div class="hub-pip-box">
              <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
              <div>
                <strong>Pip</strong>
                <p>${
                  !lv1Done
                    ? '"Aurelia di Apothecaria membutuhkan bantuanmu memeriksa kasus pasien Mira!"'
                    : !lv2Done
                    ? '"Jalur emas menuju Alchemora telah menyala! Elara menunggu di laboratorium!"'
                    : '"Hebat! Dua cahaya kerajaan telah pulih. Kunjungi Lemari Busana untuk memakai Koin Eupharia-mu!"'
                }</p>
              </div>
            </div>
          </div>
        </section>

        <section class="hub-features-section">
          <div class="section-heading">
            <h3>✦ Fasilitas Akademi Eupharia</h3>
          </div>

          <div class="hub-feature-grid">
            <button class="hub-feature-tile" data-hub-tile="world-map">
              <span class="tile-icon">🗺️</span>
              <strong>Peta Dunia</strong>
              <small>Lima Kerajaan</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="quest-board">
              <span class="tile-icon">📜</span>
              <strong>Papan Misi</strong>
              <small>Level 1 & 2</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="inventory">
              <span class="tile-icon">🎒</span>
              <strong>Tas & Progres</strong>
              <small>${s?.progress?.storyItems?.length || 0} Artefak</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="codex">
              <span class="tile-icon">📖</span>
              <strong>Kodeks Farmasi</strong>
              <small>${s?.progress?.codex?.length || 0} Catatan</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="achievements">
              <span class="tile-icon">🏆</span>
              <strong>Pencapaian</strong>
              <small>${s?.progress?.badges?.length || 0} Lencana</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="profile">
              <span class="tile-icon">👑</span>
              <strong>Lemari Busana</strong>
              <small>🪙 ${s?.player?.coins || 0} Koin</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="replay-intro">
              <span class="tile-icon">🎬</span>
              <strong>Film Pembuka</strong>
              <small>Putar Ulang</small>
            </button>
            <button class="hub-feature-tile" data-hub-tile="settings">
              <span class="tile-icon">⚙️</span>
              <strong>Pengaturan</strong>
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

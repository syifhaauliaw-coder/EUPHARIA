// SCR-07 & SCR-08: Lobi Kerajaan dengan Lingkungan Visual Nyata & Pilihan Level (Bahasa Indonesia)
import { getAllLevelsPreview, getWorldById } from '../data/worlds.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';

export function renderWorldLobbyScreen(container, params = {}) {
  const world = getWorldById(params.worldId || 'apothecaria');
  let activeTab = 'lobby';
  let levelRangeStart = 1;

  function render() {
    const levelsState = store.state?.progress?.levels || {};
    const lv1Done = levelsState['1']?.status === 'completed';
    const lv2Done = levelsState['2']?.status === 'completed';
    const worldDone = store.state?.progress?.worlds?.[world.id]?.completed;
    const allLevels = getAllLevelsPreview();
    const visibleLevels = allLevels.slice(levelRangeStart - 1, levelRangeStart - 1 + 12);
    const totalCompleted = (lv1Done ? 1 : 0) + (lv2Done ? 1 : 0);

    const primaryLevelId = world.id === 'apothecaria' ? '1' : '2';
    const primaryStatus = levelsState[primaryLevelId]?.status || (primaryLevelId === '1' ? 'available' : 'locked');
    const canStartPrimary = primaryStatus === 'available' || primaryStatus === 'completed';

    container.innerHTML = `
      <div class="screen-lobby" style="--realm-a:${world.colors[0]}; --realm-b:${world.colors[1]}; --realm-c:${world.colors[2]};">
        ${renderTopHud({ activeRoute: 'world-lobby' })}

        <main class="lobby-main">
          <div class="lobby-banner-visual">
            <img src="${world.envImg}" alt="Kerajaan ${world.name}" class="lobby-banner-bg" />
            <div class="lobby-banner-overlay">
              <div>
                <button class="back-link-light" id="lobby-back-map">← Kembali ke Peta Dunia</button>
                <h2>${world.icon} ${world.name} — <small>${world.domain}</small></h2>
                <p>${world.description}</p>
              </div>
              <div class="lobby-status-card">
                <div class="lobby-prog-row">
                  <span>Progres Kerajaan</span>
                  <strong>${worldDone ? 'Selesai ✦' : 'Misi Aktif'}</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${worldDone ? 100 : 15}%"></div></div>
                <button class="${canStartPrimary ? 'btn-gold' : 'btn-disabled'}" id="btn-launch-primary" ${!canStartPrimary ? 'disabled' : ''}>
                  ${
                    primaryLevelId === '1'
                      ? lv1Done
                        ? '✦ Mainkan Ulang Level 1'
                        : '✦ Mulai Level 1 · Teka-Teki Pasien Mira ▸'
                      : canStartPrimary
                      ? lv2Done
                        ? '✦ Mainkan Ulang Level 2'
                        : '✦ Mulai Level 2 · Formula yang Hilang ▸'
                      : '🔒 Selesaikan Level 1 Dulu'
                  }
                </button>
              </div>
            </div>
          </div>

          <div class="lobby-tabs">
            <button class="lobby-tab ${activeTab === 'lobby' ? 'active' : ''}" data-ltab="lobby">🏘️ Peta Kota ${world.name}</button>
            <button class="lobby-tab ${activeTab === 'levels' ? 'active' : ''}" data-ltab="levels">📊 Daftar Level (1 – 100)</button>
          </div>

          ${
            activeTab === 'lobby'
              ? `
                <section class="lobby-town-grid">
                  <div class="town-map-board">
                    <div class="town-nodes-stage" style="background-image:url('${world.envImg}')">
                      <div class="town-nodes-scrim"></div>
                      ${world.locations
                        .map(
                          (loc) => `
                        <button class="town-node ${loc.activeInMvp ? 'is-active-loc' : 'is-decor-loc'}"
                                data-loc-id="${loc.id}"
                                style="left:${loc.pos.x}%; top:${loc.pos.y}%;">
                          <span class="town-node-icon">${loc.icon}</span>
                          <span class="town-node-name">${loc.name}</span>
                          <span class="town-node-tag">${loc.activeInMvp ? '★ Area Misi' : 'Jelajahi'}</span>
                        </button>
                      `
                        )
                        .join('')}
                    </div>
                  </div>

                  <aside class="lobby-npcs-panel">
                    <h3>Tokoh di ${world.name}</h3>
                    <div class="npc-chip-list">
                      ${world.characters.map((n) => `<div class="npc-chip">✦ ${n}</div>`).join('')}
                    </div>
                    <div class="lobby-quest-preview">
                      <span class="badge-pill">Misi Utama</span>
                      <h4>${world.id === 'apothecaria' ? 'Level 1 · Teka-Teki Pasien Mira' : 'Level 2 · Formula yang Hilang'}</h4>
                      <p>${
                        world.id === 'apothecaria'
                          ? 'Bantu Aurelia dan dr. Alden menelusuri berkas klinis Mira untuk menentukan terapi yang aman.'
                          : 'Bantu Elara dan Finn mengidentifikasi eksipien resmi, meracik di Kuali Formulasi, dan membuka Lemari Formula.'
                      }</p>
                    </div>
                  </aside>
                </section>
              `
              : `
                <section class="level-select-section">
                  <div class="level-select-header">
                    <div>
                      <h3>Progresi Petualangan (Level 1 – 100)</h3>
                    </div>
                    <div class="level-global-prog">
                      <span>${totalCompleted} / 100 Level Selesai</span>
                      <div class="progress-track"><div class="progress-fill" style="width:${Math.max(2, totalCompleted)}%"></div></div>
                    </div>
                  </div>

                  <div class="level-range-bar">
                    ${[1, 13, 25, 49, 73, 89]
                      .map(
                        (st) => `
                      <button class="range-btn ${levelRangeStart === st ? 'active' : ''}" data-range="${st}">
                        Lv.${st}–${Math.min(100, st + 11)}
                      </button>
                    `
                      )
                      .join('')}
                  </div>

                  <div class="level-cards-grid">
                    ${visibleLevels
                      .map((lvl) => {
                        const st = lvl.mvpActive
                          ? levelsState[lvl.id]?.status || (lvl.id === '1' ? 'available' : 'locked')
                          : 'coming_soon';
                        const playable = st === 'available' || st === 'completed';
                        return `
                          <div class="level-tile tile-${st}">
                            <div class="level-tile-top">
                              <span class="lvl-num">Lv.${lvl.number}</span>
                              <span class="lvl-state-tag">
                                ${
                                  st === 'completed'
                                    ? '✓ Selesai'
                                    : st === 'available'
                                    ? '★ Tersedia'
                                    : st === 'locked'
                                    ? '🔒 Terkunci'
                                    : '🔒 Segera Hadir'
                                }
                              </span>
                            </div>
                            <h4>${lvl.title}</h4>
                            <small>${lvl.domain} · ${lvl.difficulty}</small>
                            ${
                              playable
                                ? `<button class="btn-primary btn-sm" data-play-lvl="${lvl.id}">
                                    ${st === 'completed' ? 'Mainkan Ulang' : 'Mulai ▸'}
                                  </button>`
                                : `<button class="btn-disabled btn-sm" disabled>Terkunci</button>`
                            }
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                </section>
              `
          }
        </main>
      </div>
    `;

    bindTopHudEvents(container);

    container.querySelector('#lobby-back-map')?.addEventListener('click', () => {
      sound.click();
      store.navigate('world-map');
    });

    container.querySelector('#btn-launch-primary')?.addEventListener('click', () => {
      if (!canStartPrimary) return;
      sound.sparkle();
      store.navigate(primaryLevelId === '1' ? 'level-1' : 'level-2');
    });

    container.querySelectorAll('[data-ltab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        activeTab = btn.getAttribute('data-ltab');
        render();
      });
    });

    container.querySelectorAll('[data-loc-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-loc-id');
        const loc = world.locations.find((l) => l.id === id);
        if (!loc) return;
        sound.click();
        if (loc.activeInMvp) {
          if (canStartPrimary) {
            store.navigate(primaryLevelId === '1' ? 'level-1' : 'level-2');
          } else {
            showToast('Selesaikan Level 1 di Apothecaria terlebih dahulu!', 'info');
          }
        } else {
          showToast(`${loc.name} — ${loc.desc}`, 'info');
        }
      });
    });

    container.querySelectorAll('[data-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        levelRangeStart = Number(btn.getAttribute('data-range'));
        render();
      });
    });

    container.querySelectorAll('[data-play-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-play-lvl');
        sound.sparkle();
        store.navigate(id === '1' ? 'level-1' : 'level-2');
      });
    });
  }

  render();
}

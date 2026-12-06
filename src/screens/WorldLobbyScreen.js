// SCR-07 & SCR-08: Kota Kerajaan yang Dapat Dijelajahi Penuh + Buku Daftar Level Melayang (Bagian A, C, G)
import { getAllLevelsPreview, getWorldById } from '../data/worlds.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderWorldLobbyScreen(container, params = {}) {
  const world = getWorldById(params.worldId || 'apothecaria');
  let levelBookOpen = false;
  let levelRangeStart = 1;
  let cleanupExplorer = null;

  sound.startAmbient(world.id === 'alchemora' ? 'alchemora' : 'apothecaria');

  function clearExplorer() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
  }

  function render() {
    clearExplorer();
    const levelsState = store.state?.progress?.levels || {};
    const lv1Done = levelsState['1']?.status === 'completed';
    const lv2Done = levelsState['2']?.status === 'completed';
    const worldDone = store.state?.progress?.worlds?.[world.id]?.completed;

    const primaryLevelId = world.id === 'apothecaria' ? '1' : '2';
    const primaryStatus = levelsState[primaryLevelId]?.status || (primaryLevelId === '1' ? 'available' : 'locked');
    const canStartPrimary = primaryStatus === 'available' || primaryStatus === 'completed';

    container.innerHTML = `
      <div class="screen-lobby-world">
        ${renderTopHud({
          activeRoute: 'world-lobby',
          extraRightHtml: `<button class="hud-action-pill" id="btn-open-level-book">📜 Buku Level (1–100)</button>`,
        })}
        <div id="lobby-world-host" class="world-host-fill"></div>
        <div id="level-book-host"></div>
      </div>
    `;

    bindTopHudEvents(container);

    container.querySelector('#btn-open-level-book')?.addEventListener('click', () => {
      sound.click();
      levelBookOpen = true;
      renderLevelBookModal();
    });

    const hotspots = world.locations.map((loc) => ({
      id: loc.id,
      label: loc.name,
      icon: loc.icon,
      kind: loc.activeInMvp ? 'door' : 'object',
      x: loc.pos.x,
      y: Math.max(42, loc.pos.y),
      active: loc.activeInMvp && canStartPrimary,
      completed: loc.activeInMvp && worldDone,
      actionLabel: loc.activeInMvp ? `Masuk ${loc.name}` : `Lihat ${loc.name}`,
      onInteract: () => {
        if (loc.activeInMvp) {
          if (canStartPrimary) {
            store.navigate(primaryLevelId === '1' ? 'level-1' : 'level-2');
          } else {
            showToast('Selesaikan Level 1 di Apothecaria terlebih dahulu!', 'info');
          }
        } else {
          showToast(`${loc.name} — ${loc.desc}`, 'info');
        }
      },
    }));

    hotspots.push({
      id: 'back_to_worldmap',
      label: 'Gerbang Peta Dunia',
      icon: '🗺️',
      kind: 'door',
      x: 50,
      y: 86,
      active: false,
      actionLabel: 'Kembali ke Peta Dunia',
      onInteract: () => store.navigate('world-map'),
    });

    cleanupExplorer = mountTopDownExplorer(container.querySelector('#lobby-world-host'), {
      theme: world.id === 'alchemora' ? 'alchemora' : 'apothecaria',
      bgImage: world.envImg,
      title: `Kerajaan ${world.name} · ${world.domain}`,
      questObjective: canStartPrimary
        ? world.id === 'apothecaria'
          ? 'Masuki Apotek Kerajaan atau Klinik Penyembuhan (Level 1)'
          : 'Masuki Laboratorium Agung Alchemora (Level 2)'
        : 'Selesaikan misi di Apothecaria terlebih dahulu untuk membuka Laboratorium',
      startPos: { x: 50, y: 74 },
      restored: Boolean(worldDone),
      hotspots,
    });

    if (levelBookOpen) renderLevelBookModal();
  }

  function renderLevelBookModal() {
    const host = container.querySelector('#level-book-host');
    if (!host) return;
    const levelsState = store.state?.progress?.levels || {};
    const allLevels = getAllLevelsPreview();
    const visibleLevels = allLevels.slice(levelRangeStart - 1, levelRangeStart - 1 + 12);
    const totalDone =
      (levelsState['1']?.status === 'completed' ? 1 : 0) +
      (levelsState['2']?.status === 'completed' ? 1 : 0);

    host.innerHTML = `
      <div class="modal-backdrop" id="lb-backdrop">
        <div class="modal-card modal-wide">
          <div class="modal-header">
            <h3>📜 Buku Progresi Level Eupharia (${totalDone} / 100)</h3>
            <button class="modal-close-btn" id="lb-close">✕</button>
          </div>
          <div class="modal-body">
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
                      <small>${lvl.domain}</small>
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
          </div>
        </div>
      </div>
    `;

    host.querySelector('#lb-close')?.addEventListener('click', () => {
      sound.click();
      levelBookOpen = false;
      host.innerHTML = '';
    });
    host.querySelector('#lb-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'lb-backdrop') {
        levelBookOpen = false;
        host.innerHTML = '';
      }
    });
    host.querySelectorAll('[data-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        levelRangeStart = Number(btn.getAttribute('data-range'));
        renderLevelBookModal();
      });
    });
    host.querySelectorAll('[data-play-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-play-lvl');
        sound.sparkle();
        levelBookOpen = false;
        clearExplorer();
        store.navigate(id === '1' ? 'level-1' : 'level-2');
      });
    });
  }

  render();
  return clearExplorer;
}

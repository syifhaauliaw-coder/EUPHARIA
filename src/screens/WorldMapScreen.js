// SCR-06: Peta Dunia Lima Kerajaan dengan Ilustrasi Lingkungan Unik Tiap Kerajaan & Efek Interaksi (Bagian D)
import { WORLDS, getWorldById } from '../data/worlds.js';
import { LEVEL_2_CONTENT } from '../data/level2Content.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';

export function renderWorldMapScreen(container, params = {}) {
  const isTransition = Boolean(params.transitionToAlchemora);
  const lv1Done = store.state?.progress?.levels?.['1']?.status === 'completed';
  const lv2Done = store.state?.progress?.levels?.['2']?.status === 'completed';
  let selectedId = isTransition ? 'alchemora' : params.selectedWorld || 'apothecaria';
  let showTransitionDialogue = isTransition;

  function render() {
    const selected = getWorldById(selectedId);
    const isUnlocked = selected.mvpUnlocked;
    const isCompleted = store.state?.progress?.worlds?.[selected.id]?.completed;

    container.innerHTML = `
      <div class="screen-worldmap">
        ${renderTopHud({ activeRoute: 'world-map' })}

        <main class="worldmap-layout">
          <!-- Kiri: Peta Fantasi Interaktif -->
          <div class="map-canvas-panel">
            <div class="map-header-badge">
              <span>🗺️ PETA LIMA KERAJAAN EUPHARIA</span>
              ${lv1Done ? `<span class="light-path-tag">✦ Jalur Cahaya ke Alchemora Menyala!</span>` : ''}
            </div>

            <div class="map-stage">
              <img src="./assets/images/world_map.jpg" alt="Peta Dunia Eupharia" class="map-bg-img" />

              <svg class="map-paths-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 47 50 Q 60 32 74 24"
                      class="map-light-path ${lv1Done || isTransition ? 'is-glowing' : 'is-dim'}" />
                <path d="M 74 24 Q 78 50 73 74" class="map-light-path is-locked-path" />
                <path d="M 47 50 Q 34 64 25 74" class="map-light-path is-locked-path" />
                <path d="M 47 50 Q 34 36 26 24" class="map-light-path is-locked-path" />
              </svg>

              ${WORLDS.map((w) => {
                const done = store.state?.progress?.worlds?.[w.id]?.completed;
                const glowAlchemora = w.id === 'alchemora' && (lv1Done || isTransition) && !lv2Done;
                return `
                  <button class="map-pin ${selectedId === w.id ? 'is-selected' : ''} ${w.mvpUnlocked ? 'is-unlocked' : 'is-locked'} ${glowAlchemora ? 'is-glow-target' : ''}"
                          data-world="${w.id}"
                          style="left:${w.mapPos.x}%; top:${w.mapPos.y}%; --w-accent:${w.colors[1]};">
                    <span class="pin-ripple"></span>
                    <span class="pin-orb">${done ? '✓' : w.mvpUnlocked ? w.icon : '🔒'}</span>
                    <span class="pin-label">
                      <strong>${w.name}</strong>
                      <small>${w.domain.split(' ')[0]}</small>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Strip Kartu Visual Mini 5 Kerajaan -->
            <div class="kingdom-thumb-strip">
              ${WORLDS.map(
                (w) => `
                <button class="k-thumb ${selectedId === w.id ? 'is-selected' : ''} ${!w.mvpUnlocked ? 'is-locked' : ''}"
                        data-world="${w.id}"
                        style="--k-col:${w.colors[1]};">
                  <img src="${w.envImg}" alt="${w.name}" />
                  <span class="k-thumb-shade"></span>
                  <span class="k-thumb-name">${w.mvpUnlocked ? w.icon : '🔒'} ${w.name}</span>
                </button>
              `
              ).join('')}
            </div>
          </div>

          <!-- Kanan: Visual Lingkungan Kerajaan Terpilih (Visual Sebagai Elemen Utama!) -->
          <aside class="world-showcase-panel fade-in-up" style="--w-c1:${selected.colors[0]}; --w-c2:${selected.colors[1]}; --w-c3:${selected.colors[2]};">
            <div class="world-env-hero ${!isUnlocked ? 'is-locked-hero' : ''}">
              <img src="${selected.envImg}" alt="Lingkungan Kerajaan ${selected.name}" class="world-env-img" />
              <div class="world-env-overlay">
                <div class="world-status-row">
                  <span class="world-order-pill">Kerajaan ${selected.order} / 5</span>
                  ${
                    isCompleted
                      ? `<span class="status-pill pill-done">✓ Selesai</span>`
                      : isUnlocked
                      ? `<span class="status-pill pill-open">✦ Terbuka</span>`
                      : `<span class="status-pill pill-locked">🔒 Terkunci</span>`
                  }
                </div>
                <div class="world-env-title-block">
                  <h2>${selected.icon} ${selected.name}</h2>
                  <span>${selected.domain}</span>
                </div>
              </div>
              ${
                !isUnlocked
                  ? `<div class="locked-mist-badge">🔒 Kerajaan Terkunci · Segera Hadir</div>`
                  : ''
              }
            </div>

            <div class="world-info-body">
              <p class="world-tagline">"${selected.tagline}"</p>
              <p class="world-desc">${selected.description}</p>

              <div class="world-meta-box">
                <div><strong>Identitas Warna:</strong> ${selected.accentLabel}</div>
                <div><strong>Tokoh:</strong> ${selected.characters.join(', ')}</div>
              </div>

              <div class="world-info-actions">
                ${
                  isUnlocked
                    ? `<button class="btn-gold btn-lg" id="btn-enter-world">Masuki ${selected.name} ▸</button>`
                    : `<button class="btn-disabled btn-lg" disabled>🔒 Belum Terbuka</button>`
                }
                <button class="btn-secondary" id="btn-back-hub">← Kembali ke Akademi</button>
              </div>
            </div>
          </aside>
        </main>

        <div id="map-dialogue-host"></div>
      </div>
    `;

    bindTopHudEvents(container);

    container.querySelectorAll('[data-world]').forEach((pin) => {
      pin.addEventListener('click', () => {
        sound.sparkle();
        selectedId = pin.getAttribute('data-world');
        render();
      });
    });

    container.querySelector('#btn-enter-world')?.addEventListener('click', () => {
      sound.sparkle();
      if (selected.id === 'alchemora' && isTransition) {
        store.markWorld2TransitionSeen();
        store.navigate('level-2');
      } else {
        store.navigate('world-lobby', { worldId: selected.id });
      }
    });

    container.querySelector('#btn-back-hub')?.addEventListener('click', () => {
      sound.click();
      store.navigate('hub');
    });

    if (showTransitionDialogue) {
      sound.sparkle();
      const host = container.querySelector('#map-dialogue-host');
      mountDialogue(host, LEVEL_2_CONTENT.worldTransitionDialogue, {
        onComplete: () => {
          showTransitionDialogue = false;
          store.markWorld2TransitionSeen();
          host.innerHTML = '';
        },
      });
    }
  }

  render();
}

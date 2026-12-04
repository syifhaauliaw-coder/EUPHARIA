// SCR-06: World Map — Five Kingdoms + World 1 -> World 2 Animated Transition (PRD Sections 3.2, 4.2, 8.1)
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
          <div class="map-canvas-panel">
            <div class="map-header-badge">
              <span>🗺️ THE FIVE KINGDOMS OF EUPHARIA</span>
              ${lv1Done ? `<span class="light-path-tag">✦ Jalur Cahaya ke Alchemora Terbuka!</span>` : ''}
            </div>

            <div class="map-stage">
              <img src="./assets/images/world_map.jpg" alt="World Map of Eupharia" class="map-bg-img" />

              <!-- Animated Golden Light Path from Apothecaria to Alchemora after Level 1 -->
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
                    <span class="pin-orb">${done ? '✓' : w.mvpUnlocked ? w.icon : '🔒'}</span>
                    <span class="pin-label">
                      <strong>${w.name}</strong>
                      <small>${w.domain}</small>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Right Pearl Info Panel (PRD Section 4.2: Pearl #FAF1F8, Orchid #8861A5 border) -->
          <aside class="world-info-panel">
            <div class="world-accent-bar" style="background:linear-gradient(90deg, ${selected.colors.join(', ')})"></div>
            <div class="world-info-body">
              <div class="world-status-row">
                <span class="world-order">Kingdom ${selected.order} / 5</span>
                ${
                  isCompleted
                    ? `<span class="status-pill pill-done">✓ Completed</span>`
                    : isUnlocked
                    ? `<span class="status-pill pill-open">✦ Unlocked</span>`
                    : `<span class="status-pill pill-locked">🔒 Coming Soon</span>`
                }
              </div>

              <h2 class="world-title">${selected.icon} ${selected.name}</h2>
              <div class="world-domain-tag">Bidang Ilmu: <strong>${selected.domain}</strong></div>
              <p class="world-tagline">"${selected.tagline}"</p>
              <p class="world-desc">${selected.description}</p>

              <div class="world-meta-box">
                <div><strong>Palet Kerajaan:</strong> ${selected.accentLabel}</div>
                <div><strong>Karakter Kunci:</strong> ${selected.npcs.join(', ')}</div>
              </div>

              ${
                selected.id === 'alchemora' && !lv1Done
                  ? `<div class="mvp-note-box">💡 Alchemora terbuka untuk pratinjau MVP. Selesaikan Level 1 di Apothecaria terlebih dahulu untuk membuka Quest Level 2!</div>`
                  : ''
              }

              <div class="world-info-actions">
                ${
                  isUnlocked
                    ? `<button class="btn-primary btn-lg" id="btn-enter-world">Enter World: ${selected.name} ▸</button>`
                    : `<button class="btn-disabled btn-lg" disabled>🔒 Kerajaan Akan Dibuka pada Update Berikutnya</button>`
                }
                <button class="btn-secondary" id="btn-back-hub">← Kembali ke Eupharia Central</button>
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
        sound.click();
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

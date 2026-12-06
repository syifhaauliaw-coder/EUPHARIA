// SCR-06: Peta Dunia Fantasi Penuh (Full-Bleed Continent Map — TANPA Layout Kotak Dashboard!) (Bagian D)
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
  let selectedId = isTransition ? 'alchemora' : params.selectedWorld || null;
  let showTransitionDialogue = isTransition;

  sound.startAmbient('hub');

  function render() {
    const selected = selectedId ? getWorldById(selectedId) : null;
    const isUnlocked = selected?.mvpUnlocked;
    const isCompleted = selected ? store.state?.progress?.worlds?.[selected.id]?.completed : false;

    container.innerHTML = `
      <div class="screen-worldmap-full">
        ${renderTopHud({ activeRoute: 'world-map' })}

        <div class="full-continent-stage" id="continent-stage">
          <img src="./assets/images/world_map.jpg" alt="Peta Benua Eupharia" class="continent-bg-img ${selected ? 'is-focused' : ''}" />
          <div class="continent-atmosphere"></div>

          <!-- Awan & Kilau Lautan Bergerak -->
          <div class="map-clouds" aria-hidden="true">
            <span class="mcloud c1"></span>
            <span class="mcloud c2"></span>
            <span class="mcloud c3"></span>
          </div>

          <!-- Transisi Portal Saat Memasuki Kerajaan -->
          <div class="door-transition-veil" id="map-portal-veil"></div>

          <!-- Jalur Perjalanan Antarkerajaan di Atas Geografi Peta -->
          <svg class="continent-paths-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 47 50 Q 60 32 74 24"
                  class="map-light-path ${lv1Done || isTransition ? 'is-glowing' : 'is-dim'}" />
            <path d="M 74 24 Q 78 50 73 74" class="map-light-path is-locked-path" />
            <path d="M 47 50 Q 34 64 25 74" class="map-light-path is-locked-path" />
            <path d="M 47 50 Q 34 36 26 24" class="map-light-path is-locked-path" />
          </svg>

          <!-- Judul Melayang Halus -->
          <div class="continent-floating-title">
            <span>✦ LIMA KERAJAAN EUPHARIA ✦</span>
            <small>${lv1Done ? 'Jalur cahaya ke Alchemora telah menyala!' : 'Pilih kerajaan langsung di peta untuk memulai perjalanan'}</small>
          </div>

          <!-- Penanda Kastel 5 Kerajaan Langsung di Atas Geografi -->
          ${WORLDS.map((w) => {
            const done = store.state?.progress?.worlds?.[w.id]?.completed;
            const glowAlchemora = w.id === 'alchemora' && (lv1Done || isTransition) && !lv2Done;
            return `
              <button class="continent-crest ${selectedId === w.id ? 'is-selected' : ''} ${w.mvpUnlocked ? 'is-unlocked' : 'is-locked'} ${glowAlchemora ? 'is-glow-target' : ''}"
                      data-world="${w.id}"
                      style="left:${w.mapPos.x}%; top:${w.mapPos.y}%; --w-accent:${w.colors[1]};">
                <span class="crest-ripple"></span>
                <span class="crest-medallion">
                  <img src="${w.envImg}" alt="${w.name}" />
                  <span class="crest-badge">${done ? '✓' : w.mvpUnlocked ? w.icon : '🔒'}</span>
                </span>
                <span class="crest-banner">
                  <strong>${w.name.toUpperCase()}</strong>
                  <small>${w.mapDomain}</small>
                </span>
              </button>
            `;
          }).join('')}

          <!-- Medallion Pratinjau Lingkungan Kerajaan Melayang (Hanya Muncul Saat Kerajaan Dipilih!) -->
          ${
            selected
              ? `
                <aside class="floating-kingdom-drawer fade-in-up">
                  <button class="drawer-dismiss-btn" id="close-kingdom-drawer" aria-label="Tutup">✕</button>
                  <div class="fkd-visual ${!isUnlocked ? 'is-locked-hero' : ''}">
                    <img src="${selected.envImg}" alt="${selected.name}" />
                    <div class="fkd-visual-shade">
                      <span class="status-pill ${isCompleted ? 'pill-done' : isUnlocked ? 'pill-open' : 'pill-locked'}">
                        ${isCompleted ? '✓ Cahaya Pulih' : isUnlocked ? '✦ Terbuka' : '🔒 Terkunci'}
                      </span>
                      <h2>${selected.icon} ${selected.name.toUpperCase()}</h2>
                      <small>${selected.mapDomain}</small>
                    </div>
                  </div>
                  <div class="fkd-body">
                    <p class="fkd-tagline">"${selected.tagline}"</p>
                    <p class="fkd-desc">${selected.description}</p>
                    ${
                      isUnlocked
                        ? `<button class="btn-gold btn-lg fkd-enter-btn" id="btn-enter-world">✦ Masuki ${selected.name} ▸</button>`
                        : `<button class="btn-disabled btn-lg fkd-enter-btn" disabled>🔒 Terkunci · Segera Hadir</button>`
                    }
                  </div>
                </aside>
              `
              : ''
          }
        </div>

        <div id="map-dialogue-host"></div>
      </div>
    `;

    bindTopHudEvents(container);

    container.querySelectorAll('[data-world]').forEach((pin) => {
      pin.addEventListener('mouseenter', () => sound.hover());
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.sparkle();
        selectedId = pin.getAttribute('data-world');
        render();
      });
    });

    container.querySelector('#close-kingdom-drawer')?.addEventListener('click', () => {
      sound.click();
      selectedId = null;
      render();
    });

    container.querySelector('#btn-enter-world')?.addEventListener('click', () => {
      sound.door();
      container.querySelector('#map-portal-veil')?.classList.add('is-closing');
      setTimeout(() => {
        if (selected.id === 'alchemora' && isTransition) {
          store.markWorld2TransitionSeen();
          store.navigate('level-2');
        } else {
          store.navigate('world-lobby', { worldId: selected.id });
        }
      }, 280);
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

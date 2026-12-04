// Playable Top-Down 2D RPG Explorer (PRD Section 3.2, 4.3, 7 & 8)
// Features: Keyboard (WASD/Arrows), On-Screen D-Pad, Click-to-Move, Mini-Map, Pip Follower, Gold Quest Beacons, Proximity Interact.
import { findCatalogItem } from '../data/catalog.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

/**
 * Mounts an interactive top-down 2D RPG map.
 * Returns a cleanup function to detach keyboard listeners & animation frames.
 */
export function mountTopDownExplorer(container, config) {
  const {
    theme = 'apothecaria', // 'apothecaria' | 'clinic' | 'alchemora' | 'lab'
    title = 'Apothecaria',
    questObjective = 'Talk to Aurelia at Royal Apothecary',
    startPos = { x: 50, y: 80 },
    hotspots = [], // { id, label, x, y, icon, actionLabel, completed, active, onInteract }
    decor = [], // { label, x, y, w, h, kind, icon }
  } = config;

  const appearance = store.state?.player?.appearance || {};
  const hairCol = findCatalogItem('hairColor', appearance.hairColor)?.color || '#6E4534';
  const outfitCol = findCatalogItem('outfit', appearance.outfit)?.primary || '#593477';
  const skinCol = findCatalogItem('skinTone', appearance.skinTone)?.color || '#FDE7D6';

  let px = startPos.x;
  let py = startPos.y;
  let pipX = Math.max(8, startPos.x - 6);
  let pipY = Math.min(92, startPos.y + 4);
  let targetPos = null;
  let activeKeys = new Set();
  let heldDir = null;
  let nearbyHotspot = null;
  let rafId = null;

  container.innerHTML = `
    <div class="explorer-shell explorer-theme-${theme}">
      <div class="explorer-topbar">
        <div class="explorer-location-pill">📍 ${title}</div>
        <div class="explorer-quest-pill">
          <span class="quest-star">★</span>
          <span><strong>Main Quest:</strong> ${questObjective}</span>
        </div>
      </div>

      <div class="explorer-viewport" id="exp-viewport" title="Klik area mana saja untuk berjalan atau gunakan WASD / D-Pad">
        <div class="explorer-ground-grid"></div>
        <div class="explorer-decor-layer">
          ${decor
            .map(
              (d) => `
            <div class="exp-decor exp-decor-${d.kind || 'building'}"
                 style="left:${d.x}%; top:${d.y}%; width:${d.w || 18}%; height:${d.h || 20}%;">
              <span class="exp-decor-icon">${d.icon || ''}</span>
              ${d.label ? `<span class="exp-decor-label">${d.label}</span>` : ''}
            </div>
          `
            )
            .join('')}
        </div>

        <div class="explorer-hotspots-layer">
          ${hotspots
            .map(
              (h) => `
            <button class="exp-hotspot ${h.active ? 'is-active' : ''} ${h.completed ? 'is-done' : ''}"
                    data-hotspot-id="${h.id}"
                    style="left:${h.x}%; top:${h.y}%;">
              <span class="exp-beacon">${h.completed ? '✓' : h.active ? '!' : '✦'}</span>
              <span class="exp-hs-icon">${h.icon}</span>
              <span class="exp-hs-label">${h.label}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <!-- Pip Follower Sprite -->
        <div class="exp-pip" id="exp-pip" style="left:${pipX}%; top:${pipY}%;">
          <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
        </div>

        <!-- Player Apprentice Sprite -->
        <div class="exp-player" id="exp-player" style="left:${px}%; top:${py}%;">
          <div class="exp-sprite-body" style="background:${outfitCol};">
            <div class="exp-sprite-head" style="background:${skinCol}; border-top: 8px solid ${hairCol};"></div>
          </div>
          <span class="exp-player-name">${store.state?.player?.name || 'Apprentice'}</span>
        </div>

        <!-- Mini-Map -->
        <div class="exp-minimap">
          <div class="minimap-title">Mini-Map</div>
          <div class="minimap-canvas">
            ${hotspots
              .map(
                (h) =>
                  `<span class="mm-dot ${h.completed ? 'mm-done' : h.active ? 'mm-active' : ''}" style="left:${h.x}%; top:${h.y}%;"></span>`
              )
              .join('')}
            <span class="mm-player" id="mm-player" style="left:${px}%; top:${py}%;"></span>
          </div>
        </div>

        <!-- Controls Bottom Bar -->
        <div class="exp-controls">
          <div class="dpad" aria-label="D-pad movement">
            <button class="dpad-btn dpad-up" data-dir="up" aria-label="Atas">▲</button>
            <button class="dpad-btn dpad-left" data-dir="left" aria-label="Kiri">◀</button>
            <span class="dpad-center">✦</span>
            <button class="dpad-btn dpad-right" data-dir="right" aria-label="Kanan">▶</button>
            <button class="dpad-btn dpad-down" data-dir="down" aria-label="Bawah">▼</button>
          </div>

          <div class="exp-interact-slot" id="exp-interact-slot">
            <span class="exp-move-tip">Gerakkan karakter dengan WASD / Panah / D-Pad atau klik lokasi target</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const playerEl = container.querySelector('#exp-player');
  const pipEl = container.querySelector('#exp-pip');
  const mmPlayerEl = container.querySelector('#mm-player');
  const interactSlot = container.querySelector('#exp-interact-slot');
  const viewportEl = container.querySelector('#exp-viewport');

  // Click hotspot directly to walk & trigger
  container.querySelectorAll('[data-hotspot-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-hotspot-id');
      const hs = hotspots.find((h) => h.id === id);
      if (!hs) return;
      sound.click();
      const dist = Math.hypot(px - hs.x, py - hs.y);
      if (dist < 15) {
        hs.onInteract?.();
      } else {
        targetPos = { x: hs.x, y: Math.min(88, hs.y + 7), autoInteract: hs };
      }
    });
  });

  // Click anywhere on viewport to walk there
  viewportEl.addEventListener('click', (e) => {
    if (e.target.closest('.exp-controls') || e.target.closest('.exp-minimap')) return;
    const rect = viewportEl.getBoundingClientRect();
    const x = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(14, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    targetPos = { x, y, autoInteract: null };
  });

  // D-Pad pointer events
  container.querySelectorAll('[data-dir]').forEach((btn) => {
    const dir = btn.getAttribute('data-dir');
    const start = (e) => {
      e.preventDefault();
      e.stopPropagation();
      heldDir = dir;
      targetPos = null;
    };
    const stop = () => {
      if (heldDir === dir) heldDir = null;
    };
    btn.addEventListener('mousedown', start);
    btn.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
  });

  function onKeyDown(e) {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      e.preventDefault();
      activeKeys.add(k);
      targetPos = null;
    } else if ((k === 'e' || k === ' ' || k === 'enter') && nearbyHotspot) {
      e.preventDefault();
      sound.click();
      nearbyHotspot.onInteract?.();
    }
  }

  function onKeyUp(e) {
    activeKeys.delete(e.key.toLowerCase());
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  let lastRenderedNearbyId = null;

  function tick() {
    const speed = 0.65;
    let dx = 0;
    let dy = 0;

    if (activeKeys.has('w') || activeKeys.has('arrowup') || heldDir === 'up') dy -= speed;
    if (activeKeys.has('s') || activeKeys.has('arrowdown') || heldDir === 'down') dy += speed;
    if (activeKeys.has('a') || activeKeys.has('arrowleft') || heldDir === 'left') dx -= speed;
    if (activeKeys.has('d') || activeKeys.has('arrowright') || heldDir === 'right') dx += speed;

    if (dx === 0 && dy === 0 && targetPos) {
      const tx = targetPos.x - px;
      const ty = targetPos.y - py;
      const dist = Math.hypot(tx, ty);
      if (dist < 1.2) {
        const autoHs = targetPos.autoInteract;
        targetPos = null;
        if (autoHs) {
          autoHs.onInteract?.();
        }
      } else {
        dx = (tx / dist) * (speed * 1.15);
        dy = (ty / dist) * (speed * 1.15);
      }
    }

    px = Math.max(6, Math.min(94, px + dx));
    py = Math.max(14, Math.min(88, py + dy));

    // Smooth Pip follow
    const desiredPipX = Math.max(5, px - 5.5);
    const desiredPipY = Math.min(90, py + 2.5);
    pipX += (desiredPipX - pipX) * 0.08;
    pipY += (desiredPipY - pipY) * 0.08;

    if (playerEl) {
      playerEl.style.left = `${px}%`;
      playerEl.style.top = `${py}%`;
      playerEl.classList.toggle('is-walking', Math.abs(dx) + Math.abs(dy) > 0.05);
    }
    if (pipEl) {
      pipEl.style.left = `${pipX}%`;
      pipEl.style.top = `${pipY}%`;
    }
    if (mmPlayerEl) {
      mmPlayerEl.style.left = `${px}%`;
      mmPlayerEl.style.top = `${py}%`;
    }

    // Check closest hotspot
    let closest = null;
    let minD = 16;
    for (const h of hotspots) {
      const d = Math.hypot(px - h.x, py - h.y);
      if (d < minD) {
        minD = d;
        closest = h;
      }
    }
    nearbyHotspot = closest;

    const currentId = nearbyHotspot ? nearbyHotspot.id : null;
    if (currentId !== lastRenderedNearbyId && interactSlot) {
      lastRenderedNearbyId = currentId;
      if (nearbyHotspot) {
        interactSlot.innerHTML = `
          <button class="btn-interact-glow" id="btn-interact-now">
            ✦ ${nearbyHotspot.actionLabel || `Periksa ${nearbyHotspot.label}`} <kbd>E</kbd>
          </button>
        `;
        interactSlot.querySelector('#btn-interact-now')?.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.click();
          nearbyHotspot.onInteract?.();
        });
      } else {
        interactSlot.innerHTML = `<span class="exp-move-tip">Dekati penanda emas atau klik objek untuk berinteraksi</span>`;
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}

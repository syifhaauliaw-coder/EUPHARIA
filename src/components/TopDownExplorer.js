// Mesin Eksplorasi Ruangan & Dunia Fantasi Penuh (Bagian A, B, C, G, H)
// Karakter Full-Body Animasi (idle bernapas/berkedip & berjalan), Pip mengikuti, Tokoh & Objek interaktif langsung di ruangan,
// Pintu dengan transisi halus, partikel atmosfer (kelopak bunga / percikan alkimia), & efek pemulihan dunia!
import { CHARACTER_PORTRAITS } from '../data/catalog.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from './AvatarRenderer.js';

export function mountTopDownExplorer(container, config) {
  const {
    theme = 'apothecaria',
    bgImage = './assets/images/world_apothecaria.jpg',
    title = 'Apothecaria',
    questObjective = 'Jelajahi lingkungan',
    startPos = { x: 50, y: 76 },
    hotspots = [],
    restored = false,
    extraBottomHtml = '',
  } = config;

  const appearance = store.state?.player?.appearance || {};

  let px = startPos.x;
  let py = startPos.y;
  let facingLeft = false;
  let pipX = Math.max(8, startPos.x - 9);
  let pipY = Math.min(88, startPos.y - 3);
  let targetPos = null;
  let activeKeys = new Set();
  let heldDir = null;
  let nearbyHotspot = null;
  let rafId = null;

  const particleClass =
    theme === 'alchemora' || theme === 'lab' ? 'particles-arcane' : 'particles-petals';

  container.innerHTML = `
    <div class="world-stage-full explorer-theme-${theme} ${restored ? 'is-world-restored' : ''}">
      <div class="explorer-viewport-full" id="exp-viewport" title="Klik area ruangan untuk berjalan atau gunakan WASD / Panah">
        <div class="explorer-env-bg" style="background-image:url('${bgImage}')"></div>
        <div class="explorer-env-vignette"></div>
        ${restored ? `<div class="restored-sunbeams" aria-hidden="true"></div>` : ''}

        <div class="ambient-particles ${particleClass}" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span>
        </div>

        <div class="door-transition-veil" id="door-veil"></div>

        <div class="floating-world-header">
          <div class="fw-location">📍 ${title}</div>
          <div class="fw-quest"><span>★</span> ${questObjective}</div>
        </div>

        <div class="explorer-hotspots-layer">
          ${hotspots
            .map((h) => {
              const kind = h.kind || 'object';
              const charInfo = h.charId ? CHARACTER_PORTRAITS[h.charId] : null;
              if (kind === 'character' && charInfo) {
                return `
                  <button class="world-entity entity-character ${h.active ? 'is-active' : ''}"
                          data-hotspot-id="${h.id}"
                          style="left:${h.x}%; top:${h.y}%;">
                    <span class="entity-quest-mark">${h.active ? '!' : '💬'}</span>
                    <span class="entity-char-ring" style="border-color:${charInfo.accent}">
                      <img src="${charInfo.img}" alt="${charInfo.name}" />
                    </span>
                    <span class="entity-nametag">${h.label || charInfo.name}</span>
                  </button>
                `;
              }
              if (kind === 'door') {
                return `
                  <button class="world-entity entity-door ${h.active ? 'is-active' : ''}"
                          data-hotspot-id="${h.id}"
                          style="left:${h.x}%; top:${h.y}%;">
                    <span class="door-arch">🚪</span>
                    <span class="entity-nametag">${h.label}</span>
                  </button>
                `;
              }
              return `
                <button class="world-entity entity-object ${h.active ? 'is-active' : ''} ${h.completed ? 'is-done' : ''}"
                        data-hotspot-id="${h.id}"
                        style="left:${h.x}%; top:${h.y}%;">
                  <span class="entity-sparkle">${h.completed ? '✓' : '✦'}</span>
                  <span class="entity-obj-orb">${h.icon}</span>
                  <span class="entity-nametag">${h.label}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="world-pip-companion" id="exp-pip" style="left:${pipX}%; top:${pipY}%;">
          <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
        </div>

        <div class="world-player-actor" id="exp-player" style="left:${px}%; top:${py}%;">
          <div class="actor-sprite-wrap" id="actor-sprite-wrap">
            ${renderAvatarSVG(appearance, 'sprite', 'idle')}
          </div>
          <span class="actor-nameplate">${store.state?.player?.name || 'Apprentice'}</span>
        </div>

        <div class="exp-minimap">
          <div class="minimap-canvas">
            ${hotspots
              .map(
                (h) =>
                  `<span class="mm-dot ${h.completed ? 'mm-done' : h.kind === 'door' ? 'mm-door' : h.active ? 'mm-active' : ''}" style="left:${h.x}%; top:${h.y}%;"></span>`
              )
              .join('')}
            <span class="mm-player" id="mm-player" style="left:${px}%; top:${py}%;"></span>
          </div>
        </div>

        <div class="exp-controls">
          <div class="dpad" aria-label="Kendali Arah">
            <button class="dpad-btn dpad-up" data-dir="up" aria-label="Atas">▲</button>
            <button class="dpad-btn dpad-left" data-dir="left" aria-label="Kiri">◀</button>
            <span class="dpad-center">✦</span>
            <button class="dpad-btn dpad-right" data-dir="right" aria-label="Kanan">▶</button>
            <button class="dpad-btn dpad-down" data-dir="down" aria-label="Bawah">▼</button>
          </div>

          <div class="exp-interact-slot" id="exp-interact-slot">
            <span class="exp-move-tip">Klik ruang untuk berjalan · Klik objek / pintu bercahaya untuk berinteraksi</span>
          </div>

          ${extraBottomHtml ? `<div class="exp-extra-slot">${extraBottomHtml}</div>` : ''}
        </div>
      </div>
    </div>
  `;

  const playerEl = container.querySelector('#exp-player');
  const spriteWrapEl = container.querySelector('#actor-sprite-wrap');
  const pipEl = container.querySelector('#exp-pip');
  const mmPlayerEl = container.querySelector('#mm-player');
  const interactSlot = container.querySelector('#exp-interact-slot');
  const viewportEl = container.querySelector('#exp-viewport');
  const doorVeilEl = container.querySelector('#door-veil');

  function triggerInteract(hs) {
    if (!hs) return;
    if (hs.kind === 'door') {
      sound.door();
      doorVeilEl?.classList.add('is-closing');
      setTimeout(() => {
        hs.onInteract?.();
      }, 260);
    } else {
      sound.sparkle();
      hs.onInteract?.();
    }
  }

  container.querySelectorAll('[data-hotspot-id]').forEach((btn) => {
    btn.addEventListener('mouseenter', () => sound.hover());
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-hotspot-id');
      const hs = hotspots.find((h) => h.id === id);
      if (!hs) return;
      const dist = Math.hypot(px - hs.x, py - hs.y);
      if (dist < 17) {
        triggerInteract(hs);
      } else {
        sound.click();
        targetPos = { x: hs.x, y: Math.min(86, Math.max(42, hs.y + 7)), autoInteract: hs };
      }
    });
  });

  viewportEl.addEventListener('click', (e) => {
    if (
      e.target.closest('.exp-controls') ||
      e.target.closest('.exp-minimap') ||
      e.target.closest('.floating-world-header')
    )
      return;
    const rect = viewportEl.getBoundingClientRect();
    const x = Math.max(7, Math.min(93, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(36, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    targetPos = { x, y, autoInteract: null };
  });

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
      triggerInteract(nearbyHotspot);
    }
  }

  function onKeyUp(e) {
    activeKeys.delete(e.key.toLowerCase());
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  let lastRenderedNearbyId = null;

  function tick() {
    const speed = 0.62;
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
      if (dist < 1.3) {
        const autoHs = targetPos.autoInteract;
        targetPos = null;
        if (autoHs) triggerInteract(autoHs);
      } else {
        dx = (tx / dist) * (speed * 1.2);
        dy = (ty / dist) * (speed * 1.2);
      }
    }

    if (dx < -0.05) facingLeft = true;
    else if (dx > 0.05) facingLeft = false;

    px = Math.max(7, Math.min(93, px + dx));
    py = Math.max(36, Math.min(88, py + dy));

    const desiredPipX = facingLeft ? Math.min(94, px + 8) : Math.max(6, px - 8);
    const desiredPipY = Math.max(26, py - 4);
    pipX += (desiredPipX - pipX) * 0.075;
    pipY += (desiredPipY - pipY) * 0.075;

    const walking = Math.abs(dx) + Math.abs(dy) > 0.04;
    if (playerEl) {
      playerEl.style.left = `${px}%`;
      playerEl.style.top = `${py}%`;
      const depthScale = 0.84 + ((py - 36) / 52) * 0.28;
      playerEl.style.setProperty('--depth-scale', depthScale.toFixed(3));
      playerEl.classList.toggle('is-walking', walking);
    }
    if (spriteWrapEl) {
      spriteWrapEl.classList.toggle('is-facing-left', facingLeft);
      const svgEl = spriteWrapEl.querySelector('.avatar-svg');
      if (svgEl) {
        svgEl.classList.toggle('char-state-walking', walking);
        svgEl.classList.toggle('char-state-idle', !walking);
      }
    }
    if (pipEl) {
      pipEl.style.left = `${pipX}%`;
      pipEl.style.top = `${pipY}%`;
    }
    if (mmPlayerEl) {
      mmPlayerEl.style.left = `${px}%`;
      mmPlayerEl.style.top = `${py}%`;
    }

    let closest = null;
    let minD = 18;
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
            ✦ ${nearbyHotspot.actionLabel || nearbyHotspot.label} <kbd>E</kbd>
          </button>
        `;
        interactSlot.querySelector('#btn-interact-now')?.addEventListener('click', (e) => {
          e.stopPropagation();
          triggerInteract(nearbyHotspot);
        });
      } else {
        interactSlot.innerHTML = `<span class="exp-move-tip">Dekati objek bercahaya atau klik langsung untuk berinteraksi</span>`;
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

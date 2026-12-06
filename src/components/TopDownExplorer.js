// Mesin Eksplorasi Ruangan & Dunia Fantasi Penuh dengan Animasi Berjalan Prosedural Natural
// Gerakan halus berbasis delta-time & inersia, ayunan langkah squash-and-stretch, arah hadap sesuai navigasi,
// bayangan tanah dinamis, jejak kilau langkah kaki, cincin target klik, dan Pip pendamping yang mengikuti!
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
  let vx = 0;
  let vy = 0;
  let facingLeft = false;
  let walkPhase = 0;
  let prevSinSign = 0;
  let idleTime = 0;
  let pipX = Math.max(8, startPos.x - 9);
  let pipY = Math.min(88, startPos.y - 3);
  let targetPos = null;
  let activeKeys = new Set();
  let heldDir = null;
  let nearbyHotspot = null;
  let rafId = null;
  let lastFrameTime = performance.now();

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

        <div class="walk-fx-layer" id="walk-fx-layer" aria-hidden="true"></div>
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
            <span class="exp-move-tip">Klik lantai untuk berjalan · Gunakan WASD / Panah / D-Pad</span>
          </div>

          ${extraBottomHtml ? `<div class="exp-extra-slot">${extraBottomHtml}</div>` : ''}
        </div>
      </div>
    </div>
  `;

  const playerEl = container.querySelector('#exp-player');
  const spriteWrapEl = container.querySelector('#actor-sprite-wrap');
  const spriteImgEl = spriteWrapEl?.querySelector('.chibi-sprite-img');
  const shadowEl = spriteWrapEl?.querySelector('.chibi-ground-shadow');
  const pipEl = container.querySelector('#exp-pip');
  const mmPlayerEl = container.querySelector('#mm-player');
  const interactSlot = container.querySelector('#exp-interact-slot');
  const viewportEl = container.querySelector('#exp-viewport');
  const doorVeilEl = container.querySelector('#door-veil');
  const walkFxLayer = container.querySelector('#walk-fx-layer');

  function spawnFootstepDust(xPct, yPct) {
    if (!walkFxLayer) return;
    const dust = document.createElement('span');
    dust.className = 'walk-dust-puff';
    const jitterX = (Math.random() - 0.5) * 1.4;
    dust.style.left = `${xPct + jitterX}%`;
    dust.style.top = `${yPct + 2.2}%`;
    walkFxLayer.appendChild(dust);
    setTimeout(() => dust.remove(), 480);
  }

  function spawnClickRing(xPct, yPct) {
    if (!walkFxLayer) return;
    const ring = document.createElement('span');
    ring.className = 'walk-target-ring';
    ring.style.left = `${xPct}%`;
    ring.style.top = `${yPct}%`;
    walkFxLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 650);
  }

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
        const destY = Math.min(86, Math.max(40, hs.y + 7));
        targetPos = { x: hs.x, y: destY, autoInteract: hs };
        spawnClickRing(hs.x, destY);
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
    spawnClickRing(x, y);
  });

  const dpadUpHandlers = [];
  container.querySelectorAll('[data-dir]').forEach((btn) => {
    const dir = btn.getAttribute('data-dir');
    const start = (e) => {
      e.preventDefault();
      e.stopPropagation();
      heldDir = dir;
      targetPos = null;
      btn.classList.add('is-pressed');
    };
    const stop = () => {
      if (heldDir === dir) heldDir = null;
      btn.classList.remove('is-pressed');
    };
    btn.addEventListener('mousedown', start);
    btn.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    dpadUpHandlers.push(stop);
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

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.008, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    // Target velocity (% per detik)
    const maxSpeedX = 32;
    const maxSpeedY = 26;
    let inputX = 0;
    let inputY = 0;

    if (activeKeys.has('w') || activeKeys.has('arrowup') || heldDir === 'up') inputY -= 1;
    if (activeKeys.has('s') || activeKeys.has('arrowdown') || heldDir === 'down') inputY += 1;
    if (activeKeys.has('a') || activeKeys.has('arrowleft') || heldDir === 'left') inputX -= 1;
    if (activeKeys.has('d') || activeKeys.has('arrowright') || heldDir === 'right') inputX += 1;

    let tvx = 0;
    let tvy = 0;

    if (inputX !== 0 || inputY !== 0) {
      const mag = Math.hypot(inputX, inputY) || 1;
      tvx = (inputX / mag) * maxSpeedX;
      tvy = (inputY / mag) * maxSpeedY;
    } else if (targetPos) {
      const tx = targetPos.x - px;
      const ty = targetPos.y - py;
      const dist = Math.hypot(tx, ty);
      if (dist < 1.35) {
        const autoHs = targetPos.autoInteract;
        targetPos = null;
        if (autoHs) triggerInteract(autoHs);
      } else {
        const slowFactor = Math.min(1, dist / 6);
        const speedBoost = 1.12 * Math.max(0.45, slowFactor);
        tvx = (tx / dist) * maxSpeedX * speedBoost;
        tvy = (ty / dist) * maxSpeedY * speedBoost;
      }
    }

    // Inersia halus (akselerasi responsif & deselerasi lembut)
    const smoothRate = 1 - Math.exp(-14 * dt);
    vx += (tvx - vx) * smoothRate;
    vy += (tvy - vy) * smoothRate;

    const speed = Math.hypot(vx, vy);
    const walking = speed > 1.8;

    // Arah hadap sesuai navigasi
    if (vx < -1.2) facingLeft = true;
    else if (vx > 1.2) facingLeft = false;

    px = Math.max(7, Math.min(93, px + vx * dt));
    py = Math.max(36, Math.min(88, py + vy * dt));

    // Pip pendamping mengikuti lembut di belakang bahu pemain
    const desiredPipX = facingLeft ? Math.min(94, px + 8.5) : Math.max(6, px - 8.5);
    const desiredPipY = Math.max(26, py - 4.5);
    const pipLerp = 1 - Math.exp(-5.2 * dt);
    pipX += (desiredPipX - pipX) * pipLerp;
    pipY += (desiredPipY - pipY) * pipLerp;

    // Animasi siklus berjalan prosedural (bob langkah, ayunan tubuh, squash & stretch, bayangan tanah, debu kaki)
    if (walking) {
      const speedNorm = Math.min(1.25, speed / maxSpeedX);
      walkPhase += dt * (11.5 * Math.max(0.65, speedNorm));

      const sinVal = Math.sin(walkPhase);
      const stepHeight = Math.abs(sinVal); // 0 saat mendarat, 1 saat melangkah di puncak
      const bobY = -stepHeight * 9.5 * Math.min(1.1, speedNorm + 0.2);

      // Deteksi pijakan kaki (saat sinVal melewati 0) -> lahirkan partikel debu langkah kaki
      const curSign = sinVal >= 0 ? 1 : -1;
      if (prevSinSign !== 0 && curSign !== prevSinSign) {
        spawnFootstepDust(px, py);
      }
      prevSinSign = curSign;

      // Condong maju mengikuti arah hadap + ayunan langkah kiri-kanan
      const forwardLean = (vx / maxSpeedX) * 4.5;
      const swayDeg = sinVal * 6.0 * Math.min(1.1, speedNorm + 0.15) + forwardLean;
      const scaleY = 0.96 + stepHeight * 0.085;
      const scaleX = 1.04 - stepHeight * 0.06;

      if (spriteImgEl) {
        spriteImgEl.style.transform = `translate3d(0, ${bobY.toFixed(2)}px, 0) rotate(${swayDeg.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }
      if (shadowEl) {
        const sScale = 1.06 - stepHeight * 0.26;
        const sAlpha = 0.62 - stepHeight * 0.18;
        shadowEl.style.transform = `translateX(-50%) scale(${sScale.toFixed(3)})`;
        shadowEl.style.opacity = sAlpha.toFixed(2);
      }
    } else {
      idleTime += dt;
      prevSinSign = 0;
      const breathe = (Math.sin(idleTime * 2.4) + 1) * 0.5;
      const idleBob = -breathe * 2.4;
      const idleScaleY = 1 + breathe * 0.018;
      if (spriteImgEl) {
        spriteImgEl.style.transform = `translate3d(0, ${idleBob.toFixed(2)}px, 0) rotate(0deg) scale(1, ${idleScaleY.toFixed(3)})`;
      }
      if (shadowEl) {
        shadowEl.style.transform = 'translateX(-50%) scale(1)';
        shadowEl.style.opacity = '0.56';
      }
    }

    if (playerEl) {
      playerEl.style.left = `${px}%`;
      playerEl.style.top = `${py}%`;
      const depthScale = 0.82 + ((py - 36) / 52) * 0.3;
      playerEl.style.setProperty('--depth-scale', depthScale.toFixed(3));
      playerEl.style.zIndex = String(Math.round(6 + py * 0.1));
      playerEl.classList.toggle('is-walking', walking);
    }
    if (spriteWrapEl) {
      spriteWrapEl.classList.toggle('is-facing-left', facingLeft);
      const rigEl = spriteWrapEl.querySelector('.avatar-svg');
      if (rigEl) {
        rigEl.classList.toggle('char-state-walking', walking);
        rigEl.classList.toggle('char-state-idle', !walking);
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
        interactSlot.innerHTML = `<span class="exp-move-tip">Klik lantai untuk berjalan · Dekati atau klik objek bercahaya</span>`;
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    dpadUpHandlers.forEach((fn) => {
      window.removeEventListener('mouseup', fn);
      window.removeEventListener('touchend', fn);
    });
  };
}

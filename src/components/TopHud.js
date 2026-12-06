// Bilah Navigasi Utama — 100% Bahasa Indonesia
import { store, xpRequiredForLevel } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from './AvatarRenderer.js';
import { openModal } from './OverlayModals.js';

export function renderTopHud(options = {}) {
  const { activeRoute = 'hub', extraRightHtml = '' } = options;
  const p = store.state?.player;
  if (!p) return '';
  const reqXp = xpRequiredForLevel(p.level);
  const xpPct = Math.min(100, Math.round((p.xp / reqXp) * 100));
  const soundOn = store.state?.settings?.soundEnabled ?? true;

  return `
    <header class="top-hud">
      <div class="hud-left">
        <button class="hud-profile-chip" data-hud-action="profile" title="Buka Profil & Koleksi Karakter">
          <div class="hud-avatar-ring">${renderAvatarSVG(p.appearance, 'portrait')}</div>
          <div class="hud-player-meta">
            <div class="hud-name-row">
              <span class="hud-player-name">${p.name || 'Apprentice'}</span>
              <span class="hud-lvl-badge">Lv.${p.level}</span>
            </div>
            <div class="hud-xp-bar" title="${p.xp} / ${reqXp} XP">
              <div class="hud-xp-fill" style="width:${xpPct}%"></div>
            </div>
          </div>
        </button>

        <div class="hud-coins-pill" title="Koin Eupharia — digunakan untuk membuka karakter baru">
          <span class="coin-icon">🪙</span>
          <span class="coin-val">${p.coins}</span>
        </div>

        ${
          p.isGuest
            ? `<button class="hud-guest-pill" data-hud-action="link-account" title="Progres Tamu hanya tersimpan di peramban ini. Klik untuk menautkan ke Akun!">
                ⚠ Tamu · Tautkan Akun
              </button>`
            : `<span class="hud-account-pill" title="${p.accountEmail}">✦ Akun Aktif</span>`
        }
      </div>

      <nav class="hud-nav" aria-label="Menu Utama">
        <button class="hud-nav-btn ${activeRoute === 'hub' ? 'active' : ''}" data-hud-action="hub">🏰 Akademi</button>
        <button class="hud-nav-btn ${activeRoute === 'world-map' ? 'active' : ''}" data-hud-action="map">🗺️ Peta Dunia</button>
        <button class="hud-nav-btn" data-hud-action="inventory">🎒 Tas</button>
        <button class="hud-nav-btn" data-hud-action="codex">📖 Kodeks</button>
        <button class="hud-nav-btn" data-hud-action="profile">✨ Karakter</button>
        <button class="hud-icon-btn" data-hud-action="sound" title="Suara">${soundOn ? '🔊' : '🔇'}</button>
        <button class="hud-icon-btn" data-hud-action="help" title="Cara Bermain">❓</button>
        <button class="hud-icon-btn" data-hud-action="settings" title="Pengaturan">⚙️</button>
        ${extraRightHtml}
      </nav>
    </header>
  `;
}

export function bindTopHudEvents(rootEl) {
  rootEl.querySelectorAll('[data-hud-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-hud-action');
      sound.click();
      switch (action) {
        case 'hub':
          store.navigate('hub');
          break;
        case 'map':
          store.navigate('world-map');
          break;
        case 'inventory':
          openModal('inventory');
          break;
        case 'codex':
          openModal('codex');
          break;
        case 'profile':
          openModal('profile');
          break;
        case 'link-account':
          openModal('link-account');
          break;
        case 'help':
          openModal('help');
          break;
        case 'settings':
          openModal('settings');
          break;
        case 'sound': {
          const cur = store.state?.settings?.soundEnabled ?? true;
          store.setSetting('soundEnabled', !cur);
          break;
        }
      }
    });
  });
}

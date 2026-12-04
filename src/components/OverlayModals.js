// Global Overlay Modals: Inventory, Codex, Achievements, Profile & Wardrobe, Quest Board, Link Account, Settings, How to Play
import { CATALOG_ITEMS, CUSTOMIZATION_CATEGORIES, findCatalogItem } from '../data/catalog.js';
import { EDUCATIONAL_DISCLAIMER, LEVELS_META } from '../data/worlds.js';
import { store, showToast, xpRequiredForLevel } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from './AvatarRenderer.js';

let activeModalType = null;
let wardrobeTab = 'hairStyle';
let selectedInventoryId = null;

export function closeModal() {
  activeModalType = null;
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

export function openModal(type) {
  activeModalType = type;
  renderActiveModal();
}

export function renderActiveModal() {
  const root = document.getElementById('modal-root');
  if (!root || !activeModalType) return;

  let bodyHtml = '';
  let title = '';
  let wide = false;

  if (activeModalType === 'inventory') {
    title = '🎒 Inventory & Progress';
    wide = true;
    bodyHtml = buildInventoryHtml();
  } else if (activeModalType === 'codex') {
    title = '📖 Codex Library';
    wide = true;
    bodyHtml = buildCodexHtml();
  } else if (activeModalType === 'achievements') {
    title = '🏆 Achievements & Badges';
    bodyHtml = buildAchievementsHtml();
  } else if (activeModalType === 'profile') {
    title = '👑 Character Profile & Wardrobe';
    wide = true;
    bodyHtml = buildProfileWardrobeHtml();
  } else if (activeModalType === 'quest-board') {
    title = '📜 Quest Board';
    bodyHtml = buildQuestBoardHtml();
  } else if (activeModalType === 'link-account') {
    title = '🔗 Link Guest Progress ke Akun';
    bodyHtml = buildLinkAccountHtml();
  } else if (activeModalType === 'settings') {
    title = '⚙️ Settings';
    bodyHtml = buildSettingsHtml();
  } else if (activeModalType === 'help') {
    title = '❓ How to Play — Eupharia';
    bodyHtml = buildHelpHtml();
  }

  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-card ${wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close-btn" id="modal-close-btn" aria-label="Tutup">✕</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    </div>
  `;

  root.querySelector('#modal-close-btn')?.addEventListener('click', () => {
    sound.click();
    closeModal();
  });
  root.querySelector('#modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') {
      sound.click();
      closeModal();
    }
  });

  bindModalBodyEvents(root);
}

function buildInventoryHtml() {
  const s = store.state;
  if (!s) return '<p>Mulai petualangan terlebih dahulu untuk membuka Inventory.</p>';
  const p = s.player;
  const reqXp = xpRequiredForLevel(p.level);
  const xpPct = Math.min(100, Math.round((p.xp / reqXp) * 100));

  const items = [
    ...s.progress.storyItems.map((it) => ({ ...it, category: 'Story Artifact' })),
    ...(s.progress.codexFragments > 0
      ? [
          {
            id: 'codex_fragment',
            name: `Codex Fragment (×${s.progress.codexFragments})`,
            icon: '💠',
            rarity: 'rare',
            category: 'Knowledge Shard',
            desc: 'Pecahan kristal Grand Codex yang diperoleh setelah menyelesaikan quest di kerajaan Eupharia.',
          },
        ]
      : []),
    {
      id: 'eupharia_coins_bag',
      name: `Eupharia Coins (${p.coins})`,
      icon: '🪙',
      rarity: 'common',
      category: 'Currency',
      desc: 'Mata uang resmi Eupharia untuk membuka gaya rambut, warna fantasi, kostum, dan aksesori di Wardrobe.',
    },
    {
      id: 'apprentice_notebook',
      name: 'Apprentice Field Notebook',
      icon: '📒',
      rarity: 'common',
      category: 'Key Item',
      desc: 'Buku catatan ajaib yang otomatis merekam Case Notebook di Apothecaria dan Laboratory Notebook di Alchemora.',
    },
  ];

  const selected = items.find((i) => i.id === selectedInventoryId) || items[0];
  selectedInventoryId = selected.id;

  return `
    <div class="inventory-layout">
      <div class="inv-sidebar">
        <div class="inv-avatar-card">
          <div class="inv-avatar-frame">${renderAvatarSVG(p.appearance, 'portrait')}</div>
          <div class="inv-player-title">${p.name || 'Apprentice'}</div>
          <div class="inv-level-row">
            <span>Lv. ${p.level}</span>
            <span>${p.xp} / ${reqXp} XP</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${xpPct}%"></div></div>
          <div class="inv-coin-row">🪙 ${p.coins} Eupharia Coins</div>
        </div>
        <div class="inv-side-tabs">
          <button class="inv-tab-btn active">🎒 Inventory</button>
          <button class="inv-tab-btn" data-switch-modal="codex">📖 Codex (${s.progress.codex.length})</button>
          <button class="inv-tab-btn" data-switch-modal="achievements">🏆 Achievements (${s.progress.badges.length})</button>
          <button class="inv-tab-btn" data-switch-modal="profile">👑 Profile & Wardrobe</button>
        </div>
      </div>

      <div class="inv-grid-panel">
        <div class="inv-grid">
          ${items
            .map(
              (item) => `
            <button class="inv-slot ${item.rarity === 'rare' ? 'is-rare' : ''} ${item.id === selected.id ? 'is-selected' : ''}"
                    data-inv-item="${item.id}">
              <span class="inv-slot-icon">${item.icon}</span>
              <span class="inv-slot-name">${item.name}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="inv-detail-panel">
        <div class="inv-detail-icon ${selected.rarity === 'rare' ? 'is-rare' : ''}">${selected.icon}</div>
        <h4>${selected.name}</h4>
        <span class="badge-pill">${selected.category}</span>
        <p>${selected.desc}</p>
      </div>
    </div>
  `;
}

function buildCodexHtml() {
  const codex = store.state?.progress?.codex || [];
  if (codex.length === 0) {
    return `
      <div class="empty-state">
        <div class="empty-icon">📖</div>
        <h4>Codex Library Masih Kosong</h4>
        <p>Selesaikan Level 1 (Apothecaria) dan Level 2 (Alchemora) untuk membuka entri pengetahuan Therapeutics & Formulation di sini.</p>
      </div>
    `;
  }
  return `
    <div class="codex-list">
      ${codex
        .map(
          (c) => `
        <article class="codex-card">
          <div class="codex-card-top">
            <span class="badge-pill">${c.domain}</span>
            <h4>${c.title}</h4>
          </div>
          <p class="codex-summary">${c.summary}</p>
          <p class="codex-details">${c.details}</p>
        </article>
      `
        )
        .join('')}
    </div>
    <p class="disclaimer-strip">ℹ ${EDUCATIONAL_DISCLAIMER}</p>
  `;
}

function buildAchievementsHtml() {
  const earned = store.state?.progress?.badges || [];
  const allPossible = [
    { id: 'healer_initiate', name: 'Therapeutics Initiate', icon: '🌿', desc: 'Menyelesaikan Level 1: The Patient’s Puzzle di Apothecaria.' },
    { id: 'formula_restorer', name: 'Formula Restorer', icon: '⚗️', desc: 'Menyelesaikan Level 2: The Incomplete Formula di Alchemora.' },
    { id: 'fashion_apprentice', name: 'Wardrobe Collector', icon: '✨', desc: 'Membuka item kustomisasi pertamamu menggunakan Eupharia Coins.' },
  ];

  return `
    <div class="achievements-grid">
      ${allPossible
        .map((b) => {
          const has = earned.some((e) => e.id === b.id);
          return `
            <div class="ach-card ${has ? 'is-earned' : 'is-locked'}">
              <div class="ach-icon">${has ? b.icon : '🔒'}</div>
              <div>
                <h4>${b.name}</h4>
                <p>${b.desc}</p>
              </div>
              <span class="ach-status">${has ? 'Unlocked' : 'Locked'}</span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function buildProfileWardrobeHtml() {
  const s = store.state;
  if (!s) return '<p>Silakan buat karakter terlebih dahulu.</p>';
  const p = s.player;
  const items = CATALOG_ITEMS[wardrobeTab] || [];

  return `
    <div class="wardrobe-layout">
      <div class="wardrobe-left">
        <div class="wardrobe-preview">${renderAvatarSVG(p.appearance, 'full')}</div>
        <div class="wardrobe-identity">
          <h4>${p.name}</h4>
          <div class="player-id-badge">Player ID: <strong>${p.id}</strong></div>
          <div class="wardrobe-coins">🪙 Saldo: <strong>${p.coins} Eupharia Coins</strong></div>
          ${
            p.isGuest
              ? `<button class="btn-secondary btn-sm" data-switch-modal="link-account">🔗 Tautkan Guest ke Akun</button>`
              : `<div class="account-email-tag">📧 ${p.accountEmail}</div>`
          }
        </div>
      </div>

      <div class="wardrobe-right">
        <div class="cat-tabs">
          ${CUSTOMIZATION_CATEGORIES.map(
            (c) =>
              `<button class="cat-tab ${c.id === wardrobeTab ? 'active' : ''}" data-wardrobe-tab="${c.id}">${c.icon} ${c.label}</button>`
          ).join('')}
        </div>

        <div class="wardrobe-items-grid">
          ${items
            .map((item) => {
              const owned = store.isItemOwned(item.category, item.id);
              const equipped = p.appearance[item.category] === item.id;
              const canAfford = p.coins >= item.price;
              return `
                <button class="wardrobe-item ${equipped ? 'is-equipped' : ''} ${!owned ? 'is-locked' : ''}"
                        data-wardrobe-buy="${item.category}|${item.id}">
                  ${
                    item.color
                      ? `<span class="color-swatch" style="background:${item.color}"></span>`
                      : `<span class="item-emblem">${item.icon || '✦'}</span>`
                  }
                  <span class="item-label">${item.label}</span>
                  ${
                    equipped
                      ? `<span class="item-tag tag-equipped">Dipakai</span>`
                      : owned
                      ? `<span class="item-tag tag-owned">Milikmu</span>`
                      : `<span class="item-tag ${canAfford ? 'tag-buyable' : 'tag-locked'}">🔒 ${item.price} 🪙</span>`
                  }
                </button>
              `;
            })
            .join('')}
        </div>
        <p class="wardrobe-tip">💡 Selesaikan Level 1 (+20 Coins) dan Level 2 (+30 Coins) untuk membuka item Wardrobe langka!</p>
      </div>
    </div>
  `;
}

function buildQuestBoardHtml() {
  const levels = store.state?.progress?.levels || {};
  return `
    <div class="quest-board-list">
      ${LEVELS_META.map((lvl) => {
        const st = levels[lvl.id]?.status || (lvl.id === '1' ? 'available' : 'locked');
        const canPlay = st === 'available' || st === 'completed';
        return `
          <div class="qb-card ${st === 'completed' ? 'is-done' : ''}">
            <div>
              <div class="qb-meta">Level ${lvl.number} · ${lvl.domain} · ${lvl.difficulty}</div>
              <h4>${lvl.title}</h4>
              <p>${lvl.type} — Reward: +${lvl.xp} XP, +${lvl.coins} Coins, ${lvl.storyItem.name}</p>
            </div>
            <button class="${canPlay ? 'btn-primary' : 'btn-disabled'}" data-launch-level="${lvl.id}" ${!canPlay ? 'disabled' : ''}>
              ${st === 'completed' ? 'Mainkan Ulang' : st === 'available' ? 'Mulai Quest ▸' : '🔒 Selesaikan Lv.1'}
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function buildLinkAccountHtml() {
  if (!store.state?.player?.isGuest) {
    return `<p>Akun Anda sudah terhubung dengan <strong>${store.state?.player?.accountEmail}</strong>.</p>`;
  }
  return `
    <div class="link-account-box">
      <div class="guest-warning-banner">
        ⚠ Saat ini Anda bermain sebagai <strong>Guest</strong>. Progres hanya tersimpan di browser perangkat ini dan dapat hilang jika cache browser dihapus.
      </div>
      <p>Buat akun baru di bawah ini untuk <strong>memindahkan seluruh progres Guest</strong> (Level, XP, Koin, Appearance, Codex, dan Badge) tanpa mengulang dari awal!</p>
      <form id="link-account-form" class="auth-form">
        <label>Email Akun Baru
          <input type="email" id="link-email" required placeholder="apprentice@eupharia.edu" />
        </label>
        <label>Password (min. 4 karakter)
          <input type="password" id="link-pass" required minlength="4" placeholder="••••••••" />
        </label>
        <div id="link-error" class="form-error"></div>
        <button type="submit" class="btn-primary">🔗 Tautkan & Simpan Progres</button>
      </form>
    </div>
  `;
}

function buildSettingsHtml() {
  const s = store.state;
  const soundOn = s?.settings?.soundEnabled ?? true;
  const voOn = s?.settings?.voiceOverEnabled ?? true;

  return `
    <div class="settings-list">
      <div class="setting-row">
        <div>
          <strong>Efek Suara & Musik Ringan</strong>
          <p>Suara tombol, penemuan clue, dan selebrasi quest.</p>
        </div>
        <button class="btn-secondary btn-sm" id="toggle-sound-btn">${soundOn ? '🔊 Aktif' : '🔇 Nonaktif'}</button>
      </div>
      <div class="setting-row">
        <div>
          <strong>Narasi Voice-Over Opening Intro</strong>
          <p>Membacakan narasi bahasa Inggris saat Opening Video diputar.</p>
        </div>
        <button class="btn-secondary btn-sm" id="toggle-vo-btn">${voOn ? '🎙 Aktif' : '🔇 Nonaktif'}</button>
      </div>
      ${
        s
          ? `
        <div class="setting-row">
          <div>
            <strong>Opening Cinematic (60 Detik)</strong>
            <p>Putar ulang video pengenalan Lima Kerajaan Eupharia kapan saja.</p>
          </div>
          <button class="btn-primary btn-sm" id="replay-intro-btn">🎬 Putar Ulang Intro</button>
        </div>
        ${
          s.player.isGuest
            ? `<div class="setting-row">
                <div>
                  <strong>Mode Guest</strong>
                  <p>Tautkan progres browser Anda ke akun agar aman.</p>
                </div>
                <button class="btn-gold btn-sm" data-switch-modal="link-account">🔗 Link Account</button>
              </div>`
            : `<div class="setting-row">
                <div>
                  <strong>Akun Aktif</strong>
                  <p>${s.player.accountEmail} (${s.player.id})</p>
                </div>
                <button class="btn-danger btn-sm" id="logout-btn">Keluar Akun</button>
              </div>`
        }
      `
          : ''
      }
    </div>
  `;
}

function buildHelpHtml() {
  return `
    <div class="help-content">
      <h4>Cara Bermain EUPHARIA</h4>
      <ol>
        <li><strong>Buat Apprentice:</strong> Kustomisasi tampilan karaktermu di <em>Create Your Apprentice</em> dan pilih nama (maks. 20 huruf/angka).</li>
        <li><strong>Jelajahi Lima Kerajaan:</strong> Pada versi MVP ini, <strong>Apothecaria (Therapeutics)</strong> dan <strong>Alchemora (Formulation)</strong> siap dimainkan, sementara Biovale, Microterra, dan Veridica dapat dilihat pratinjaunya.</li>
        <li><strong>Eksplorasi Top-Down RPG:</strong> Gerakkan karakter dengan tombol <strong>WASD / Panah</strong>, <strong>D-Pad</strong> di layar, atau cukup klik langsung lokasi bertanda bintang emas!</li>
        <li><strong>Kumpulkan Clue & Pecahkan Puzzle:</strong> Buka <em>Case Notebook</em> (Level 1) dan <em>Laboratory Notebook</em> (Level 2). Jawaban salah tidak mengulang level—gunakan <strong>Hint dari Pip</strong> lalu coba lagi!</li>
        <li><strong>Kumpulkan XP & Eupharia Coins:</strong> Naikkan level, lengkapi Codex Library, dan belanjakan Eupharia Coins di <strong>Profile / Wardrobe</strong>.</li>
      </ol>
      <div class="disclaimer-strip">
        <strong>Catatan Edukasi:</strong> ${EDUCATIONAL_DISCLAIMER}
      </div>
    </div>
  `;
}

function bindModalBodyEvents(root) {
  root.querySelectorAll('[data-switch-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.click();
      openModal(btn.getAttribute('data-switch-modal'));
    });
  });

  root.querySelectorAll('[data-inv-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.click();
      selectedInventoryId = btn.getAttribute('data-inv-item');
      renderActiveModal();
    });
  });

  root.querySelectorAll('[data-wardrobe-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.click();
      wardrobeTab = btn.getAttribute('data-wardrobe-tab');
      renderActiveModal();
    });
  });

  root.querySelectorAll('[data-wardrobe-buy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cat, id] = btn.getAttribute('data-wardrobe-buy').split('|');
      const res = store.buyAndEquipItem(cat, id);
      if (!res.ok) {
        sound.error();
        showToast(res.error, 'error');
      } else {
        sound.sparkle();
        renderActiveModal();
      }
    });
  });

  root.querySelectorAll('[data-launch-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lvl = btn.getAttribute('data-launch-level');
      sound.click();
      closeModal();
      store.navigate(lvl === '1' ? 'level-1' : 'level-2');
    });
  });

  root.querySelector('#link-account-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = root.querySelector('#link-email').value;
    const pass = root.querySelector('#link-pass').value;
    const res = store.linkGuestToAccount(email, pass);
    if (!res.ok) {
      sound.error();
      root.querySelector('#link-error').textContent = res.error;
    } else {
      sound.success();
      closeModal();
    }
  });

  root.querySelector('#toggle-sound-btn')?.addEventListener('click', () => {
    const cur = store.state?.settings?.soundEnabled ?? true;
    if (store.state) store.setSetting('soundEnabled', !cur);
    renderActiveModal();
  });

  root.querySelector('#toggle-vo-btn')?.addEventListener('click', () => {
    const cur = store.state?.settings?.voiceOverEnabled ?? true;
    if (store.state) store.setSetting('voiceOverEnabled', !cur);
    renderActiveModal();
  });

  root.querySelector('#replay-intro-btn')?.addEventListener('click', () => {
    sound.click();
    closeModal();
    store.navigate('intro', { replay: true });
  });

  root.querySelector('#logout-btn')?.addEventListener('click', () => {
    sound.click();
    closeModal();
    store.logout();
  });
}

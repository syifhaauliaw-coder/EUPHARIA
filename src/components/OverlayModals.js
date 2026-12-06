// Modal Global: Tas/Inventaris, Kodeks, Pencapaian, Profil & Lemari Busana (dengan Thumbnail Visual!), Papan Misi, Tautkan Akun, Pengaturan, Cara Bermain Singkat
import { CATALOG_ITEMS, CUSTOMIZATION_CATEGORIES, HERO_CLASSES } from '../data/catalog.js';
import { EDUCATIONAL_DISCLAIMER, LEVELS_META } from '../data/worlds.js';
import { store, showToast, xpRequiredForLevel } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG, renderOptionThumbnailSVG } from './AvatarRenderer.js';

let activeModalType = null;
let wardrobeTab = 'hero';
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
    title = '🎒 Tas & Progres Petualangan';
    wide = true;
    bodyHtml = buildInventoryHtml();
  } else if (activeModalType === 'codex') {
    title = '📖 Perpustakaan Kodeks';
    wide = true;
    bodyHtml = buildCodexHtml();
  } else if (activeModalType === 'achievements') {
    title = '🏆 Pencapaian & Lencana';
    bodyHtml = buildAchievementsHtml();
  } else if (activeModalType === 'profile') {
    title = '👑 Profil & Lemari Busana';
    wide = true;
    bodyHtml = buildProfileWardrobeHtml();
  } else if (activeModalType === 'quest-board') {
    title = '📜 Papan Misi Kerajaan';
    bodyHtml = buildQuestBoardHtml();
  } else if (activeModalType === 'link-account') {
    title = '🔗 Tautkan Progres Tamu ke Akun';
    bodyHtml = buildLinkAccountHtml();
  } else if (activeModalType === 'settings') {
    title = '⚙️ Pengaturan';
    bodyHtml = buildSettingsHtml();
  } else if (activeModalType === 'help') {
    title = '❓ Cara Bermain';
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
  if (!s) return '<p>Mulai petualangan terlebih dahulu untuk membuka Tas.</p>';
  const p = s.player;
  const reqXp = xpRequiredForLevel(p.level);
  const xpPct = Math.min(100, Math.round((p.xp / reqXp) * 100));

  const items = [
    ...s.progress.storyItems.map((it) => ({ ...it, category: 'Artefak Cerita' })),
    ...(s.progress.codexFragments > 0
      ? [
          {
            id: 'codex_fragment',
            name: `Pecahan Kodeks (×${s.progress.codexFragments})`,
            icon: '💠',
            rarity: 'rare',
            category: 'Pecahan Pengetahuan',
            desc: 'Fragmen kristal ilmu farmasi dari misi kerajaan yang berhasil dipulihkan.',
          },
        ]
      : []),
    {
      id: 'eupharia_coins_bag',
      name: `Koin Eupharia (${p.coins})`,
      icon: '🪙',
      rarity: 'common',
      category: 'Mata Uang',
      desc: 'Digunakan di Lemari Busana untuk membuka gaya rambut, warna fantasi, busana, dan aksesori.',
    },
    {
      id: 'apprentice_notebook',
      name: 'Buku Catatan Apprentice',
      icon: '📒',
      rarity: 'common',
      category: 'Perlengkapan Utama',
      desc: 'Merekam otomatis data klinis pasien di Apothecaria dan catatan laboratorium di Alchemora.',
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
          <div class="inv-coin-row">🪙 ${p.coins} Koin Eupharia</div>
        </div>
        <div class="inv-side-tabs">
          <button class="inv-tab-btn active">🎒 Tas</button>
          <button class="inv-tab-btn" data-switch-modal="codex">📖 Kodeks (${s.progress.codex.length})</button>
          <button class="inv-tab-btn" data-switch-modal="achievements">🏆 Pencapaian (${s.progress.badges.length})</button>
          <button class="inv-tab-btn" data-switch-modal="profile">👑 Profil & Busana</button>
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
        <h4>Perpustakaan Kodeks Masih Kosong</h4>
        <p>Selesaikan misi di Apothecaria dan Alchemora untuk membuka catatan ilmu Terapeutika & Formulasi.</p>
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
    { id: 'healer_initiate', name: 'Perintis Terapeutika', icon: '🌿', desc: 'Menyelesaikan Level 1: Teka-Teki Pasien Mira di Apothecaria.' },
    { id: 'formula_restorer', name: 'Pemulih Formula', icon: '⚗️', desc: 'Menyelesaikan Level 2: Formula yang Hilang di Alchemora.' },
    { id: 'fashion_apprentice', name: 'Kolektor Busana', icon: '✨', desc: 'Membuka item kustomisasi pertamamu menggunakan Koin Eupharia.' },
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
              <span class="ach-status">${has ? 'Terbuka' : 'Terkunci'}</span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function buildProfileWardrobeHtml() {
  const s = store.state;
  if (!s) return '<p>Buat karaktermu terlebih dahulu.</p>';
  const p = s.player;
  const items = CATALOG_ITEMS[wardrobeTab] || [];

  return `
    <div class="wardrobe-layout">
      <div class="wardrobe-left">
        <div class="wardrobe-preview">${renderAvatarSVG(p.appearance, 'full')}</div>
        <div class="wardrobe-identity">
          <h4>${p.name}</h4>
          <div class="player-id-badge">ID Pemain: <strong>${p.id}</strong></div>
          <div class="wardrobe-coins">🪙 Saldo: <strong>${p.coins} Koin</strong></div>
          ${
            p.isGuest
              ? `<button class="btn-secondary btn-sm" data-switch-modal="link-account">🔗 Tautkan ke Akun</button>`
              : `<div class="account-email-tag">📧 ${p.accountEmail}</div>`
          }
        </div>
      </div>

      <div class="wardrobe-right">
        <div class="cat-tabs">
          <button class="cat-tab ${wardrobeTab === 'hero' ? 'active' : ''}" data-wardrobe-tab="hero">⭐ 10 Karakter</button>
          ${CUSTOMIZATION_CATEGORIES.map(
            (c) =>
              `<button class="cat-tab ${c.id === wardrobeTab ? 'active' : ''}" data-wardrobe-tab="${c.id}">${c.icon} ${c.label}</button>`
          ).join('')}
        </div>

        <div class="wardrobe-items-grid">
          ${
            wardrobeTab === 'hero'
              ? HERO_CLASSES.map((h) => {
                  const active = (p.appearance.heroId || 'f_sorceress') === h.id && (p.appearance.outfit || 'apprentice_robe') === 'apprentice_robe';
                  return `
                    <button class="wardrobe-item ${active ? 'is-equipped' : ''}" data-wardrobe-hero="${h.id}|${h.gender}">
                      <div class="option-thumb-wrap"><img src="${h.portImg}" alt="${h.name}" class="opt-port-thumb" /></div>
                      <span class="item-label">${h.name}</span>
                      <span class="item-tag ${active ? 'tag-equipped' : 'tag-owned'}">${active ? 'Dipakai' : h.gender === 'feminine' ? '♀ Perempuan' : '♂ Laki-laki'}</span>
                    </button>
                  `;
                }).join('')
              : items
                  .map((item) => {
                    const owned = store.isItemOwned(item.category, item.id);
                    const equipped = p.appearance[item.category] === item.id;
                    const canAfford = p.coins >= item.price;
                    return `
                      <button class="wardrobe-item ${equipped ? 'is-equipped' : ''} ${!owned ? 'is-locked' : ''}"
                              data-wardrobe-buy="${item.category}|${item.id}">
                        <div class="option-thumb-wrap">${renderOptionThumbnailSVG(item.category, item.id, p.appearance)}</div>
                        <span class="item-label">${item.label}</span>
                        ${
                          equipped
                            ? `<span class="item-tag tag-equipped">Dipakai</span>`
                            : owned
                            ? `<span class="item-tag tag-owned">Dimiliki</span>`
                            : `<span class="item-tag ${canAfford ? 'tag-buyable' : 'tag-locked'}">🔒 ${item.price} 🪙</span>`
                        }
                      </button>
                    `;
                  })
                  .join('')
          }
        </div>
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
              <p>${lvl.type} — Hadiah: +${lvl.xp} XP, +${lvl.coins} Koin, ${lvl.storyItem.name}</p>
            </div>
            <button class="${canPlay ? 'btn-primary' : 'btn-disabled'}" data-launch-level="${lvl.id}" ${!canPlay ? 'disabled' : ''}>
              ${st === 'completed' ? 'Mainkan Ulang' : st === 'available' ? 'Mulai Misi ▸' : '🔒 Selesaikan Lv.1'}
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function buildLinkAccountHtml() {
  if (!store.state?.player?.isGuest) {
    return `<p>Akunmu sudah terhubung dengan <strong>${store.state?.player?.accountEmail}</strong>.</p>`;
  }
  return `
    <div class="link-account-box">
      <div class="guest-warning-banner">
        ⚠ Saat ini kamu bermain sebagai <strong>Tamu</strong>. Progres hanya tersimpan di peramban ini.
      </div>
      <p>Buat akun baru di bawah ini untuk memindahkan seluruh progres Tamu tanpa mengulang.</p>
      <form id="link-account-form" class="auth-form">
        <label>Email Akun Baru
          <input type="email" id="link-email" required placeholder="apprentice@eupharia.edu" />
        </label>
        <label>Kata Sandi (min. 4 karakter)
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
          <strong>Musik & Efek Suara</strong>
          <p>Suara tombol, penemuan berkas, dan musik pembuka.</p>
        </div>
        <button class="btn-secondary btn-sm" id="toggle-sound-btn">${soundOn ? '🔊 Aktif' : '🔇 Senyap'}</button>
      </div>
      <div class="setting-row">
        <div>
          <strong>Narasi Suara Pembuka</strong>
          <p>Membacakan narasi selama film pembuka diputar.</p>
        </div>
        <button class="btn-secondary btn-sm" id="toggle-vo-btn">${voOn ? '🎙 Aktif' : '🔇 Senyap'}</button>
      </div>
      ${
        s
          ? `
        <div class="setting-row">
          <div>
            <strong>Film Pembuka Eupharia</strong>
            <p>Putar ulang kisah Lima Kerajaan kapan saja.</p>
          </div>
          <button class="btn-primary btn-sm" id="replay-intro-btn">🎬 Putar Ulang</button>
        </div>
        ${
          s.player.isGuest
            ? `<div class="setting-row">
                <div>
                  <strong>Mode Tamu</strong>
                  <p>Simpan progres permanen ke akunmu.</p>
                </div>
                <button class="btn-gold btn-sm" data-switch-modal="link-account">🔗 Tautkan Akun</button>
              </div>`
            : `<div class="setting-row">
                <div>
                  <strong>Akun Aktif</strong>
                  <p>${s.player.accountEmail} (${s.player.id})</p>
                </div>
                <button class="btn-danger btn-sm" id="logout-btn">Keluar</button>
              </div>`
        }
      `
          : ''
      }
    </div>
  `;
}

// Bagian A.2: Cara Bermain singkat, langsung, mudah dipahami (4 kartu ringkas)
function buildHelpHtml() {
  return `
    <div class="help-simple-grid">
      <div class="help-step-card">
        <span class="help-num">1</span>
        <strong>Rancang Karakter</strong>
        <p>Pilih tampilan dan nama Apprentice milikmu.</p>
      </div>
      <div class="help-step-card">
        <span class="help-num">2</span>
        <strong>Jelajahi Kerajaan</strong>
        <p>Gerakkan karakter dengan klik, WASD, atau D-Pad untuk memeriksa ruangan dan bicara dengan tokoh.</p>
      </div>
      <div class="help-step-card">
        <span class="help-num">3</span>
        <strong>Telaah & Jawab Kasus</strong>
        <p>Kumpulkan berkas, pahami pertanyaan terlebih dahulu, lalu pilih jawaban terbaik. Salah menjawab berarti mengulang kasus dari awal.</p>
      </div>
      <div class="help-step-card">
        <span class="help-num">4</span>
        <strong>Pulihkan Pharmacrystal</strong>
        <p>Raih XP, Koin Eupharia untuk Lemari Busana, dan lengkapi Kodeks Farmasi.</p>
      </div>
    </div>
    <div class="disclaimer-strip">
      <strong>Catatan Edukasi:</strong> ${EDUCATIONAL_DISCLAIMER}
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

  root.querySelectorAll('[data-wardrobe-hero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [hid, gen] = btn.getAttribute('data-wardrobe-hero').split('|');
      sound.sparkle();
      store.selectHeroClass(hid, gen);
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

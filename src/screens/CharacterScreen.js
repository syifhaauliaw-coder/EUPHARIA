// SCR-03: Kustomisasi Karakter Sanctuary — Layout 3-Kolom AAA RPG dengan Pedestal Rune Emas (Terinspirasi 3 Gambar Referensi!)
import {
  CATALOG_ITEMS,
  CUSTOMIZATION_CATEGORIES,
  DEFAULT_APPEARANCE,
  findCatalogItem,
} from '../data/catalog.js';
import { store, createFreshSave } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG, renderOptionThumbnailSVG } from '../components/AvatarRenderer.js';

export function renderCharacterScreen(container) {
  if (!store.state) {
    store.state = createFreshSave(true, null);
  }

  let step = 'appearance';
  let leftTab = 'gender'; // 'gender' | 'outfit' | 'hairStyle' | 'hairColor'
  let rightTab = 'expression'; // 'skinTone' | 'expression' | 'accessory'

  const savedApp = store.state.player.appearance || {};
  let draft = {
    ...DEFAULT_APPEARANCE,
    ...savedApp,
    gender: savedApp.gender === 'masculine' ? 'masculine' : 'feminine',
  };
  let playerName = store.state.player.name || '';
  let nameError = '';

  const LEFT_TABS = [
    { id: 'gender', label: 'Karakter' },
    { id: 'outfit', label: 'Busana' },
    { id: 'hairStyle', label: 'Rambut' },
    { id: 'hairColor', label: 'Warna' },
  ];

  const RIGHT_TABS = [
    { id: 'expression', label: 'Ekspresi' },
    { id: 'accessory', label: 'Aksesori' },
    { id: 'skinTone', label: 'Kulit' },
  ];

  function getLockedPreviewItems() {
    const locked = [];
    for (const [cat, id] of Object.entries(draft)) {
      if (!store.isItemOwned(cat, id)) {
        const item = findCatalogItem(cat, id);
        if (item) locked.push(item);
      }
    }
    return locked;
  }

  function randomizeFree() {
    for (const cat of CUSTOMIZATION_CATEGORIES) {
      const freeList = CATALOG_ITEMS[cat.id].filter((i) => store.isItemOwned(cat.id, i.id));
      const pick = freeList[Math.floor(Math.random() * freeList.length)];
      if (pick) draft[cat.id] = pick.id;
    }
  }

  function renderOptionGrid(catId) {
    const items = CATALOG_ITEMS[catId] || [];
    return items
      .map((item) => {
        const owned = store.isItemOwned(item.category, item.id);
        const selected = draft[item.category] === item.id;
        return `
          <button class="sanctuary-opt-card ${selected ? 'is-selected' : ''} ${!owned ? 'is-locked' : ''}"
                  data-cat="${item.category}"
                  data-pick="${item.id}"
                  title="${!owned ? 'Kumpulkan Koin Eupharia untuk membuka item ini' : item.label}">
            <div class="sanctuary-thumb">
              ${renderOptionThumbnailSVG(item.category, item.id, draft)}
            </div>
            <span class="sanctuary-opt-name">${item.label}</span>
            ${
              !owned
                ? `<span class="sanctuary-lock-pill">🔒 ${item.price} 🪙</span>`
                : selected
                ? `<span class="sanctuary-active-pill">✦ Aktif</span>`
                : ''
            }
          </button>
        `;
      })
      .join('');
  }

  function render() {
    const coins = store.state.player.coins;
    const lockedSelections = getLockedPreviewItems();
    const hasLockedPreview = lockedSelections.length > 0;
    const outfitMeta = findCatalogItem('outfit', draft.outfit);

    if (step === 'appearance') {
      container.innerHTML = `
        <div class="screen-sanctuary">
          <div class="sanctuary-bg" style="background-image:url('./assets/images/char_sanctuary_bg.jpg')"></div>
          <div class="sanctuary-vignette"></div>

          <!-- Partikel Kupu-Kupu & Cahaya Magis Sanctuary -->
          <div class="ambient-particles particles-petals" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span><span></span>
          </div>

          <!-- Top Header Bar -->
          <header class="sanctuary-topbar">
            <div class="sanctuary-title-group">
              <button class="sanctuary-back-btn" id="btn-char-back" aria-label="Kembali">❮</button>
              <div>
                <h1>Karakter Baru</h1>
                <small>Kustomisasi Apprentice · Where Pharmacy Meets Play</small>
              </div>
            </div>
            <div class="sanctuary-top-right">
              <button class="btn-ghost-sm" id="btn-randomize">🎲 Acak Gaya</button>
              <span class="hud-coins-pill">🪙 ${coins} Koin</span>
            </div>
          </header>

          <!-- 3-Column AAA Fantasy RPG Sanctuary Layout -->
          <main class="sanctuary-three-col">
            <!-- Panel Kiri: Karakter, Busana, Rambut, Warna -->
            <section class="sanctuary-panel">
              <div class="sanctuary-tabs">
                ${LEFT_TABS.map(
                  (t) =>
                    `<button class="sanctuary-tab ${leftTab === t.id ? 'active' : ''}" data-ltab="${t.id}">${t.label}</button>`
                ).join('')}
              </div>
              <div class="sanctuary-grid">
                ${renderOptionGrid(leftTab)}
              </div>
            </section>

            <!-- Tengah: Live Chibi Apprentice Berdiri di Atas Pedestal Rune Emas! -->
            <section class="sanctuary-pedestal-stage">
              <div class="pedestal-magic-ring" aria-hidden="true"></div>
              <div class="pedestal-wisp wisp-left" aria-hidden="true">✦</div>
              <div class="pedestal-wisp wisp-right" aria-hidden="true">✧</div>

              <div class="sanctuary-hero-figure">
                ${renderAvatarSVG(draft, 'full', 'idle')}
              </div>

              <div class="sanctuary-pedestal-caption">
                <div class="pedestal-class-tag">✦ ${draft.gender === 'masculine' ? 'Apprentice Laki-laki' : 'Apprentice Perempuan'} · ${outfitMeta?.label || ''}</div>
                ${
                  hasLockedPreview
                    ? `<div class="pedestal-lock-warn">🔒 Item terkunci sedang dipratinjau (${lockedSelections.map((i) => i.label).join(', ')}). Pilih opsi gratis dulu!</div>`
                    : `<p>Sesuaikan karakter, busana, ekspresi, dan aksesori magismu sebelum melangkah ke Eupharia.</p>`
                }
              </div>
            </section>

            <!-- Panel Kanan: Ekspresi, Aksesori, Warna Kulit + Tombol Emas -->
            <section class="sanctuary-right-col">
              <div class="sanctuary-panel">
                <div class="sanctuary-tabs">
                  ${RIGHT_TABS.map(
                    (t) =>
                      `<button class="sanctuary-tab ${rightTab === t.id ? 'active' : ''}" data-rtab="${t.id}">${t.label}</button>`
                  ).join('')}
                </div>
                <div class="sanctuary-grid">
                  ${renderOptionGrid(rightTab)}
                </div>
              </div>

              <button class="${hasLockedPreview ? 'btn-disabled' : 'btn-sanctuary-confirm'}"
                      id="btn-next-step"
                      ${hasLockedPreview ? 'disabled' : ''}>
                ✦ Simpan & Pilih ▸
              </button>
            </section>
          </main>
        </div>
      `;

      container.querySelector('#btn-char-back')?.addEventListener('click', () => {
        sound.click();
        store.navigate('access');
      });

      container.querySelectorAll('[data-ltab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.click();
          leftTab = btn.getAttribute('data-ltab');
          render();
        });
      });

      container.querySelectorAll('[data-rtab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.click();
          rightTab = btn.getAttribute('data-rtab');
          render();
        });
      });

      container.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.sparkle();
          const cat = btn.getAttribute('data-cat');
          const id = btn.getAttribute('data-pick');
          draft[cat] = id;
          render();
        });
      });

      container.querySelector('#btn-randomize')?.addEventListener('click', () => {
        sound.sparkle();
        randomizeFree();
        render();
      });

      container.querySelector('#btn-next-step')?.addEventListener('click', () => {
        if (hasLockedPreview) return;
        sound.sparkle();
        step = 'identity';
        render();
      });
    } else {
      // Tahap 2: Nama Pemain & ID Pemain di Atas Sanctuary Pedestal
      container.innerHTML = `
        <div class="screen-sanctuary">
          <div class="sanctuary-bg" style="background-image:url('./assets/images/char_sanctuary_bg.jpg')"></div>
          <div class="sanctuary-vignette"></div>

          <header class="sanctuary-topbar">
            <div class="sanctuary-title-group">
              <button class="sanctuary-back-btn" id="btn-back-appearance" aria-label="Kembali">❮</button>
              <div>
                <h1>Identitas Apprentice</h1>
                <small>Berikan nama bagi petualangmu di dunia Eupharia</small>
              </div>
            </div>
          </header>

          <main class="sanctuary-identity-wrap">
            <div class="sanctuary-id-hero">
              <div class="pedestal-magic-ring" aria-hidden="true"></div>
              <div class="sanctuary-hero-figure">${renderAvatarSVG(draft, 'full', 'idle')}</div>
            </div>

            <form id="identity-form" class="sanctuary-panel sanctuary-id-form">
              <h2>Nama & ID Pemain</h2>
              <label>
                Nama Apprentice <small>(Maks. 20 karakter, huruf & angka)</small>
                <input type="text"
                       id="player-name-input"
                       maxlength="20"
                       value="${playerName}"
                       placeholder="Contoh: SyifaFarmasi01"
                       autocomplete="off"
                       required />
              </label>
              <div class="char-counter-light" id="name-counter">${playerName.length} / 20 karakter</div>
              ${nameError ? `<div class="form-error">${nameError}</div>` : ''}

              <div class="sanctuary-pid-box">
                <span>ID PEMAIN UNIK</span>
                <strong>${store.state.player.id}</strong>
              </div>

              <button type="submit" class="btn-sanctuary-confirm">✦ Mulai Petualangan ▸</button>
            </form>
          </main>
        </div>
      `;

      const input = container.querySelector('#player-name-input');
      const counter = container.querySelector('#name-counter');
      input?.addEventListener('input', () => {
        playerName = input.value;
        counter.textContent = `${playerName.length} / 20 karakter`;
      });

      container.querySelector('#btn-back-appearance')?.addEventListener('click', () => {
        sound.click();
        step = 'appearance';
        render();
      });

      container.querySelector('#identity-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (input.value || '').trim();
        if (!val) {
          nameError = 'Nama tidak boleh kosong.';
          sound.error();
          render();
          return;
        }
        if (!/^[a-zA-Z0-9]{1,20}$/.test(val)) {
          nameError = 'Gunakan maksimal 20 karakter (hanya huruf A–Z dan angka 0–9 tanpa spasi/simbol).';
          sound.error();
          render();
          return;
        }
        sound.fanfare();
        store.confirmCharacter(draft, val);
      });
    }
  }

  render();
}

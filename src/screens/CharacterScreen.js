// SCR-03: Kustomisasi Karakter dengan Ilustrasi Visual pada Setiap Opsi (Bagian B — 2 Gender, Live Preview, Bahasa Indonesia)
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
  let activeCategory = 'gender';
  const savedApp = store.state.player.appearance || {};
  let draft = {
    ...DEFAULT_APPEARANCE,
    ...savedApp,
    gender: savedApp.gender === 'masculine' ? 'masculine' : 'feminine',
  };
  let playerName = store.state.player.name || '';
  let nameError = '';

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

  function render() {
    const coins = store.state.player.coins;
    const lockedSelections = getLockedPreviewItems();
    const hasLockedPreview = lockedSelections.length > 0;

    if (step === 'appearance') {
      const items = CATALOG_ITEMS[activeCategory] || [];
      container.innerHTML = `
        <div class="screen-char">
          <div class="env-full-bg" style="background-image:url('./assets/images/loc_apothecary.jpg')"></div>
          <div class="env-full-scrim scrim-soft"></div>

          <div class="char-content-wrap">
            <div class="char-header">
              <div>
                <span class="char-brand">✦ EUPHARIA · WHERE PHARMACY MEETS PLAY</span>
                <h2>RANCANG APPRENTICE-MU</h2>
              </div>
              <div class="char-step-pill">Tahap 1 / 2 · Penampilan</div>
            </div>

            <div class="char-two-col">
              <!-- Kiri: Live Preview di Lingkungan Fantasi -->
              <div class="char-preview-col">
                <div class="char-preview-card">
                  <div class="preview-top-bar">
                    <span class="preview-badge">PRATINJAU LANGSUNG</span>
                    <span class="hud-coins-pill">🪙 ${coins} Koin</span>
                  </div>
                  <div class="char-avatar-stage" style="background-image:url('./assets/images/loc_apothecary.jpg')">
                    <div class="char-stage-glow"></div>
                    ${renderAvatarSVG(draft, 'full')}
                  </div>
                  ${
                    hasLockedPreview
                      ? `<div class="locked-preview-alert">
                          🔒 Mempratinjau item terkunci (${lockedSelections.map((i) => i.label).join(', ')}).
                          Kumpulkan Koin Eupharia dari misi untuk membukanya di Lemari Busana.
                        </div>`
                      : `<div class="preview-ready-note">✨ Penampilan siap digunakan untuk berpetualang!</div>`
                  }
                  <div class="preview-actions">
                    <button class="btn-secondary" id="btn-randomize">🎲 Acak Gaya</button>
                    <button class="${hasLockedPreview ? 'btn-disabled' : 'btn-gold'}"
                            id="btn-next-step"
                            ${hasLockedPreview ? 'disabled title="Pilih item gratis terlebih dahulu"' : ''}>
                      Konfirmasi Tampilan ▸
                    </button>
                  </div>
                </div>
              </div>

              <!-- Kanan: Tab Kategori & Kartu Ilustrasi Visual -->
              <div class="char-options-col">
                <div class="cat-tabs">
                  ${CUSTOMIZATION_CATEGORIES.map(
                    (c) => `
                    <button class="cat-tab ${c.id === activeCategory ? 'active' : ''}" data-cat="${c.id}">
                      ${c.icon} ${c.label}
                    </button>
                  `
                  ).join('')}
                </div>

                <div class="char-options-grid ${activeCategory === 'gender' ? 'grid-two-wide' : ''}">
                  ${items
                    .map((item) => {
                      const owned = store.isItemOwned(item.category, item.id);
                      const selected = draft[item.category] === item.id;
                      return `
                        <button class="char-option-card ${selected ? 'is-selected' : ''} ${!owned ? 'is-locked' : ''}"
                                data-pick="${item.id}"
                                title="${!owned ? 'Buka dengan Koin Eupharia di Lemari Busana' : item.label}">
                          <div class="option-thumb-wrap ${activeCategory === 'gender' ? 'thumb-large' : ''}">
                            ${renderOptionThumbnailSVG(item.category, item.id, draft)}
                          </div>
                          <span class="option-label">${item.label}${item.sublabel ? ` <small>(${item.sublabel})</small>` : ''}</span>
                          ${
                            !owned
                              ? `<span class="lock-price-badge">🔒 ${item.price} 🪙</span>`
                              : `<span class="free-badge">${selected ? '✓ Dipilih' : 'Tersedia'}</span>`
                          }
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.click();
          activeCategory = btn.getAttribute('data-cat');
          render();
        });
      });

      container.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.click();
          draft[activeCategory] = btn.getAttribute('data-pick');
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
      container.innerHTML = `
        <div class="screen-char screen-identity">
          <div class="env-full-bg" style="background-image:url('./assets/images/loc_apothecary.jpg')"></div>
          <div class="env-full-scrim scrim-soft"></div>

          <div class="char-content-wrap">
            <div class="char-header">
              <div>
                <span class="char-brand">✦ EUPHARIA · IDENTITAS APPRENTICE</span>
                <h2>NAMA PEMAIN & ID PEMAIN</h2>
              </div>
              <div class="char-step-pill">Tahap 2 / 2 · Identitas</div>
            </div>

            <div class="identity-card">
              <div class="identity-avatar">${renderAvatarSVG(draft, 'full')}</div>
              <form id="identity-form" class="identity-form">
                <label>
                  Nama Apprentice <small>(Maksimal 20 karakter, huruf & angka saja)</small>
                  <input type="text"
                         id="player-name-input"
                         maxlength="20"
                         value="${playerName}"
                         placeholder="Contoh: SyifaFarmasi01"
                         autocomplete="off"
                         required />
                </label>
                <div class="char-counter" id="name-counter">${playerName.length} / 20 karakter</div>
                ${nameError ? `<div class="form-error">${nameError}</div>` : ''}

                <div class="player-id-card">
                  <span class="pid-label">ID PEMAIN UNIK</span>
                  <div class="pid-value">${store.state.player.id}</div>
                </div>

                <div class="identity-actions">
                  <button type="button" class="btn-secondary" id="btn-back-appearance">← Ubah Tampilan</button>
                  <button type="submit" class="btn-gold btn-lg">Mulai Perjalanan ✦</button>
                </div>
              </form>
            </div>
          </div>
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

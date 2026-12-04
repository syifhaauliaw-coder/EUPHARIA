// SCR-03: Character Customization — Step 1: Create Your Apprentice, Step 2: Name & Player ID (PRD Section 5)
import {
  CATALOG_ITEMS,
  CUSTOMIZATION_CATEGORIES,
  DEFAULT_APPEARANCE,
  findCatalogItem,
} from '../data/catalog.js';
import { store, createFreshSave } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from '../components/AvatarRenderer.js';

export function renderCharacterScreen(container) {
  if (!store.state) {
    store.state = createFreshSave(true, null);
  }

  let step = 'appearance'; // 'appearance' | 'identity'
  let activeCategory = 'gender';
  let draft = { ...DEFAULT_APPEARANCE, ...(store.state.player.appearance || {}) };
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
          <div class="char-header">
            <div>
              <span class="char-brand">✦ EUPHARIA · WHERE PHARMACY MEETS PLAY</span>
              <h2>CREATE YOUR APPRENTICE</h2>
            </div>
            <div class="char-step-pill">Langkah 1 / 2 · Tampilan Karakter</div>
          </div>

          <div class="char-two-col">
            <!-- Left 40%: Live Preview -->
            <div class="char-preview-col">
              <div class="char-preview-card">
                <div class="preview-top-bar">
                  <span class="preview-badge">LIVE PREVIEW</span>
                  <span class="hud-coins-pill">🪙 ${coins} Coins</span>
                </div>
                <div class="char-avatar-stage">
                  ${renderAvatarSVG(draft, 'full')}
                </div>
                ${
                  hasLockedPreview
                    ? `<div class="locked-preview-alert">
                        🔒 Sedang mempratinjau item terkunci (${lockedSelections.map((i) => i.label).join(', ')}).
                        Kumpulkan Eupharia Coins dari quest untuk membuka item ini di Wardrobe!
                      </div>`
                    : `<div class="preview-ready-note">✨ Semua pilihan aktif siap digunakan!</div>`
                }
                <div class="preview-actions">
                  <button class="btn-secondary" id="btn-randomize">🎲 Randomize</button>
                  <button class="${hasLockedPreview ? 'btn-disabled' : 'btn-primary'}"
                          id="btn-next-step"
                          ${hasLockedPreview ? 'disabled title="Kumpulkan Eupharia Coins dari quest untuk membuka item ini"' : ''}>
                    Confirm Appearance ▸
                  </button>
                </div>
              </div>
            </div>

            <!-- Right 60%: Category Tabs & Option Cards -->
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

              <div class="char-options-grid">
                ${items
                  .map((item) => {
                    const owned = store.isItemOwned(item.category, item.id);
                    const selected = draft[item.category] === item.id;
                    return `
                      <button class="char-option-card ${selected ? 'is-selected' : ''} ${!owned ? 'is-locked' : ''}"
                              data-pick="${item.id}"
                              title="${!owned ? 'Kumpulkan Eupharia Coins dari quest untuk membuka item ini' : item.label}">
                        ${
                          item.color
                            ? `<span class="option-swatch" style="background:${item.color}"></span>`
                            : `<span class="option-icon">${item.icon || '✦'}</span>`
                        }
                        <span class="option-label">${item.label}</span>
                        ${
                          !owned
                            ? `<span class="lock-price-badge">🔒 ${item.price} 🪙</span>`
                            : `<span class="free-badge">${selected ? '✓ Dipilih' : 'Gratis'}</span>`
                        }
                      </button>
                    `;
                  })
                  .join('')}
              </div>

              <div class="char-footer-note">
                💡 Item bertanda gembok emas dapat dipratinjau di sini dan dibeli kapan saja lewat <strong>Profile / Wardrobe</strong> setelah mengumpulkan Eupharia Coins dari Level 1 & Level 2.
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
      // Step 2: Separate Name & Player ID Screen (PRD Section 5.2)
      container.innerHTML = `
        <div class="screen-char screen-identity">
          <div class="char-header">
            <div>
              <span class="char-brand">✦ EUPHARIA · APPRENTICE REGISTRY</span>
              <h2>NAMA PEMAIN & PLAYER ID</h2>
            </div>
            <div class="char-step-pill">Langkah 2 / 2 · Identitas Apprentice</div>
          </div>

          <div class="identity-card">
            <div class="identity-avatar">${renderAvatarSVG(draft, 'full')}</div>
            <form id="identity-form" class="identity-form">
              <label>
                Nama Apprentice <small>(Maksimal 20 karakter, hanya huruf dan angka)</small>
                <input type="text"
                       id="player-name-input"
                       maxlength="20"
                       value="${playerName}"
                       placeholder="Contoh: LunaPharma01"
                       autocomplete="off"
                       required />
              </label>
              <div class="char-counter" id="name-counter">${playerName.length} / 20 karakter</div>
              ${nameError ? `<div class="form-error">${nameError}</div>` : ''}

              <div class="player-id-card">
                <span class="pid-label">PLAYER ID UNIK ANDA</span>
                <div class="pid-value">${store.state.player.id}</div>
                <small>Player ID digunakan untuk fitur Add Friend & Seasonal Event pada update mendatang.</small>
              </div>

              <div class="identity-actions">
                <button type="button" class="btn-secondary" id="btn-back-appearance">← Ubah Tampilan</button>
                <button type="submit" class="btn-primary btn-lg">Confirm Character ✦</button>
              </div>
            </form>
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
          nameError = 'Gunakan maksimal 20 karakter, hanya huruf (A-Z) dan angka (0-9) tanpa spasi atau simbol.';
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

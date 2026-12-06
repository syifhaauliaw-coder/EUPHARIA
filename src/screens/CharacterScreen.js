// SCR-03: Fantasy MMORPG Character Creation Web UI (10 Kelas Karakter: 5 Perempuan + 5 Laki-laki + Stat Bars + Pedestal Rune Emas!)
import {
  CATALOG_ITEMS,
  DEFAULT_APPEARANCE,
  HERO_CLASSES,
  findCatalogItem,
  findHeroById,
} from '../data/catalog.js';
import { store, createFreshSave } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG, renderOptionThumbnailSVG } from '../components/AvatarRenderer.js';

export function renderCharacterScreen(container) {
  if (!store.state) {
    store.state = createFreshSave(true, null);
  }

  let step = 'appearance';
  let rightTab = 'accessory'; // 'accessory' | 'outfit' | 'hairColor' | 'expression'

  const savedApp = store.state.player.appearance || {};
  const initGender = savedApp.gender === 'masculine' ? 'masculine' : 'feminine';
  const initHero = findHeroById(savedApp.heroId, initGender);

  let draft = {
    ...DEFAULT_APPEARANCE,
    ...savedApp,
    gender: initHero.gender,
    heroId: initHero.id,
  };
  let playerName = store.state.player.name || '';
  let nameError = '';

  const RIGHT_TABS = [
    { id: 'accessory', label: 'Aksesori' },
    { id: 'outfit', label: 'Kostum' },
    { id: 'hairColor', label: 'Aura' },
    { id: 'expression', label: 'Ekspresi' },
  ];

  function getLockedPreviewItems() {
    const locked = [];
    for (const cat of ['outfit', 'accessory', 'hairColor', 'expression']) {
      const id = draft[cat];
      if (id && !store.isItemOwned(cat, id)) {
        const item = findCatalogItem(cat, id);
        if (item) locked.push(item);
      }
    }
    return locked;
  }

  function render() {
    const coins = store.state.player.coins;
    const activeHero = findHeroById(draft.heroId, draft.gender);
    const genderHeroes = HERO_CLASSES.filter((h) => h.gender === draft.gender);
    const lockedSelections = getLockedPreviewItems();
    const hasLockedPreview = lockedSelections.length > 0;
    const rightItems = CATALOG_ITEMS[rightTab] || [];

    if (step === 'appearance') {
      container.innerHTML = `
        <div class="screen-sanctuary">
          <div class="sanctuary-bg" style="background-image:url('./assets/images/char_sanctuary_bg.jpg')"></div>
          <div class="sanctuary-vignette"></div>

          <div class="ambient-particles particles-petals" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span><span></span>
          </div>

          <header class="sanctuary-topbar">
            <div class="sanctuary-title-group">
              <button class="sanctuary-back-btn" id="btn-char-back" aria-label="Kembali">❮</button>
              <div>
                <h1>Karakter Baru</h1>
                <small>Pilih Karakter & Kustomisasi · Where Pharmacy Meets Play</small>
              </div>
            </div>
            <div class="sanctuary-top-right">
              <span class="hud-coins-pill">🪙 ${coins} Koin</span>
            </div>
          </header>

          <main class="sanctuary-three-col">
            <!-- PANEL KIRI: Toggle Perempuan/Laki-laki + Grid 2x3 Kelas Karakter + Stat Bars -->
            <section class="sanctuary-panel sanctuary-left-panel">
              <div class="gender-pill-switch">
                <button class="gswitch-btn ${draft.gender === 'feminine' ? 'active' : ''}" data-gender="feminine">♀ Perempuan (5)</button>
                <button class="gswitch-btn ${draft.gender === 'masculine' ? 'active' : ''}" data-gender="masculine">♂ Laki-laki (5)</button>
              </div>

              <div class="hero-class-grid">
                ${genderHeroes
                  .map(
                    (h) => `
                  <button class="hero-class-card ${activeHero.id === h.id ? 'is-selected' : ''}" data-hero="${h.id}">
                    <div class="hero-card-port">
                      <img src="${h.portImg}" alt="${h.name}" />
                    </div>
                    <span>${h.shortName}</span>
                  </button>
                `
                  )
                  .join('')}
                <button class="hero-class-card hero-random-card" id="btn-random-hero" title="Acak Karakter">
                  <div class="hero-card-port random-orb">🎲</div>
                  <span>Acak</span>
                </button>
              </div>

              <!-- RPG Stat Bars sesuai Mockup UI Web Lengkap -->
              <div class="hero-stats-box">
                <div class="stat-bar-row">
                  <span>Magic Power</span>
                  <div class="stat-track"><div class="stat-fill fill-magic" style="width:${activeHero.stats.magic}%"></div></div>
                </div>
                <div class="stat-bar-row">
                  <span>Mana</span>
                  <div class="stat-track"><div class="stat-fill fill-mana" style="width:${activeHero.stats.mana}%"></div></div>
                </div>
                <div class="stat-bar-row">
                  <span>Defense</span>
                  <div class="stat-track"><div class="stat-fill fill-def" style="width:${activeHero.stats.defense}%"></div></div>
                </div>
                <div class="stat-bar-row">
                  <span>Speed</span>
                  <div class="stat-track"><div class="stat-fill fill-spd" style="width:${activeHero.stats.speed}%"></div></div>
                </div>
              </div>
            </section>

            <!-- TENGAH: Karakter Terpilih Berdiri di Pedestal Lingkaran Rune Emas -->
            <section class="sanctuary-pedestal-stage">
              <div class="pedestal-magic-ring" aria-hidden="true"></div>
              <div class="pedestal-wisp wisp-left" aria-hidden="true">✦</div>
              <div class="pedestal-wisp wisp-right" aria-hidden="true">✧</div>

              <div class="sanctuary-hero-figure">
                ${renderAvatarSVG(draft, 'full', 'idle')}
              </div>

              <div class="sanctuary-pedestal-caption">
                <div class="pedestal-class-tag">✦ ${activeHero.name} · ${activeHero.outfitLabel}</div>
                ${
                  hasLockedPreview
                    ? `<div class="pedestal-lock-warn">🔒 Item terkunci sedang dipratinjau (${lockedSelections.map((i) => i.label).join(', ')}). Pilih opsi gratis terlebih dahulu!</div>`
                    : `<p>${activeHero.desc}</p>`
                }
              </div>
            </section>

            <!-- PANEL KANAN: Aksesori, Kostum Bonus, Aura, Ekspresi + Tombol Emas Buat Karakter -->
            <section class="sanctuary-right-col">
              <div class="sanctuary-panel">
                <div class="sanctuary-tabs">
                  ${RIGHT_TABS.map(
                    (t) =>
                      `<button class="sanctuary-tab ${rightTab === t.id ? 'active' : ''}" data-rtab="${t.id}">${t.label}</button>`
                  ).join('')}
                </div>
                <div class="sanctuary-grid">
                  ${rightItems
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
                    .join('')}
                </div>
              </div>

              <button class="${hasLockedPreview ? 'btn-disabled' : 'btn-sanctuary-confirm'}"
                      id="btn-next-step"
                      ${hasLockedPreview ? 'disabled' : ''}>
                ✦ Buat Karakter ▸
              </button>
            </section>
          </main>
        </div>
      `;

      container.querySelector('#btn-char-back')?.addEventListener('click', () => {
        sound.click();
        store.navigate('access');
      });

      container.querySelectorAll('[data-gender]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = btn.getAttribute('data-gender');
          if (g === draft.gender) return;
          sound.click();
          draft.gender = g;
          draft.heroId = HERO_CLASSES.find((h) => h.gender === g).id;
          draft.outfit = 'apprentice_robe';
          render();
        });
      });

      container.querySelectorAll('[data-hero]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.sparkle();
          draft.heroId = btn.getAttribute('data-hero');
          draft.outfit = 'apprentice_robe'; // Tampilkan busana khas karakter tersebut
          render();
        });
      });

      container.querySelector('#btn-random-hero')?.addEventListener('click', () => {
        sound.sparkle();
        const pick = genderHeroes[Math.floor(Math.random() * genderHeroes.length)];
        draft.heroId = pick.id;
        draft.outfit = 'apprentice_robe';
        render();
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
          draft[btn.getAttribute('data-cat')] = btn.getAttribute('data-pick');
          render();
        });
      });

      container.querySelector('#btn-next-step')?.addEventListener('click', () => {
        if (hasLockedPreview) return;
        sound.sparkle();
        step = 'identity';
        render();
      });
    } else {
      container.innerHTML = `
        <div class="screen-sanctuary">
          <div class="sanctuary-bg" style="background-image:url('./assets/images/char_sanctuary_bg.jpg')"></div>
          <div class="sanctuary-vignette"></div>

          <header class="sanctuary-topbar">
            <div class="sanctuary-title-group">
              <button class="sanctuary-back-btn" id="btn-back-appearance" aria-label="Kembali">❮</button>
              <div>
                <h1>Identitas Apprentice</h1>
                <small>${activeHero.name} · ${activeHero.outfitLabel}</small>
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

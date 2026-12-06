// SCR-03: Layar Pemilihan Karakter Chibi Transparan (Gratis & Terkunci Koin — Tanpa Kustomisasi Tambahan)
import { DEFAULT_APPEARANCE, HERO_CLASSES, findHeroById } from '../data/catalog.js';
import { store, createFreshSave, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from '../components/AvatarRenderer.js';

export function renderCharacterScreen(container) {
  if (!store.state) {
    store.state = createFreshSave(true, null);
  }

  let step = 'select'; // 'select' | 'identity'

  const savedApp = store.state.player.appearance || DEFAULT_APPEARANCE;
  const initGender = savedApp.gender === 'masculine' ? 'masculine' : 'feminine';
  const initHero = findHeroById(savedApp.heroId, initGender);

  let draft = {
    gender: initHero.gender,
    heroId: initHero.id,
  };
  let playerName = store.state.player.name || '';
  let nameError = '';

  function render() {
    const coins = store.state.player.coins || 0;
    const activeHero = findHeroById(draft.heroId, draft.gender);
    const genderHeroes = HERO_CLASSES.filter((h) => h.gender === draft.gender);
    const isOwned = store.isCharacterOwned(activeHero.id);
    const canBuy = !isOwned && coins >= activeHero.price;

    if (step === 'select') {
      const statusBadgeHtml = activeHero.isFree
        ? `<span class="hero-status-pill is-free">✦ Karakter Gratis</span>`
        : isOwned
        ? `<span class="hero-status-pill is-owned">✓ Sudah Dimiliki</span>`
        : `<span class="hero-status-pill is-locked">🔒 Terkunci · ${activeHero.price} 🪙</span>`;

      let actionBtnHtml = '';
      if (isOwned) {
        actionBtnHtml = `
          <button class="btn-sanctuary-confirm" id="btn-next-step">
            ✦ Pilih ${activeHero.name} & Lanjutkan ▸
          </button>
        `;
      } else if (canBuy) {
        actionBtnHtml = `
          <button class="btn-sanctuary-buy" id="btn-buy-hero">
            🪙 Beli & Buka ${activeHero.name} (${activeHero.price} Koin)
          </button>
        `;
      } else {
        const kurang = activeHero.price - coins;
        actionBtnHtml = `
          <div class="hero-locked-notice">
            <button class="btn-sanctuary-locked" disabled>
              🔒 Terkunci · Butuh ${activeHero.price} Koin Eupharia
            </button>
            <p class="hero-locked-hint">
              Saldo kamu saat ini <strong>${coins} Koin</strong> (kurang ${kurang} Koin). Selesaikan misi kerajaan untuk mengumpulkan koin, atau pilih karakter <strong>Gratis</strong> untuk memulai!
            </p>
          </div>
        `;
      }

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
                <h1>Pilih Karakter Apprentice</h1>
                <small>Pilih pahlawan farmasi pilihanmu · Where Pharmacy Meets Play</small>
              </div>
            </div>
            <div class="sanctuary-top-right">
              <span class="hud-coins-pill">🪙 ${coins} Koin</span>
            </div>
          </header>

          <main class="sanctuary-two-col">
            <!-- PANEL KIRI: Toggle Gender & Daftar 6 Karakter Transparan (Gratis & Berbayar Koin) -->
            <section class="sanctuary-panel sanctuary-roster-panel">
              <div class="gender-pill-switch">
                <button class="gswitch-btn ${draft.gender === 'feminine' ? 'active' : ''}" data-gender="feminine">
                  ♀ Perempuan (6)
                </button>
                <button class="gswitch-btn ${draft.gender === 'masculine' ? 'active' : ''}" data-gender="masculine">
                  ♂ Laki-laki (6)
                </button>
              </div>

              <div class="hero-roster-grid">
                ${genderHeroes
                  .map((h) => {
                    const owned = store.isCharacterOwned(h.id);
                    const selected = activeHero.id === h.id;
                    const badgeHtml = h.isFree
                      ? `<span class="roster-price-badge badge-free">Gratis</span>`
                      : owned
                      ? `<span class="roster-price-badge badge-owned">✓ Dimiliki</span>`
                      : `<span class="roster-price-badge badge-locked">🔒 ${h.price} 🪙</span>`;
                    return `
                      <button class="hero-roster-card ${selected ? 'is-selected' : ''} ${!owned ? 'is-locked' : ''}"
                              data-hero="${h.id}"
                              title="${h.fullName}${!owned ? ` — Terkunci (${h.price} Koin)` : ' — Siap Dipilih'}">
                        ${badgeHtml}
                        <div class="hero-roster-art">
                          <img src="${h.spriteImg}" alt="${h.fullName}" draggable="false" />
                        </div>
                        <div class="hero-roster-meta">
                          <strong>${h.name}</strong>
                          <small>${h.title}</small>
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </section>

            <!-- KOLOM KANAN: Panggung Pedestal Rune Emas + Ilustrasi Transparan + Stat + Tombol Aksi -->
            <section class="sanctuary-showcase-col">
              <div class="sanctuary-pedestal-stage">
                <div class="pedestal-magic-ring" aria-hidden="true"></div>
                <div class="pedestal-wisp wisp-left" aria-hidden="true">✦</div>
                <div class="pedestal-wisp wisp-right" aria-hidden="true">✧</div>

                <div class="sanctuary-hero-figure ${!isOwned ? 'is-preview-locked' : ''}">
                  ${renderAvatarSVG(draft, 'full', 'idle')}
                  ${!isOwned ? `<div class="pedestal-lock-emblem">🔒 ${activeHero.price} Koin</div>` : ''}
                </div>
              </div>

              <div class="sanctuary-panel sanctuary-hero-detail">
                <div class="hero-detail-head">
                  <div>
                    <h2>${activeHero.name}</h2>
                    <span class="hero-detail-title">${activeHero.title}</span>
                  </div>
                  ${statusBadgeHtml}
                </div>

                <p class="hero-detail-desc">${activeHero.desc}</p>

                <div class="hero-stats-box">
                  <div class="stat-bar-row">
                    <span>Magic Power</span>
                    <div class="stat-track"><div class="stat-fill fill-magic" style="width:${activeHero.stats.magic}%"></div></div>
                    <em>${activeHero.stats.magic}</em>
                  </div>
                  <div class="stat-bar-row">
                    <span>Mana</span>
                    <div class="stat-track"><div class="stat-fill fill-mana" style="width:${activeHero.stats.mana}%"></div></div>
                    <em>${activeHero.stats.mana}</em>
                  </div>
                  <div class="stat-bar-row">
                    <span>Defense</span>
                    <div class="stat-track"><div class="stat-fill fill-def" style="width:${activeHero.stats.defense}%"></div></div>
                    <em>${activeHero.stats.defense}</em>
                  </div>
                  <div class="stat-bar-row">
                    <span>Speed</span>
                    <div class="stat-track"><div class="stat-fill fill-spd" style="width:${activeHero.stats.speed}%"></div></div>
                    <em>${activeHero.stats.speed}</em>
                  </div>
                </div>

                ${actionBtnHtml}
              </div>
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
          const firstFree = HERO_CLASSES.find((h) => h.gender === g && h.isFree) || HERO_CLASSES.find((h) => h.gender === g);
          draft.heroId = firstFree.id;
          render();
        });
      });

      container.querySelectorAll('[data-hero]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.sparkle();
          draft.heroId = btn.getAttribute('data-hero');
          render();
        });
      });

      container.querySelector('#btn-buy-hero')?.addEventListener('click', () => {
        const res = store.buyCharacter(activeHero.id);
        if (!res.ok) {
          sound.error();
          showToast(res.error, 'error');
        } else {
          render();
        }
      });

      container.querySelector('#btn-next-step')?.addEventListener('click', () => {
        if (!isOwned) return;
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
              <button class="sanctuary-back-btn" id="btn-back-select" aria-label="Kembali">❮</button>
              <div>
                <h1>Identitas Apprentice</h1>
                <small>${activeHero.fullName}</small>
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

      container.querySelector('#btn-back-select')?.addEventListener('click', () => {
        sound.click();
        step = 'select';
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

// SCR-10 & SCR-11: Hasil Misi & Pembahasan Ilmiah (Bahasa Indonesia + Latar Kerajaan)
import { EDUCATIONAL_DISCLAIMER, getWorldById } from '../data/worlds.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from '../components/AvatarRenderer.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';

export function renderLevelResultScreen(container, params = {}) {
  const result = params.result;
  if (!result) {
    store.navigate('hub');
    return;
  }

  sound.fanfare();
  const { meta, score, gainedXp, gainedCoins, leveledUp, gainedStoryItem, gainedFragments, gainedBadge, explanation } =
    result;
  const world = getWorldById(meta.worldId);
  const stars = score >= 90 ? 3 : score >= 75 ? 2 : 1;

  container.innerHTML = `
    <div class="screen-result">
      <div class="env-full-bg" style="background-image:url('${world.envImg}')"></div>
      <div class="env-full-scrim scrim-soft"></div>
      ${renderTopHud({ activeRoute: 'result' })}

      <main class="result-main">
        <div class="result-card">
          <div class="result-ribbon">✦ MISI SELESAI! ✦</div>
          <h2 class="result-title">LEVEL ${meta.number} TUNTAS — ${meta.title}</h2>
          <div class="result-stars" aria-label="${stars} dari 3 bintang">
            ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}
            <span>Skor Ketepatan: ${score} / 100</span>
          </div>

          <div class="result-hero-row">
            <div class="result-celebrate-pair">
              <div class="result-avatar">${renderAvatarSVG(store.state?.player?.appearance, 'full')}</div>
              <img src="./assets/images/pip_portrait.jpg" alt="Pip" class="result-pip" />
            </div>

            <div class="result-rewards-box">
              <h3>Hadiah & Pencapaian</h3>
              <div class="rewards-grid">
                <div class="reward-pill">
                  <span>⭐</span>
                  <div><strong>+${gainedXp} XP</strong><small>${leveledUp ? 'NAIK LEVEL! 🎉' : 'Pengalaman'}</small></div>
                </div>
                <div class="reward-pill">
                  <span>🪙</span>
                  <div><strong>+${gainedCoins} Koin</strong><small>Koin Eupharia</small></div>
                </div>
                ${
                  gainedStoryItem
                    ? `<div class="reward-pill pill-rare">
                        <span>${gainedStoryItem.icon}</span>
                        <div><strong>+1 ${gainedStoryItem.name}</strong><small>Artefak Cerita</small></div>
                      </div>`
                    : ''
                }
                ${
                  gainedFragments > 0
                    ? `<div class="reward-pill pill-rare">
                        <span>💠</span>
                        <div><strong>+${gainedFragments} Pecahan Kodeks</strong><small>Kodeks Diperbarui</small></div>
                      </div>`
                    : ''
                }
                ${
                  gainedBadge
                    ? `<div class="reward-pill pill-rare">
                        <span>${gainedBadge.icon}</span>
                        <div><strong>${gainedBadge.name}</strong><small>Lencana Baru</small></div>
                      </div>`
                    : ''
                }
              </div>
              ${
                meta.id === '1'
                  ? `<div class="unlock-banner">✨ <strong>Level 2 · Formula yang Hilang (Alchemora)</strong> kini terbuka!</div>`
                  : `<div class="unlock-banner">✨ Cahaya Apothecaria & Alchemora telah menyala kembali di The Pharmacrystal!</div>`
              }
            </div>
          </div>

          <section class="pembahasan-box">
            <h3>📘 Pembahasan Ilmiah (${meta.domain})</h3>
            <p class="pembahasan-summary">${explanation?.summary || ''}</p>
            ${
              explanation?.whyOthersWrong?.length
                ? `
                  <h4>Mengapa Opsi Lain Tidak Tepat?</h4>
                  <ul class="why-wrong-list">
                    ${explanation.whyOthersWrong
                      .map((w) => `<li><strong>${w.option}:</strong> ${w.reason}</li>`)
                      .join('')}
                  </ul>
                `
                : ''
            }
            <div class="disclaimer-strip">
              ℹ <strong>Catatan Edukasi:</strong> ${EDUCATIONAL_DISCLAIMER}
            </div>
          </section>

          <div class="result-actions">
            <button class="btn-secondary" id="res-retry">↻ Ulangi Misi</button>
            <button class="btn-secondary" id="res-back-world">🏘️ Kembali ke ${world.name}</button>
            <button class="btn-gold btn-lg" id="res-continue">
              ${meta.id === '1' ? 'Lanjut ke Alchemora (Level 2) ▸' : 'Lihat Ringkasan Petualangan ▸'}
            </button>
          </div>
        </div>
      </main>
    </div>
  `;

  bindTopHudEvents(container);

  container.querySelector('#res-retry')?.addEventListener('click', () => {
    sound.click();
    store.navigate(meta.id === '1' ? 'level-1' : 'level-2');
  });

  container.querySelector('#res-back-world')?.addEventListener('click', () => {
    sound.click();
    store.navigate('world-lobby', { worldId: meta.worldId });
  });

  container.querySelector('#res-continue')?.addEventListener('click', () => {
    sound.sparkle();
    if (meta.id === '1') {
      store.navigate('world-map', { transitionToAlchemora: true });
    } else {
      store.navigate('completion');
    }
  });
}

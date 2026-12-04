// SCR-10 & SCR-11: Quest Completed / Level Result + Pembahasan + Disclaimer (PRD Sections 3.2, 4.2, 9.3, 10.1)
import { EDUCATIONAL_DISCLAIMER } from '../data/worlds.js';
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
  const stars = score >= 90 ? 3 : score >= 75 ? 2 : 1;

  container.innerHTML = `
    <div class="screen-result">
      ${renderTopHud({ activeRoute: 'result' })}

      <main class="result-main">
        <div class="result-card">
          <div class="result-ribbon">✦ QUEST COMPLETED! ✦</div>
          <h2 class="result-title">LEVEL ${meta.number} COMPLETED — ${meta.title}</h2>
          <div class="result-stars" aria-label="${stars} dari 3 bintang">
            ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}
            <span>Skor: ${score} / 100</span>
          </div>

          <div class="result-hero-row">
            <div class="result-celebrate-pair">
              <div class="result-avatar">${renderAvatarSVG(store.state?.player?.appearance, 'full')}</div>
              <img src="./assets/images/pip_portrait.jpg" alt="Pip cheering" class="result-pip" />
            </div>

            <div class="result-rewards-box">
              <h3>Hadiah & Progres Diperoleh</h3>
              <div class="rewards-grid">
                <div class="reward-pill">
                  <span>⭐</span>
                  <div><strong>+${gainedXp} XP</strong><small>${leveledUp ? 'LEVEL UP! 🎉' : 'Experience'}</small></div>
                </div>
                <div class="reward-pill">
                  <span>🪙</span>
                  <div><strong>+${gainedCoins} Coins</strong><small>Eupharia Coins</small></div>
                </div>
                ${
                  gainedStoryItem
                    ? `<div class="reward-pill pill-rare">
                        <span>${gainedStoryItem.icon}</span>
                        <div><strong>+1 ${gainedStoryItem.name}</strong><small>Story Item</small></div>
                      </div>`
                    : ''
                }
                ${
                  gainedFragments > 0
                    ? `<div class="reward-pill pill-rare">
                        <span>💠</span>
                        <div><strong>+${gainedFragments} Codex Fragment</strong><small>Codex Diperbarui</small></div>
                      </div>`
                    : ''
                }
                ${
                  gainedBadge
                    ? `<div class="reward-pill pill-rare">
                        <span>${gainedBadge.icon}</span>
                        <div><strong>Badge: ${gainedBadge.name}</strong><small>Achievement Unlocked</small></div>
                      </div>`
                    : ''
                }
              </div>
              ${
                meta.id === '1'
                  ? `<div class="unlock-banner">✨ <strong>Level 2: The Incomplete Formula (Alchemora)</strong> telah terbuka!</div>`
                  : `<div class="unlock-banner">✨ Dua cahaya kerajaan MVP (Apothecaria & Alchemora) berhasil dipulihkan!</div>`
              }
            </div>
          </div>

          <!-- Pembahasan & Alasan Opsi Lain Kurang Tepat -->
          <section class="pembahasan-box">
            <h3>📘 Pembahasan Materi (${meta.domain})</h3>
            <p class="pembahasan-summary">${explanation?.summary || ''}</p>
            ${
              explanation?.whyOthersWrong?.length
                ? `
                  <h4>Mengapa Opsi Lain Kurang Tepat?</h4>
                  <ul class="why-wrong-list">
                    ${explanation.whyOthersWrong
                      .map((w) => `<li><strong>${w.option}:</strong> ${w.reason}</li>`)
                      .join('')}
                  </ul>
                `
                : ''
            }
            <div class="disclaimer-strip">
              ℹ <strong>Disclaimer Edukasi:</strong> ${EDUCATIONAL_DISCLAIMER}
            </div>
          </section>

          <div class="result-actions">
            <button class="btn-secondary" id="res-retry">↻ Retry Quest</button>
            <button class="btn-secondary" id="res-back-world">🏘️ Back to World</button>
            <button class="btn-primary btn-lg" id="res-continue">
              ${meta.id === '1' ? 'Continue to Level 2 (Alchemora) ▸' : 'Lihat Ringkasan Petualangan ▸'}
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
      // PRD Section 8.1: Transition through World Map with glowing path to Alchemora!
      store.navigate('world-map', { transitionToAlchemora: true });
    } else {
      store.navigate('completion');
    }
  });
}

// Mesin Dialog Cerita (Bahasa Indonesia, Tanpa Istilah NPC)
import { CHARACTER_PORTRAITS } from '../data/catalog.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from './AvatarRenderer.js';

export function mountDialogue(container, lines, { onComplete, onChoice } = {}) {
  let index = 0;

  function renderLine() {
    const line = lines[index];
    if (!line) {
      if (onComplete) onComplete();
      return;
    }

    const isApprentice = line.speaker === 'apprentice';
    const tokoh = CHARACTER_PORTRAITS[line.speaker];
    const speakerName = isApprentice
      ? store.state?.player?.name || 'Apprentice'
      : tokoh?.name || line.speaker;
    const speakerRole = isApprentice ? 'Apprentice' : tokoh?.role || '';

    const portraitHtml = isApprentice
      ? `<div class="dialogue-portrait portrait-apprentice">${renderAvatarSVG(store.state?.player?.appearance, 'portrait')}</div>`
      : tokoh
      ? `<div class="dialogue-portrait" style="border-color:${tokoh.accent}"><img src="${tokoh.img}" alt="${tokoh.name}" /></div>`
      : '';

    const choicesHtml = line.choices
      ? `<div class="dialogue-choices">
          ${line.choices
            .map(
              (c) => `<button class="dialogue-choice-btn" data-choice="${c.id}">✦ ${c.label}</button>`
            )
            .join('')}
        </div>`
      : '';

    container.innerHTML = `
      <div class="dialogue-overlay">
        <div class="dialogue-stage">
          <div class="dialogue-left">
            ${portraitHtml}
            <div class="dialogue-box">
              <div class="dialogue-header">
                <span class="dialogue-name">${speakerName}</span>
                ${speakerRole ? `<span class="dialogue-role">${speakerRole}</span>` : ''}
                <span class="dialogue-counter">${index + 1} / ${lines.length}</span>
              </div>
              <p class="dialogue-text">${line.text}</p>
              ${
                !line.choices
                  ? `<div class="dialogue-footer">
                      <button class="btn-dialogue-next" id="dlg-next-btn">
                        ${index < lines.length - 1 ? 'Lanjut ▸' : 'Tutup ✦'}
                      </button>
                    </div>`
                  : ''
              }
            </div>
          </div>
          ${choicesHtml}
        </div>
      </div>
    `;

    if (line.choices) {
      container.querySelectorAll('[data-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.click();
          const cid = btn.getAttribute('data-choice');
          if (onChoice) {
            onChoice(cid);
          } else {
            index += 1;
            renderLine();
          }
        });
      });
    } else {
      container.querySelector('#dlg-next-btn')?.addEventListener('click', () => {
        sound.click();
        index += 1;
        renderLine();
      });
    }
  }

  renderLine();
}

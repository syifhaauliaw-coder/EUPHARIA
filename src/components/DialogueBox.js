// Story & Dialogue Engine (PRD Section 4.2 & 7/8 Scripts)
import { NPC_PORTRAITS } from '../data/catalog.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderAvatarSVG } from './AvatarRenderer.js';

/**
 * Mounts an interactive Story Dialogue sequence into `container`.
 * @param {HTMLElement} container
 * @param {Array<{speaker:string, text:string, choices?:Array<{id:string, label:string}>}>} lines
 * @param {{ onComplete?: () => void, onChoice?: (choiceId:string) => void }} callbacks
 */
export function mountDialogue(container, lines, { onComplete, onChoice } = {}) {
  let index = 0;

  function renderLine() {
    const line = lines[index];
    if (!line) {
      if (onComplete) onComplete();
      return;
    }

    const isApprentice = line.speaker === 'apprentice';
    const npc = NPC_PORTRAITS[line.speaker];
    const speakerName = isApprentice
      ? store.state?.player?.name || 'The Apprentice'
      : npc?.name || line.speaker;
    const speakerRole = isApprentice ? 'Apprentice' : npc?.role || '';

    const portraitHtml = isApprentice
      ? `<div class="dialogue-portrait portrait-apprentice">${renderAvatarSVG(store.state?.player?.appearance, 'portrait')}</div>`
      : npc
      ? `<div class="dialogue-portrait" style="border-color:${npc.accent}"><img src="${npc.img}" alt="${npc.name}" /></div>`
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
                        ${index < lines.length - 1 ? 'Lanjut ▸' : 'Selesai ✦'}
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
      const nextBtn = container.querySelector('#dlg-next-btn');
      nextBtn?.addEventListener('click', () => {
        sound.click();
        index += 1;
        renderLine();
      });
    }
  }

  renderLine();
}

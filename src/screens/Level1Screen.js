// SCR-09 Gameplay Level 1: Eksplorasi 3 Ruangan Nyata di Apothecaria + Pilihan Terapi Tanpa Deskripsi Obat (Bagian C, F, G, H)
import { LEVEL_1_CONTENT } from '../data/level1Content.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderLevel1Screen(container) {
  let stage = 'arrival';
  // 'arrival' -> 'explore_town' -> 'aurelia_dlg' -> 'clinic_dlg' -> 'explore_rooms' -> 'case_step' -> 'complete_dlg'

  let currentRoomId = 'consultation_room';
  const collectedClues = new Set();
  let stepIdx = 0;
  let subPhase = 'question'; // 'question' | 'answer'
  let notebookOpen = false;
  let activeClueModal = null;
  let mistakes = 0;
  let answerResult = null;
  let cleanupExplorer = null;

  sound.startAmbient('apothecaria');

  function clearExplorer() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
  }

  function renderNotebookDrawer() {
    if (!notebookOpen) return '';
    return `
      <div class="notebook-backdrop" id="nb-backdrop">
        <aside class="notebook-drawer">
          <div class="notebook-header">
            <h3>📒 Catatan Kasus — Mira</h3>
            <button class="modal-close-btn" id="nb-close">✕</button>
          </div>
          <div class="notebook-body">
            <div class="patient-chip">
              <img src="./assets/images/mira_portrait.jpg" alt="Mira" />
              <div>
                <strong>Pasien: Mira (28 th)</strong>
                <small>${collectedClues.size} / 3 Ruangan Diperiksa</small>
              </div>
            </div>
            ${LEVEL_1_CONTENT.rooms
              .map((r) => {
                const has = collectedClues.has(r.clueId);
                return `
                  <div class="nb-entry ${has ? 'is-collected' : 'is-locked'}">
                    <div class="nb-entry-top">
                      <span>${r.icon} ${r.notebookField}</span>
                      <span class="nb-status">${has ? '✓ Tercatat' : '🔒 Belum Diperiksa'}</span>
                    </div>
                    ${
                      has
                        ? `<p><strong>${r.summary}</strong></p><p class="nb-detail">${r.detail}</p>`
                        : `<p class="nb-locked-text">Masuk ke <em>${r.name}</em> untuk memeriksa berkas.</p>`
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </aside>
      </div>
    `;
  }

  function render() {
    clearExplorer();

    container.innerHTML = `
      <div class="screen-gameplay-full theme-apothecaria">
        ${renderTopHud({
          activeRoute: 'gameplay',
          extraRightHtml: `
            <button class="hud-action-pill" id="btn-open-notebook">📒 Catatan (${collectedClues.size}/3)</button>
            <button class="hud-icon-btn" id="gp-exit-world" title="Kembali ke Kota Apothecaria">🏘️</button>
          `,
        })}

        <main class="gameplay-stage-full" id="gp-stage"></main>
        <div id="gp-dialogue-layer"></div>
        ${renderNotebookDrawer()}
        <div id="clue-modal-layer"></div>
      </div>
    `;

    bindTopHudEvents(container);

    container.querySelector('#btn-open-notebook')?.addEventListener('click', () => {
      sound.click();
      notebookOpen = true;
      render();
    });
    container.querySelector('#nb-close')?.addEventListener('click', () => {
      sound.click();
      notebookOpen = false;
      render();
    });
    container.querySelector('#nb-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'nb-backdrop') {
        notebookOpen = false;
        render();
      }
    });
    container.querySelector('#gp-exit-world')?.addEventListener('click', () => {
      sound.click();
      clearExplorer();
      store.navigate('world-lobby', { worldId: 'apothecaria' });
    });

    const stageEl = container.querySelector('#gp-stage');
    const dlgEl = container.querySelector('#gp-dialogue-layer');

    if (stage === 'arrival') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.town, 'Gerbang Kerajaan Apothecaria');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.arrivalDialogue, {
        onComplete: () => {
          stage = 'explore_town';
          render();
        },
      });
    } else if (stage === 'explore_town') {
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'apothecaria',
        bgImage: LEVEL_1_CONTENT.environments.town,
        title: 'Kota Apothecaria',
        questObjective: 'Masuk ke Apotek Kerajaan dan temui Aurelia',
        startPos: { x: 50, y: 78 },
        hotspots: [
          {
            id: 'royal_apothecary',
            label: 'Apotek Kerajaan',
            icon: '🏛️',
            kind: 'door',
            x: 34,
            y: 48,
            active: true,
            actionLabel: 'Masuk Apotek Kerajaan',
            onInteract: () => {
              stage = 'aurelia_dlg';
              render();
            },
          },
          {
            id: 'aurelia_greet',
            label: 'Aurelia',
            kind: 'character',
            charId: 'aurelia',
            x: 64,
            y: 56,
            active: true,
            actionLabel: 'Bicara dengan Aurelia',
            onInteract: () => {
              stage = 'aurelia_dlg';
              render();
            },
          },
        ],
      });
    } else if (stage === 'aurelia_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.apothecary, 'Apotek Kerajaan — Ruang Aurelia');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.aureliaDialogue, {
        onChoice: (choiceId) => {
          if (choiceId === 'more') {
            mountDialogue(dlgEl, LEVEL_1_CONTENT.aureliaExtraInfo, {
              onComplete: () => {
                stage = 'clinic_dlg';
                render();
              },
            });
          } else {
            stage = 'clinic_dlg';
            render();
          }
        },
      });
    } else if (stage === 'clinic_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.clinic, 'Klinik Penyembuhan — Ruang Konsultasi');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.clinicDialogue, {
        onComplete: () => {
          currentRoomId = 'consultation_room';
          stage = 'explore_rooms';
          render();
        },
      });
    } else if (stage === 'explore_rooms') {
      const room = LEVEL_1_CONTENT.rooms.find((r) => r.id === currentRoomId) || LEVEL_1_CONTENT.rooms[0];
      const allFound = collectedClues.size === LEVEL_1_CONTENT.rooms.length;
      const roomDone = collectedClues.has(room.clueId);

      const hotspots = [
        {
          id: room.clueId,
          label: room.objectLabel,
          icon: room.icon,
          kind: 'object',
          x: room.objectPos.x,
          y: room.objectPos.y,
          active: !roomDone,
          completed: roomDone,
          actionLabel: `Periksa ${room.objectLabel}`,
          onInteract: () => {
            activeClueModal = room;
            render();
          },
        },
        ...room.doors.map((d) => {
          const targetRoom = LEVEL_1_CONTENT.rooms.find((r) => r.id === d.target);
          const targetNeedsClue = targetRoom && !collectedClues.has(targetRoom.clueId);
          return {
            id: `door_${d.target}`,
            label: d.label,
            kind: 'door',
            x: d.x,
            y: d.y,
            active: targetNeedsClue,
            actionLabel: d.label,
            onInteract: () => {
              currentRoomId = d.target;
              render();
            },
          };
        }),
      ];

      if (room.npcPresent) {
        hotspots.push({
          id: `char_${room.npcPresent.id}`,
          label: room.npcPresent.label,
          kind: 'character',
          charId: room.npcPresent.id,
          x: room.npcPresent.x,
          y: room.npcPresent.y,
          active: false,
          actionLabel: `Tanya ${room.npcPresent.label}`,
          onInteract: () => {
            showToast('dr. Alden: "Periksa ketiga ruangan lalu temui Aurelia untuk menyusun terapi Mira."', 'info');
          },
        });
      }

      if (allFound) {
        hotspots.push({
          id: 'meet_aurelia_decide',
          label: 'Aurelia (Tentukan Terapi)',
          kind: 'character',
          charId: 'aurelia',
          x: 50,
          y: 44,
          active: true,
          actionLabel: 'Diskusi Terapi dengan Aurelia',
          onInteract: () => {
            stepIdx = 0;
            subPhase = 'question';
            answerResult = null;
            stage = 'case_step';
            render();
          },
        });
      }

      const roomNavPills = `
        <div class="room-quick-switcher">
          ${LEVEL_1_CONTENT.rooms
            .map((r) => {
              const done = collectedClues.has(r.clueId);
              return `<button class="rqs-pill ${r.id === currentRoomId ? 'is-here' : ''} ${done ? 'is-done' : ''}" data-jump-room="${r.id}">
                ${done ? '✓' : r.icon} ${r.name}
              </button>`;
            })
            .join('')}
          ${allFound ? `<button class="btn-gold btn-sm" id="btn-go-aurelia">✦ Temui Aurelia ▸</button>` : ''}
        </div>
      `;

      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'clinic',
        bgImage: room.bg,
        title: room.name,
        questObjective: allFound
          ? 'Ketiga berkas lengkap! Hampiri Aurelia untuk menentukan terapi Mira'
          : roomDone
          ? 'Berkas ruangan ini sudah dicatat. Masuk ke ruangan lain melalui pintu!'
          : `Periksa ${room.objectLabel} di ruangan ini (${collectedClues.size}/3)`,
        startPos: { x: 50, y: 78 },
        hotspots,
        extraBottomHtml: roomNavPills,
      });

      stageEl.querySelectorAll('[data-jump-room]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.door();
          currentRoomId = btn.getAttribute('data-jump-room');
          render();
        });
      });

      stageEl.querySelector('#btn-go-aurelia')?.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.sparkle();
        stepIdx = 0;
        subPhase = 'question';
        answerResult = null;
        stage = 'case_step';
        render();
      });
    } else if (stage === 'case_step') {
      renderCaseStep(stageEl, LEVEL_1_CONTENT.steps[stepIdx]);
    } else if (stage === 'complete_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.apothecary, 'Cahaya Apothecaria Pulih!', true);
      mountDialogue(dlgEl, LEVEL_1_CONTENT.completionDialogue, {
        onComplete: () => {
          const score = Math.max(70, 100 - mistakes * 8);
          const result = store.completeLevel('1', score, LEVEL_1_CONTENT.explanation);
          store.navigate('result', { result });
        },
      });
    }

    if (activeClueModal) {
      mountCluePopup(container.querySelector('#clue-modal-layer'), activeClueModal);
    }
  }

  function renderCaseStep(stageEl, step) {
    if (subPhase === 'question') {
      stageEl.innerHTML = `
        <div class="env-fullscreen-stage" style="background-image:url('${step.bg}')">
          <div class="env-stage-scrim"></div>
          <div class="question-brief-card fade-in-up">
            <div class="step-pill-row">
              <span class="badge-pill">${step.badge}</span>
              <span class="phase-indicator">Pahami Pertanyaan</span>
            </div>
            <h2>${step.questionTitle}</h2>
            <p class="question-context">${step.questionContext}</p>
            <div class="question-callout">
              <span class="q-mark">?</span>
              <p>${step.questionPrompt}</p>
            </div>
            <div class="question-brief-actions">
              <button class="btn-secondary" id="btn-review-nb">📒 Buka Catatan Kasus</button>
              <button class="btn-gold btn-lg" id="btn-proceed-answer">Pilih Jawaban ▸</button>
            </div>
          </div>
        </div>
      `;

      stageEl.querySelector('#btn-review-nb')?.addEventListener('click', () => {
        sound.click();
        notebookOpen = true;
        render();
      });
      stageEl.querySelector('#btn-proceed-answer')?.addEventListener('click', () => {
        sound.sparkle();
        subPhase = 'answer';
        answerResult = null;
        render();
      });
    } else {
      const solved = answerResult?.ok;
      stageEl.innerHTML = `
        <div class="env-fullscreen-stage" style="background-image:url('${step.bg}')">
          <div class="env-stage-scrim"></div>
          <div class="puzzle-panel fade-in-up">
            <div class="step-pill-row">
              <span class="badge-pill">${step.badge}</span>
              ${!solved ? `<button class="btn-secondary btn-sm" id="btn-back-q">← Baca Pertanyaan</button>` : ''}
            </div>
            <h2 class="puzzle-clean-title">${step.answerHeader}</h2>

            ${
              step.isProductCards
                ? `
                  <!-- BAGIAN F: HANYA Nama Produk & Zat Aktif, TANPA Deskripsi Obat! -->
                  <div class="apothecary-shelf-grid">
                    ${step.options
                      .map(
                        (opt) => `
                      <button class="medicine-vial-btn" data-ans="${opt.id}" ${solved ? 'disabled' : ''}>
                        <span class="vial-emblem">💊</span>
                        <strong class="vial-name">${opt.name}</strong>
                        <span class="vial-ing">${opt.activeIngredient}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                `
                : `
                  <div class="puzzle-options-list">
                    ${step.options
                      .map(
                        (opt) => `
                      <button class="puzzle-option-btn" data-ans="${opt.id}" ${solved ? 'disabled' : ''}>
                        <span class="opt-bullet">✦</span>
                        <span>${opt.label}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                `
            }

            ${
              answerResult
                ? `<div class="puzzle-feedback ${answerResult.ok ? 'fb-ok' : 'fb-err'}">
                    <strong>${answerResult.ok ? '✓ Keputusan Tepat!' : '⚠ Pilihan Belum Tepat'}</strong>
                    <p>${answerResult.feedback}</p>
                    <div class="fb-action-row">
                      ${
                        answerResult.ok
                          ? `<button class="btn-gold btn-lg" id="btn-next-step">
                              ${stepIdx < LEVEL_1_CONTENT.steps.length - 1 ? 'Lanjut ke Tahap Berikutnya ▸' : 'Selesaikan Misi ✦'}
                            </button>`
                          : `<button class="btn-secondary" id="btn-open-nb-err">📒 Cek Catatan Kasus</button>`
                      }
                    </div>
                  </div>`
                : ''
            }
          </div>
        </div>
      `;

      stageEl.querySelector('#btn-back-q')?.addEventListener('click', () => {
        sound.click();
        subPhase = 'question';
        render();
      });

      stageEl.querySelector('#btn-open-nb-err')?.addEventListener('click', () => {
        sound.click();
        notebookOpen = true;
        render();
      });

      stageEl.querySelectorAll('[data-ans]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (solved) return;
          const id = btn.getAttribute('data-ans');
          const opt = step.options.find((o) => o.id === id);
          if (!opt) return;
          if (opt.isCorrect) {
            sound.success();
            answerResult = { ok: true, feedback: opt.feedback };
          } else {
            sound.error();
            mistakes += 1;
            answerResult = { ok: false, feedback: opt.feedback };
          }
          render();
        });
      });

      stageEl.querySelector('#btn-next-step')?.addEventListener('click', () => {
        sound.sparkle();
        answerResult = null;
        if (stepIdx < LEVEL_1_CONTENT.steps.length - 1) {
          stepIdx += 1;
          subPhase = 'question';
        } else {
          stage = 'complete_dlg';
        }
        render();
      });
    }
  }

  function mountCluePopup(layer, room) {
    const already = collectedClues.has(room.clueId);
    layer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <h3>${room.icon} ${room.name} — ${room.title}</h3>
            <button class="modal-close-btn" id="clue-close">✕</button>
          </div>
          <div class="modal-body">
            <div class="clue-paper-box">
              <span class="badge-pill">${room.notebookField}</span>
              <h4>${room.summary}</h4>
              <p>${room.detail}</p>
            </div>
            <div class="pip-mini-quote">
              <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
              <p>"${room.pipComment}"</p>
            </div>
            <div class="clue-modal-actions">
              <button class="btn-gold btn-lg" id="btn-collect-clue">
                ${already ? '✓ Tersimpan di Catatan Kasus' : '✦ Simpan ke Catatan Kasus'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    layer.querySelector('#clue-close')?.addEventListener('click', () => {
      activeClueModal = null;
      render();
    });

    layer.querySelector('#btn-collect-clue')?.addEventListener('click', () => {
      if (!already) {
        collectedClues.add(room.clueId);
        sound.clue();
        showToast(room.systemNotice, 'success');
      } else {
        sound.click();
      }
      activeClueModal = null;
      render();
    });
  }

  render();
  return clearExplorer;
}

function buildVisualScene(bgUrl, locationLabel, restored = false) {
  return `
    <div class="full-visual-scene full-bleed-scene ${restored ? 'is-world-restored' : ''}" style="background-image:url('${bgUrl}')">
      ${restored ? `<div class="restored-sunbeams" aria-hidden="true"></div>` : ''}
      <div class="scene-location-ribbon">📍 ${locationLabel}</div>
    </div>
  `;
}

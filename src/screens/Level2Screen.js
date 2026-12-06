// SCR-09 Gameplay Level 2: Eksplorasi 3 Ruangan Laboratorium Alchemora + Kuali Interaktif + Percobaan Ulang Fleksibel (Bagian C, E, G, H)
import { LEVEL_2_CONTENT } from '../data/level2Content.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderLevel2Screen(container) {
  let stage = 'arrival';
  // 'arrival' -> 'exterior' -> 'elara_dlg' -> 'explore_rooms' -> 'puzzleA' -> 'puzzleB' -> 'puzzleC' -> 'puzzleD' -> 'complete_dlg'

  let currentRoomId = 'ingredient_storage';
  const collectedNotes = new Set();
  const unlockedCodePieces = { A: null, B: null, C: null };
  let subPhase = 'question';
  let notebookOpen = false;
  let activeNoteModal = null;
  let mistakes = 0;
  let stageFeedback = null;
  let cauldronBrewAnim = false;
  let cleanupExplorer = null;

  // Puzzle A state
  let selectedFuncId = null;
  const matchedPairs = new Set();
  const shuffledDescs = [...LEVEL_2_CONTENT.puzzleA.pairs].sort((a, b) => a.desc.localeCompare(b.desc));

  // Puzzle B (Kuali Formulasi) state — fleksibel, bisa pilih ulang kapan saja!
  const selectedIngredients = new Set();

  // Puzzle C state
  let stepOrderIds = [...LEVEL_2_CONTENT.puzzleC.initialShuffledIds];

  // Puzzle D state
  let lockDigits = ['0', '0', '0'];

  sound.startAmbient('alchemora');

  function clearAsync() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
  }

  function renderLabNotebookDrawer() {
    if (!notebookOpen) return '';
    return `
      <div class="notebook-backdrop" id="nb-backdrop">
        <aside class="notebook-drawer">
          <div class="notebook-header">
            <h3>🧪 Catatan Laboratorium Alchemora</h3>
            <button class="modal-close-btn" id="nb-close">✕</button>
          </div>
          <div class="notebook-body">
            <div class="code-clues-strip">
              <strong>Angka Kunci Lemari Formula:</strong>
              <div class="code-chips">
                <span class="code-chip ${unlockedCodePieces.A ? 'is-found' : ''}">1: ${unlockedCodePieces.A || '?'}</span>
                <span class="code-chip ${unlockedCodePieces.B ? 'is-found' : ''}">2: ${unlockedCodePieces.B || '?'}</span>
                <span class="code-chip ${unlockedCodePieces.C ? 'is-found' : ''}">3: ${unlockedCodePieces.C || '?'}</span>
              </div>
            </div>

            ${LEVEL_2_CONTENT.rooms
              .map((r) => {
                const has = collectedNotes.has(r.noteId);
                return `
                  <div class="nb-entry ${has ? 'is-collected' : 'is-locked'}">
                    <div class="nb-entry-top">
                      <span>${r.icon} ${r.notebookField}</span>
                      <span class="nb-status">${has ? '✓ Tercatat' : '🔒 Belum Diperiksa'}</span>
                    </div>
                    ${
                      has
                        ? `<p><strong>${r.summary}</strong></p><p class="nb-detail">${r.detail}</p>`
                        : `<p class="nb-locked-text">Masuki <em>${r.name}</em> untuk membaca berkas.</p>`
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
    clearAsync();

    container.innerHTML = `
      <div class="screen-gameplay-full theme-alchemora ${stage === 'puzzleB' || stage === 'puzzleD' ? 'is-alchemy-dark' : ''}">
        ${renderTopHud({
          activeRoute: 'gameplay',
          extraRightHtml: `
            <button class="hud-action-pill" id="btn-open-notebook">🧪 Catatan Lab (${collectedNotes.size}/3)</button>
            <button class="hud-icon-btn" id="gp-exit-world" title="Kembali ke Alchemora">🏘️</button>
          `,
        })}

        <main class="gameplay-stage-full" id="gp-stage"></main>
        <div id="gp-dialogue-layer"></div>
        ${renderLabNotebookDrawer()}
        <div id="note-modal-layer"></div>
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
      clearAsync();
      store.navigate('world-lobby', { worldId: 'alchemora' });
    });

    const stageEl = container.querySelector('#gp-stage');
    const dlgEl = container.querySelector('#gp-dialogue-layer');

    if (stage === 'arrival') {
      stageEl.innerHTML = buildVisualScene(LEVEL_2_CONTENT.environments.kingdom, 'Gerbang Kerajaan Alchemora');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.arrivalDialogue, {
        onComplete: () => {
          stage = 'exterior';
          render();
        },
      });
    } else if (stage === 'exterior') {
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'alchemora',
        bgImage: LEVEL_2_CONTENT.environments.kingdom,
        title: 'Halaman Laboratorium Agung Alchemora',
        questObjective: 'Masuk melalui pintu Laboratorium Agung untuk menemui Elara',
        startPos: { x: 50, y: 78 },
        hotspots: [
          {
            id: 'lab_door',
            label: 'Pintu Laboratorium Agung',
            kind: 'door',
            x: 50,
            y: 44,
            active: true,
            actionLabel: 'Masuk Laboratorium Agung',
            onInteract: () => {
              stage = 'elara_dlg';
              render();
            },
          },
        ],
      });
    } else if (stage === 'elara_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_2_CONTENT.environments.storage, 'Laboratorium Agung Alchemora');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.elaraDialogue, {
        onComplete: () => {
          currentRoomId = 'ingredient_storage';
          stage = 'explore_rooms';
          render();
        },
      });
    } else if (stage === 'explore_rooms') {
      const room = LEVEL_2_CONTENT.rooms.find((r) => r.id === currentRoomId) || LEVEL_2_CONTENT.rooms[0];
      const allFound = collectedNotes.size === LEVEL_2_CONTENT.rooms.length;
      const roomDone = collectedNotes.has(room.noteId);

      const hotspots = [
        {
          id: room.noteId,
          label: room.objectLabel,
          icon: room.icon,
          kind: 'object',
          x: room.objectPos.x,
          y: room.objectPos.y,
          active: !roomDone,
          completed: roomDone,
          actionLabel: `Periksa ${room.objectLabel}`,
          onInteract: () => {
            activeNoteModal = room;
            render();
          },
        },
        ...room.doors.map((d) => {
          const targetRoom = LEVEL_2_CONTENT.rooms.find((r) => r.id === d.target);
          const targetNeeds = targetRoom && !collectedNotes.has(targetRoom.noteId);
          return {
            id: `door_${d.target}`,
            label: d.label,
            kind: 'door',
            x: d.x,
            y: d.y,
            active: targetNeeds,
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
          actionLabel: `Bicara dengan ${room.npcPresent.label}`,
          onInteract: () => {
            showToast(`${room.npcPresent.label}: "Periksa ketiga ruangan lab agar kamu siap meracik di Kuali Formulasi!"`, 'info');
          },
        });
      }

      if (allFound) {
        hotspots.push({
          id: 'start_lab_exp',
          label: 'Elara (Mulai Formulasi)',
          kind: 'character',
          charId: 'elara',
          x: 50,
          y: 44,
          active: true,
          actionLabel: 'Mulai Eksperimen Formulasi',
          onInteract: () => {
            subPhase = 'question';
            stageFeedback = null;
            stage = 'puzzleA';
            render();
          },
        });
      }

      const roomNavPills = `
        <div class="room-quick-switcher">
          ${LEVEL_2_CONTENT.rooms
            .map((r) => {
              const done = collectedNotes.has(r.noteId);
              return `<button class="rqs-pill ${r.id === currentRoomId ? 'is-here' : ''} ${done ? 'is-done' : ''}" data-jump-room="${r.id}">
                ${done ? '✓' : r.icon} ${r.name}
              </button>`;
            })
            .join('')}
          ${allFound ? `<button class="btn-gold btn-sm" id="btn-start-exp">⚗️ Mulai Formulasi ▸</button>` : ''}
        </div>
      `;

      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'lab',
        bgImage: room.bg,
        title: room.name,
        questObjective: allFound
          ? 'Ketiga berkas lab lengkap! Hampiri Elara untuk memulai eksperimen formulasi'
          : roomDone
          ? 'Berkas ruangan ini tercatat. Pindah ke ruangan lab lain lewat pintu!'
          : `Periksa ${room.objectLabel} di ruangan ini (${collectedNotes.size}/3)`,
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

      stageEl.querySelector('#btn-start-exp')?.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.sparkle();
        subPhase = 'question';
        stageFeedback = null;
        stage = 'puzzleA';
        render();
      });
    } else if (stage === 'puzzleA') {
      if (subPhase === 'question') renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleA);
      else renderPuzzleA(stageEl);
    } else if (stage === 'puzzleB') {
      if (subPhase === 'question') renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleB);
      else renderPuzzleBCauldron(stageEl);
    } else if (stage === 'puzzleC') {
      if (subPhase === 'question') renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleC);
      else renderPuzzleCSequence(stageEl);
    } else if (stage === 'puzzleD') {
      if (subPhase === 'question') renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleD);
      else renderPuzzleDLock(stageEl);
    } else if (stage === 'complete_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_2_CONTENT.environments.alchemyLab, 'Cahaya Alchemora Pulih!', true);
      mountDialogue(dlgEl, LEVEL_2_CONTENT.completionDialogue, {
        onComplete: () => {
          const score = Math.max(70, 100 - mistakes * 6);
          const result = store.completeLevel('2', score, LEVEL_2_CONTENT.explanation);
          store.navigate('result', { result });
        },
      });
    }

    if (activeNoteModal) {
      mountNotePopup(container.querySelector('#note-modal-layer'), activeNoteModal);
    }
  }

  function renderQuestionBrief(stageEl, p) {
    stageEl.innerHTML = `
      <div class="env-fullscreen-stage" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="question-brief-card fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge}</span>
            <span class="phase-indicator">Pahami Tantangan</span>
          </div>
          <h2>${p.questionTitle}</h2>
          <p class="question-context">${p.questionContext}</p>
          <div class="question-callout">
            <span class="q-mark">?</span>
            <p>${p.questionPrompt}</p>
          </div>
          <div class="question-brief-actions">
            <button class="btn-secondary" id="btn-review-lab-nb">🧪 Buka Catatan Lab</button>
            <button class="btn-gold btn-lg" id="btn-open-answer">Mulai Eksperimen ▸</button>
          </div>
        </div>
      </div>
    `;

    stageEl.querySelector('#btn-review-lab-nb')?.addEventListener('click', () => {
      sound.click();
      notebookOpen = true;
      render();
    });
    stageEl.querySelector('#btn-open-answer')?.addEventListener('click', () => {
      sound.sparkle();
      subPhase = 'answer';
      stageFeedback = null;
      render();
    });
  }

  // Tahap 1: Padankan Label Eksipien — Bagian E: Salah boleh langsung coba ulang!
  function renderPuzzleA(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleA;
    const allMatched = matchedPairs.size === p.pairs.length;

    stageEl.innerHTML = `
      <div class="env-fullscreen-stage" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="puzzle-panel fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge} (${matchedPairs.size}/${p.pairs.length})</span>
            ${!allMatched ? `<button class="btn-secondary btn-sm" id="btn-back-q">← Baca Tantangan</button>` : ''}
          </div>
          <h2 class="puzzle-clean-title">${p.answerHeader}</h2>

          <div class="matching-grid">
            <div class="match-col">
              <h4>1. Wadah Eksipien</h4>
              ${p.pairs
                .map((pair) => {
                  const done = matchedPairs.has(pair.id);
                  const sel = selectedFuncId === pair.id;
                  return `
                    <button class="match-card ${done ? 'is-matched' : ''} ${sel ? 'is-selected' : ''}"
                            data-func="${pair.id}" ${done ? 'disabled' : ''}>
                      <span>${done ? '✓' : '🏺'} ${pair.func}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="match-col">
              <h4>2. Peran Farmasetis</h4>
              ${shuffledDescs
                .map((pair) => {
                  const done = matchedPairs.has(pair.id);
                  return `
                    <button class="match-card ${done ? 'is-matched' : ''}"
                            data-desc="${pair.id}" ${done ? 'disabled' : ''}>
                      <span>${done ? '✓ ' : ''}${pair.desc}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          ${
            stageFeedback
              ? `<div class="puzzle-feedback ${stageFeedback.ok ? 'fb-ok' : 'fb-err'}">
                  <strong>${stageFeedback.ok ? '✓ Cocok!' : '⚠ Belum Tepat — Silakan Coba Lagi'}</strong>
                  <p>${stageFeedback.text}</p>
                </div>`
              : ''
          }

          ${
            allMatched
              ? `<div class="code-reward-box">
                  <strong>🔑 ${p.codeClueText}</strong>
                  <button class="btn-gold btn-lg" id="btn-to-pb">Menuju Ruang Kuali Formulasi ▸</button>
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

    stageEl.querySelectorAll('[data-func]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        selectedFuncId = btn.getAttribute('data-func');
        stageFeedback = null;
        render();
      });
    });

    stageEl.querySelectorAll('[data-desc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!selectedFuncId) {
          showToast('Pilih satu wadah eksipien di kolom kiri terlebih dahulu!', 'info');
          return;
        }
        const descId = btn.getAttribute('data-desc');
        if (descId === selectedFuncId) {
          sound.success();
          matchedPairs.add(descId);
          const pair = p.pairs.find((x) => x.id === descId);
          stageFeedback = { ok: true, text: `${pair.func} sesuai dengan peran tersebut.` };
          selectedFuncId = null;
          if (matchedPairs.size === p.pairs.length) {
            unlockedCodePieces.A = p.codeDigit;
            sound.clue();
          }
        } else {
          sound.error();
          mistakes += 1;
          stageFeedback = {
            ok: false,
            text: 'Pasangan tersebut belum cocok. Cek kembali Monografi Eksipien di Catatan Lab, lalu coba pasangkan lagi!',
          };
        }
        render();
      });
    });

    stageEl.querySelector('#btn-to-pb')?.addEventListener('click', () => {
      sound.door();
      stageFeedback = null;
      subPhase = 'question';
      stage = 'puzzleB';
      render();
    });
  }

  // Tahap 2: KUALI FORMULASI INTERAKTIF — Bagian E & H (Bentuk Kuali Jelas + Bebas Pilih Ulang!)
  function renderPuzzleBCauldron(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleB;
    const solved = Boolean(unlockedCodePieces.B);
    const failed = stageFeedback && !stageFeedback.ok;
    const fillPct = Math.min(100, 18 + selectedIngredients.size * 27);

    stageEl.innerHTML = `
      <div class="env-fullscreen-stage alchemy-full-env" style="background-image:url('${p.bg}')">
        <div class="alchemy-full-scrim"></div>

        <div class="cauldron-workbench-shell fade-in-up">
          <div class="alchemy-top">
            <div class="alchemy-banner">
              <span class="alchemy-kicker">⚗️ ${p.badge}</span>
              <h3>${p.answerHeader}</h3>
            </div>
            <div class="alchemy-top-btns">
              <button class="btn-ghost-sm" id="btn-alch-nb">🧪 Catatan Lab</button>
              ${!solved ? `<button class="btn-ghost-sm" id="btn-back-q">← Target Formula</button>` : ''}
            </div>
          </div>

          <div class="alchemy-workspace">
            <!-- Rak Wadah Bahan Interaktif -->
            <div class="alchemy-shelf">
              <h4>Rak Eksipien (${selectedIngredients.size} / ${p.requiredCount} di Kuali)</h4>
              <div class="alchemy-ing-list">
                ${p.ingredients
                  .map((ing) => {
                    const picked = selectedIngredients.has(ing.id);
                    return `
                      <button class="alchemy-ing-btn ${picked ? 'is-picked' : ''}" data-ing="${ing.id}" ${solved ? 'disabled' : ''}>
                        <span class="ing-orb" style="background:${ing.color}">${ing.icon}</span>
                        <div>
                          <strong>${ing.name}</strong>
                          <small>${ing.sub}</small>
                        </div>
                        <span class="ing-plus">${picked ? '✓ Di Kuali' : '+ Tuang'}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <!-- KUALI (CAULDRON) BESAR DI MEJA EKSPERIMEN -->
            <div class="alchemy-cauldron-zone">
              <div class="cauldron-stage-box ${solved ? 'is-complete' : ''} ${failed ? 'is-failed' : ''} ${cauldronBrewAnim ? 'is-brewing' : ''}">
                ${renderCauldronSVG(fillPct, selectedIngredients.size, solved, failed)}

                <div class="cauldron-slots">
                  ${[0, 1, 2]
                    .map((idx) => {
                      const arr = Array.from(selectedIngredients);
                      const ing = p.ingredients.find((x) => x.id === arr[idx]);
                      return `<button class="cauldron-slot ${ing ? 'is-filled' : ''}" data-remove-ing="${ing ? ing.id : ''}" ${!ing || solved ? 'disabled' : ''} title="${ing ? 'Klik untuk mengeluarkan dari kuali' : ''}">
                        ${ing ? `${ing.icon} ${ing.name} ✕` : 'Slot Kosong'}
                      </button>`;
                    })
                    .join('')}
                </div>
              </div>

              <div class="alchemy-actions">
                ${
                  !solved
                    ? `
                      <button class="btn-secondary" id="btn-alch-reset">↺ Kosongkan Kuali</button>
                      <button class="btn-gold btn-lg" id="btn-alch-submit">✦ Racik di Kuali</button>
                    `
                    : `<button class="btn-gold btn-lg" id="btn-to-pc">Lanjut ke Tahap 3 · Urutan Proses ▸</button>`
                }
              </div>
            </div>
          </div>

          ${
            stageFeedback
              ? `<div class="alchemy-feedback ${stageFeedback.ok ? 'fb-ok' : 'fb-err'}">
                  <strong>${stageFeedback.ok ? '✨ Ramuan Kuali Harmonis!' : '⚠ Campuran Kuali Belum Tepat — Coba Sesuaikan Bahan!'}</strong>
                  <p>${stageFeedback.text}</p>
                  ${solved ? `<div class="alchemy-code-pill">🔑 ${p.codeClueText}</div>` : ''}
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    stageEl.querySelector('#btn-alch-nb')?.addEventListener('click', () => {
      sound.click();
      notebookOpen = true;
      render();
    });

    stageEl.querySelector('#btn-back-q')?.addEventListener('click', () => {
      sound.click();
      subPhase = 'question';
      render();
    });

    stageEl.querySelectorAll('[data-ing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ing');
        stageFeedback = null;
        if (selectedIngredients.has(id)) {
          sound.click();
          selectedIngredients.delete(id);
        } else {
          if (selectedIngredients.size >= p.requiredCount) {
            showToast(`Kuali menampung tepat ${p.requiredCount} eksipien. Klik salah satu slot untuk menggantinya!`, 'info');
            return;
          }
          sound.bubble();
          selectedIngredients.add(id);
        }
        render();
      });
    });

    stageEl.querySelectorAll('[data-remove-ing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-remove-ing');
        if (!id) return;
        sound.click();
        selectedIngredients.delete(id);
        stageFeedback = null;
        render();
      });
    });

    stageEl.querySelector('#btn-alch-reset')?.addEventListener('click', () => {
      sound.click();
      selectedIngredients.clear();
      stageFeedback = null;
      render();
    });

    stageEl.querySelector('#btn-alch-submit')?.addEventListener('click', () => {
      if (selectedIngredients.size !== p.requiredCount) {
        sound.error();
        showToast(`Tuangkan tepat ${p.requiredCount} eksipien ke dalam kuali terlebih dahulu!`, 'error');
        return;
      }
      cauldronBrewAnim = true;
      const chosen = Array.from(selectedIngredients).map((id) => p.ingredients.find((x) => x.id === id));
      const wrongOnes = chosen.filter((x) => !x.needed);
      if (wrongOnes.length === 0) {
        sound.success();
        unlockedCodePieces.B = p.codeDigit;
        stageFeedback = {
          ok: true,
          text: 'Sempurna! Kombinasi Sodium Starch Glycolate, Magnesium Stearate, dan Sucralose membentuk formula tablet cepat hancur yang harmonis.',
        };
        sound.clue();
      } else {
        sound.error();
        mistakes += 1;
        // Bagian E: Feedback tanpa membocorkan seluruh jawaban, pemain langsung bisa pilih ulang!
        const hints = wrongOnes.map((w) => w.hintWrong).filter(Boolean).join(' ');
        stageFeedback = {
          ok: false,
          text: `${hints} Lepas bahan yang kurang sesuai dari slot kuali lalu coba racik kembali!`,
        };
      }
      render();
      setTimeout(() => {
        cauldronBrewAnim = false;
      }, 600);
    });

    stageEl.querySelector('#btn-to-pc')?.addEventListener('click', () => {
      sound.door();
      stageFeedback = null;
      subPhase = 'question';
      stage = 'puzzleC';
      render();
    });
  }

  // Tahap 3: Urutan Proses — Bagian E: Boleh langsung atur ulang & coba lagi!
  function renderPuzzleCSequence(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleC;
    const solved = Boolean(unlockedCodePieces.C);

    stageEl.innerHTML = `
      <div class="env-fullscreen-stage" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="puzzle-panel fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge}</span>
            ${!solved ? `<button class="btn-secondary btn-sm" id="btn-back-q">← Baca Tantangan</button>` : ''}
          </div>
          <h2 class="puzzle-clean-title">${p.answerHeader}</h2>

          <div class="sequence-list">
            ${stepOrderIds
              .map((sid, idx) => {
                const step = p.steps.find((s) => s.id === sid);
                return `
                  <div class="sequence-card">
                    <div class="seq-num">Langkah ${idx + 1}</div>
                    <div class="seq-body">
                      <strong>${step.title}</strong>
                      <p>${step.desc}</p>
                    </div>
                    <div class="seq-arrows">
                      <button class="seq-btn" data-move="${idx}|-1" ${idx === 0 || solved ? 'disabled' : ''}>▲</button>
                      <button class="seq-btn" data-move="${idx}|1" ${idx === stepOrderIds.length - 1 || solved ? 'disabled' : ''}>▼</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="puzzle-cta-row">
            ${
              !solved
                ? `<button class="btn-gold btn-lg" id="btn-check-seq">✦ Uji Urutan Proses</button>`
                : `<button class="btn-gold btn-lg" id="btn-to-pd">Menuju Lemari Formula ▸</button>`
            }
          </div>

          ${
            stageFeedback
              ? `<div class="puzzle-feedback ${stageFeedback.ok ? 'fb-ok' : 'fb-err'}">
                  <strong>${stageFeedback.ok ? '✓ Urutan Proses Presisi!' : '⚠ Urutan Belum Sesuai — Silakan Atur Ulang'}</strong>
                  <p>${stageFeedback.text}</p>
                  ${solved ? `<p><strong>🔑 ${p.codeClueText}</strong></p>` : ''}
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

    stageEl.querySelectorAll('[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [iStr, dStr] = btn.getAttribute('data-move').split('|');
        const i = Number(iStr);
        const target = i + Number(dStr);
        if (target < 0 || target >= stepOrderIds.length) return;
        sound.click();
        stageFeedback = null;
        [stepOrderIds[i], stepOrderIds[target]] = [stepOrderIds[target], stepOrderIds[i]];
        render();
      });
    });

    stageEl.querySelector('#btn-check-seq')?.addEventListener('click', () => {
      const correctOrder = p.steps.map((s) => s.id);
      const isRight = correctOrder.every((id, idx) => stepOrderIds[idx] === id);
      if (isRight) {
        sound.success();
        unlockedCodePieces.C = p.codeDigit;
        stageFeedback = {
          ok: true,
          text: 'Tepat sekali! Penimbangan & pengayakan → pencampuran utama → penambahan lubrikan di tahap akhir → kompresi & evaluasi mutu.',
        };
        sound.clue();
      } else {
        sound.error();
        mistakes += 1;
        stageFeedback = {
          ok: false,
          text: 'Urutan proses belum sesuai memo Elara. Perhatikan kapan lubrikan hidrofobik sebaiknya ditambahkan, lalu atur ulang panah dan coba lagi!',
        };
      }
      render();
    });

    stageEl.querySelector('#btn-to-pd')?.addEventListener('click', () => {
      sound.door();
      stageFeedback = null;
      subPhase = 'question';
      stage = 'puzzleD';
      render();
    });
  }

  // Tahap 4: Kunci Lemari Formula — Bebas Coba Ulang!
  function renderPuzzleDLock(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleD;

    stageEl.innerHTML = `
      <div class="env-fullscreen-stage" style="background-image:url('${p.bg}')">
        <div class="alchemy-full-scrim"></div>
        <div class="puzzle-panel lock-panel fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge}</span>
          </div>
          <h2>🔐 ${p.answerHeader}</h2>

          <div class="lock-clues-summary">
            <span>Angka 1: <strong>${unlockedCodePieces.A || '?'}</strong></span>
            <span>Angka 2: <strong>${unlockedCodePieces.B || '?'}</strong></span>
            <span>Angka 3: <strong>${unlockedCodePieces.C || '?'}</strong></span>
          </div>

          <div class="lock-dials-row">
            ${[0, 1, 2]
              .map(
                (idx) => `
              <div class="lock-dial">
                <span class="dial-label">${p.digitLabels[idx]}</span>
                <button class="dial-step" data-dial="${idx}|1">▲</button>
                <div class="dial-display">${lockDigits[idx]}</div>
                <button class="dial-step" data-dial="${idx}|-1">▼</button>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="puzzle-cta-row">
            <button class="btn-gold btn-xl" id="btn-unlock-cabinet">🔓 Buka Lemari Formula</button>
          </div>

          ${
            stageFeedback
              ? `<div class="puzzle-feedback fb-err">
                  <strong>⚠ Kombinasi Belum Cocok</strong>
                  <p>${stageFeedback.text}</p>
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    stageEl.querySelectorAll('[data-dial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        stageFeedback = null;
        const [idxStr, deltaStr] = btn.getAttribute('data-dial').split('|');
        const idx = Number(idxStr);
        lockDigits[idx] = String((Number(lockDigits[idx]) + Number(deltaStr) + 10) % 10);
        render();
      });
    });

    stageEl.querySelector('#btn-unlock-cabinet')?.addEventListener('click', () => {
      const ok = p.expectedCode.every((d, i) => lockDigits[i] === d);
      if (ok) {
        sound.fanfare();
        showToast('🔓 Lemari Formula terbuka! Catatan formulasi pulih!', 'success');
        stageFeedback = null;
        stage = 'complete_dlg';
      } else {
        sound.error();
        mistakes += 1;
        stageFeedback = {
          ok: false,
          text: 'Kombinasi dial belum cocok dengan ketiga angka kunci yang terkumpul. Putar ulang dial dan coba lagi!',
        };
      }
      render();
    });
  }

  function mountNotePopup(layer, room) {
    const already = collectedNotes.has(room.noteId);
    layer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <h3>${room.icon} ${room.name} — ${room.title}</h3>
            <button class="modal-close-btn" id="note-close">✕</button>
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
              <button class="btn-gold btn-lg" id="btn-collect-note">
                ${already ? '✓ Tersimpan di Catatan Lab' : '✦ Simpan ke Catatan Lab'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    layer.querySelector('#note-close')?.addEventListener('click', () => {
      activeNoteModal = null;
      render();
    });
    layer.querySelector('#btn-collect-note')?.addEventListener('click', () => {
      if (!already) {
        collectedNotes.add(room.noteId);
        sound.clue();
        showToast(room.systemNotice, 'success');
      } else {
        sound.click();
      }
      activeNoteModal = null;
      render();
    });
  }

  render();
  return clearAsync;
}

// KUALI (CAULDRON) Berkaki Tiga Fantasi Alkimia — Jelas, Berkilau, Bergelembung!
function renderCauldronSVG(fillPct, count, solved, failed) {
  const liquidCol = failed ? '#C95B7A' : solved ? '#49A9A1' : count >= 2 ? '#C18EBE' : '#9673C8';
  const glowCol = failed ? '#C95B7A' : solved ? '#D6B66C' : '#C18EBE';
  return `
    <svg viewBox="0 0 280 235" class="cauldron-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kuali Formulasi Alchemora">
      <defs>
        <radialGradient id="cGlow2" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stop-color="${glowCol}" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="${glowCol}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="cIron2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#5E3A7E"/>
          <stop offset="45%" stop-color="#2E1B44"/>
          <stop offset="100%" stop-color="#170C26"/>
        </linearGradient>
        <linearGradient id="cBrew2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#744477"/>
          <stop offset="50%" stop-color="${liquidCol}"/>
          <stop offset="100%" stop-color="#EBC9E2"/>
        </linearGradient>
      </defs>

      <ellipse cx="140" cy="82" rx="108" ry="60" fill="url(#cGlow2)"/>

      <!-- Uap Magis Naik dari Kuali -->
      <g class="cauldron-steam" opacity="${count > 0 ? '0.95' : '0.4'}">
        <path d="M104 66 Q92 42 108 20" stroke="${glowCol}" stroke-width="4.2" stroke-linecap="round" fill="none"/>
        <path d="M140 60 Q152 34 138 10" stroke="#F2E8D5" stroke-width="4.6" stroke-linecap="round" fill="none"/>
        <path d="M174 66 Q186 44 170 22" stroke="${glowCol}" stroke-width="3.8" stroke-linecap="round" fill="none"/>
        <circle cx="120" cy="36" r="3.2" fill="#D6B66C"/>
        <circle cx="158" cy="24" r="2.8" fill="#FAF1F8"/>
      </g>

      <!-- Bara & Api Emas di Bawah Kuali -->
      <ellipse cx="140" cy="214" rx="70" ry="12" fill="rgba(214,182,108,0.32)"/>
      <path d="M110 210 Q122 182 134 205 Q142 174 152 203 Q162 184 170 210 Z" fill="#D6B66C" opacity="0.9"/>
      <path d="M122 210 Q134 190 144 205 Q150 192 158 210 Z" fill="#F2E8D5" opacity="0.92"/>

      <!-- Tiga Kaki Besi Kuali -->
      <path d="M80 176 L64 212 L80 212 L94 182 Z" fill="#1F1130" stroke="#D6B66C" stroke-width="2"/>
      <path d="M200 176 L216 212 L200 212 L186 182 Z" fill="#1F1130" stroke="#D6B66C" stroke-width="2"/>
      <path d="M132 188 L129 216 L151 216 L148 188 Z" fill="#150C24" stroke="#D6B66C" stroke-width="1.8"/>

      <!-- Gagang Cincin Kanan & Kiri Kuali -->
      <path d="M56 112 C32 112 32 148 60 148" fill="none" stroke="#D6B66C" stroke-width="6" stroke-linecap="round"/>
      <path d="M224 112 C248 112 248 148 220 148" fill="none" stroke="#D6B66C" stroke-width="6" stroke-linecap="round"/>

      <!-- Perut Kuali Bundar Besar -->
      <path d="M60 94 C46 148 70 198 140 198 C210 198 234 148 220 94 Z"
            fill="url(#cIron2)" stroke="#D6B66C" stroke-width="3.2"/>
      <path d="M78 116 Q72 156 98 180" stroke="#9673C8" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.38"/>
      <polygon points="140,130 154,154 126,154" fill="none" stroke="#D6B66C" stroke-width="2" opacity="0.65"/>
      <circle cx="140" cy="146" r="18" fill="none" stroke="#D6B66C" stroke-width="1.6" opacity="0.5"/>

      <!-- Bibir Kuali Lebar -->
      <ellipse cx="140" cy="92" rx="86" ry="23" fill="#49285F" stroke="#D6B66C" stroke-width="3.8"/>
      <ellipse cx="140" cy="92" rx="74" ry="17" fill="#21132F"/>

      <!-- Permukaan Cairan Ramuan & Gelembung -->
      <ellipse cx="140" cy="94" rx="${Math.round(56 + (fillPct / 100) * 16)}" ry="14" fill="url(#cBrew2)"/>
      <circle cx="110" cy="92" r="${count > 0 ? 6 : 3}" fill="#FAF1F8" opacity="0.88" class="cauldron-bubble b1"/>
      <circle cx="144" cy="87" r="${count > 1 ? 7 : 3.5}" fill="#F2E8D5" opacity="0.92" class="cauldron-bubble b2"/>
      <circle cx="168" cy="94" r="${count > 2 ? 5.5 : 2.5}" fill="#FAF1F8" opacity="0.82" class="cauldron-bubble b3"/>
    </svg>
  `;
}

function buildVisualScene(bgUrl, locationLabel, restored = false) {
  return `
    <div class="full-visual-scene full-bleed-scene ${restored ? 'is-world-restored' : ''}" style="background-image:url('${bgUrl}')">
      ${restored ? `<div class="restored-sunbeams" aria-hidden="true"></div>` : ''}
      <div class="scene-location-ribbon">📍 ${locationLabel}</div>
    </div>
  `;
}

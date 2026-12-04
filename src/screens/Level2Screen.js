// SCR-09 Gameplay Level 2: Formula yang Hilang — Kerajaan Alchemora (Bagian E, F, G, H)
// Fitur: Lingkungan ilustrasi nyata tiap ruang, Eksipien Farmasi Resmi, KUALI (CAULDRON) asli di Tahap 2,
// Pertanyaan terpisah dari Jawaban, dan aturan SALAH MENJAWAB = ULANGI KASUS DARI AWAL!
import { LEVEL_2_CONTENT } from '../data/level2Content.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderLevel2Screen(container) {
  let stage = 'arrival';
  // 'arrival' -> 'exterior' -> 'elara_dlg' -> 'accept_card' -> 'finn_dlg' -> 'explore_lab'
  // -> 'puzzleA' -> 'puzzleB' -> 'puzzleC' -> 'puzzleD' -> 'complete_dlg'

  const collectedNotes = new Set();
  const unlockedCodePieces = { A: null, B: null, C: null };
  let subPhase = 'question'; // 'question' | 'answer'
  let notebookOpen = false;
  let activeNoteModal = null;
  let caseResets = 0;
  let stageFeedback = null; // { ok: boolean, text: string }
  let cleanupExplorer = null;

  // Puzzle A state
  let selectedFuncId = null;
  const matchedPairs = new Set();
  const shuffledDescs = [...LEVEL_2_CONTENT.puzzleA.pairs].sort((a, b) => a.desc.localeCompare(b.desc));

  // Puzzle B (Kuali / Cauldron) state
  const selectedIngredients = new Set();

  // Puzzle C state
  let stepOrderIds = [...LEVEL_2_CONTENT.puzzleC.initialShuffledIds];

  // Puzzle D state
  let lockDigits = ['0', '0', '0'];

  function clearAsync() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
  }

  // Aturan E.6: Salah menjawab -> Ulangi seluruh kasus Level 2 dari awal!
  function restartCaseFromStart() {
    caseResets += 1;
    collectedNotes.clear();
    unlockedCodePieces.A = null;
    unlockedCodePieces.B = null;
    unlockedCodePieces.C = null;
    selectedFuncId = null;
    matchedPairs.clear();
    selectedIngredients.clear();
    stepOrderIds = [...LEVEL_2_CONTENT.puzzleC.initialShuffledIds];
    lockDigits = ['0', '0', '0'];
    stageFeedback = null;
    subPhase = 'question';
    activeNoteModal = null;
    notebookOpen = false;
    stage = 'explore_lab';
    sound.click();
    showToast('Kasus laboratorium diulang dari awal. Telaah kembali 3 stasiun laboratorium!', 'info');
    render();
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

            ${LEVEL_2_CONTENT.notes
              .map((n) => {
                const has = collectedNotes.has(n.id);
                return `
                  <div class="nb-entry ${has ? 'is-collected' : 'is-locked'}">
                    <div class="nb-entry-top">
                      <span>${n.icon} ${n.notebookField}</span>
                      <span class="nb-status">${has ? '✓ Tercatat' : '🔒 Belum Diperiksa'}</span>
                    </div>
                    ${
                      has
                        ? `<p><strong>${n.summary}</strong></p><p class="nb-detail">${n.detail}</p>`
                        : `<p class="nb-locked-text">Periksa <em>${n.locationName}</em> untuk membaca berkas ini.</p>`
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

    const stepProgress = {
      arrival: 8,
      exterior: 15,
      elara_dlg: 22,
      accept_card: 28,
      finn_dlg: 34,
      explore_lab: 40 + collectedNotes.size * 7,
      puzzleA: 65,
      puzzleB: 76,
      puzzleC: 86,
      puzzleD: 94,
      complete_dlg: 100,
    }[stage] || 10;

    container.innerHTML = `
      <div class="screen-gameplay theme-alchemora ${stage === 'puzzleB' || stage === 'puzzleD' ? 'is-alchemy-dark' : ''}">
        ${renderTopHud({
          activeRoute: 'gameplay',
          extraRightHtml: `
            <button class="hud-action-pill" id="btn-open-notebook">🧪 Catatan Lab (${collectedNotes.size}/3)</button>
          `,
        })}

        <div class="gameplay-subbar">
          <div class="gp-level-tag">⚗️ Level 2 · ${LEVEL_2_CONTENT.title}</div>
          <div class="gp-progress-wrap">
            <span>Progres Formula</span>
            <div class="progress-track"><div class="progress-fill" style="width:${stepProgress}%"></div></div>
          </div>
          <button class="btn-ghost-sm" id="gp-exit-world">← Kembali ke Alchemora</button>
        </div>

        <main class="gameplay-stage" id="gp-stage"></main>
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
        questObjective: 'Masuk ke Laboratorium Agung untuk menemui Elara',
        startPos: { x: 50, y: 80 },
        decor: [
          { label: 'Menara Destilasi', x: 22, y: 66, w: 17, h: 15, kind: 'building', icon: '🔥' },
          { label: 'Taman Kristal', x: 78, y: 66, w: 17, h: 15, kind: 'garden', icon: '💎' },
        ],
        hotspots: [
          {
            id: 'lab_entrance',
            label: 'Laboratorium Agung',
            icon: '🧪',
            x: 50,
            y: 30,
            active: true,
            actionLabel: 'Masuk Laboratorium',
            onInteract: () => {
              sound.sparkle();
              stage = 'elara_dlg';
              render();
            },
          },
        ],
      });
    } else if (stage === 'elara_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_2_CONTENT.environments.storage, 'Laboratorium Agung — Meja Formulasi Elara');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.elaraDialogue, {
        onComplete: () => {
          stage = 'accept_card';
          render();
        },
      });
    } else if (stage === 'accept_card') {
      stageEl.innerHTML = `
        <div class="env-stage-card" style="background-image:url('${LEVEL_2_CONTENT.environments.storage}')">
          <div class="env-stage-scrim"></div>
          <div class="quest-accept-card">
            <span class="badge-pill">ALCHEMORA · FORMULASI</span>
            <h2>Level 2 · ${LEVEL_2_CONTENT.title}</h2>
            <ul class="obj-list">
              ${LEVEL_2_CONTENT.objectives.map((o) => `<li>✦ ${o}</li>`).join('')}
            </ul>
            <div class="case-rule-notice">
              ⚠ <strong>Aturan Laboratorium:</strong> Teliti sifat setiap eksipien resmi. Kesalahan formulasi atau urutan proses mengharuskanmu mengulang kasus dari awal!
            </div>
            <div class="reward-preview-strip">
              <span>⭐ +150 XP</span>
              <span>🪙 +30 Koin</span>
              <span>🔮 Kristal Formulasi</span>
            </div>
            <button class="btn-gold btn-lg" id="btn-accept-l2">✦ Terima Misi & Jelajahi Laboratorium ▸</button>
          </div>
        </div>
      `;
      stageEl.querySelector('#btn-accept-l2')?.addEventListener('click', () => {
        sound.sparkle();
        stage = 'finn_dlg';
        render();
      });
    } else if (stage === 'finn_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_2_CONTENT.environments.storage, 'Ruang Penyimpanan Bahan & Meja Riset');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.finnIntroDialogue, {
        onComplete: () => {
          stage = 'explore_lab';
          showToast('Kumpulkan 3 berkas laboratorium sebelum memulai formulasi!', 'info');
          render();
        },
      });
    } else if (stage === 'explore_lab') {
      const allFound = collectedNotes.size === LEVEL_2_CONTENT.notes.length;
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'lab',
        bgImage: LEVEL_2_CONTENT.environments.storage,
        title: 'Laboratorium Alchemora — Eksplorasi 3 Stasiun',
        questObjective: allFound
          ? 'Semua berkas terkumpul! Temui Elara atau klik "Mulai Tantangan Formulasi"'
          : `Periksa 3 stasiun laboratorium (${collectedNotes.size}/3 berkas)`,
        startPos: { x: 50, y: 78 },
        decor: [{ label: 'Lemari Formula (Terkunci)', x: 50, y: 50, w: 18, h: 12, kind: 'desk', icon: '🔐' }],
        hotspots: [
          {
            id: 'ingredient_storage',
            label: 'Penyimpanan Bahan',
            icon: '🏺',
            x: 20,
            y: 34,
            active: !collectedNotes.has('note_storage'),
            completed: collectedNotes.has('note_storage'),
            actionLabel: 'Periksa Rak Eksipien',
            onInteract: () => {
              activeNoteModal = LEVEL_2_CONTENT.notes[0];
              render();
            },
          },
          {
            id: 'research_desk',
            label: 'Meja Riset',
            icon: '📖',
            x: 50,
            y: 24,
            active: !collectedNotes.has('note_research'),
            completed: collectedNotes.has('note_research'),
            actionLabel: 'Baca Monografi Eksipien',
            onInteract: () => {
              activeNoteModal = LEVEL_2_CONTENT.notes[1];
              render();
            },
          },
          {
            id: 'formulation_workbench',
            label: 'Meja Formulasi',
            icon: '⚗️',
            x: 80,
            y: 34,
            active: !collectedNotes.has('note_workbench'),
            completed: collectedNotes.has('note_workbench'),
            actionLabel: 'Periksa Memo Elara',
            onInteract: () => {
              activeNoteModal = LEVEL_2_CONTENT.notes[2];
              render();
            },
          },
          ...(allFound
            ? [
                {
                  id: 'elara_go',
                  label: 'Elara (Mulai Formulasi)',
                  icon: '⭐',
                  x: 50,
                  y: 64,
                  active: true,
                  actionLabel: 'Mulai Tahap 1 · Eksipien',
                  onInteract: () => {
                    sound.sparkle();
                    subPhase = 'question';
                    stageFeedback = null;
                    stage = 'puzzleA';
                    render();
                  },
                },
              ]
            : []),
        ],
      });

      if (allFound) {
        const bar = document.createElement('div');
        bar.className = 'proceed-floating-bar';
        bar.innerHTML = `
          <span>✓ Ketiga berkas laboratorium lengkap di Catatan Lab!</span>
          <button class="btn-gold" id="btn-go-l2-pa">Mulai Tantangan Formulasi ▸</button>
        `;
        stageEl.appendChild(bar);
        bar.querySelector('#btn-go-l2-pa')?.addEventListener('click', () => {
          sound.sparkle();
          subPhase = 'question';
          stageFeedback = null;
          stage = 'puzzleA';
          render();
        });
      }
    } else if (stage === 'puzzleA') {
      if (subPhase === 'question') {
        renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleA);
      } else {
        renderPuzzleA(stageEl);
      }
    } else if (stage === 'puzzleB') {
      if (subPhase === 'question') {
        renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleB);
      } else {
        renderPuzzleBCauldron(stageEl);
      }
    } else if (stage === 'puzzleC') {
      if (subPhase === 'question') {
        renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleC);
      } else {
        renderPuzzleCSequence(stageEl);
      }
    } else if (stage === 'puzzleD') {
      if (subPhase === 'question') {
        renderQuestionBrief(stageEl, LEVEL_2_CONTENT.puzzleD);
      } else {
        renderPuzzleDLock(stageEl);
      }
    } else if (stage === 'complete_dlg') {
      stageEl.innerHTML = `
        <div class="full-visual-scene" style="background-image:url('${LEVEL_2_CONTENT.environments.alchemyLab}')">
          <div class="formula-board-done">
            <span class="badge-pill">✦ LEMARI FORMULA TERBUKA ✦</span>
            <h2>Formula Tablet Cepat Hancur Pulih!</h2>
            <div class="fb-summary-pills">
              <span>✓ 5 Eksipien Resmi Cocok</span>
              <span>✓ Primojel® + Mg Stearate + Sucralose</span>
              <span>✓ 4 Tahap Proses Presisi</span>
              <span>✓ Kunci 5–3–4 Terbuka</span>
            </div>
          </div>
        </div>
      `;
      mountDialogue(dlgEl, LEVEL_2_CONTENT.completionDialogue, {
        onComplete: () => {
          const score = Math.max(70, 100 - caseResets * 10);
          const result = store.completeLevel('2', score, LEVEL_2_CONTENT.explanation);
          store.navigate('result', { result });
        },
      });
    }

    if (activeNoteModal) {
      mountNotePopup(container.querySelector('#note-modal-layer'), activeNoteModal);
    }
  }

  // Layar Pertanyaan Terpisah Sebelum Layar Jawaban (Bagian E.3)
  function renderQuestionBrief(stageEl, p) {
    stageEl.innerHTML = `
      <div class="env-stage-card" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="question-brief-card fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge}</span>
            <span class="phase-indicator">Langkah A · Pahami Tantangan</span>
          </div>
          <h2>${p.questionTitle}</h2>
          <p class="question-context">${p.questionContext}</p>
          <div class="question-callout">
            <span class="q-mark">?</span>
            <p>${p.questionPrompt}</p>
          </div>
          <div class="question-brief-actions">
            <button class="btn-secondary" id="btn-review-lab-nb">🧪 Buka Catatan Lab</button>
            <button class="btn-gold btn-lg" id="btn-open-answer">Lanjut ke Bagian Jawaban ▸</button>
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

  // Tahap 1 Jawaban: Padankan 5 Eksipien Farmasi Resmi
  function renderPuzzleA(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleA;
    const allMatched = matchedPairs.size === p.pairs.length;
    const failed = stageFeedback && !stageFeedback.ok;

    stageEl.innerHTML = `
      <div class="env-stage-card" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="puzzle-panel fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge} (${matchedPairs.size}/${p.pairs.length})</span>
            <span class="phase-indicator">Langkah B · Pasangkan Label</span>
          </div>
          <div class="answer-top-row">
            <h2>${p.answerHeader}</h2>
            ${!failed && !allMatched ? `<button class="btn-secondary btn-sm" id="btn-back-q">← Baca Pertanyaan</button>` : ''}
          </div>

          <div class="matching-grid">
            <div class="match-col">
              <h4>1. Eksipien Farmasi Resmi</h4>
              ${p.pairs
                .map((pair) => {
                  const done = matchedPairs.has(pair.id);
                  const sel = selectedFuncId === pair.id;
                  return `
                    <button class="match-card ${done ? 'is-matched' : ''} ${sel ? 'is-selected' : ''}"
                            data-func="${pair.id}" ${done || failed ? 'disabled' : ''}>
                      <span>${done ? '✓' : '🏷️'} ${pair.func}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="match-col">
              <h4>2. Fungsi Farmasetis</h4>
              ${shuffledDescs
                .map((pair) => {
                  const done = matchedPairs.has(pair.id);
                  return `
                    <button class="match-card ${done ? 'is-matched' : ''}"
                            data-desc="${pair.id}" ${done || failed ? 'disabled' : ''}>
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
                  <strong>${stageFeedback.ok ? '✓ Cocok!' : '✕ Label Tertukar — Kasus Harus Diulang'}</strong>
                  <p>${stageFeedback.text}</p>
                  ${
                    failed
                      ? `<div class="fb-action-row"><button class="btn-danger btn-lg" id="btn-restart-case">↻ Ulangi Kasus dari Awal</button></div>`
                      : ''
                  }
                </div>`
              : ''
          }

          ${
            allMatched
              ? `<div class="code-reward-box">
                  <strong>🔑 ${p.codeClueText}</strong>
                  <button class="btn-gold btn-lg" id="btn-to-pb">Lanjut ke Tahap 2 · Kuali Formulasi ▸</button>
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
          showToast('Pilih satu eksipien di kolom kiri terlebih dahulu!', 'info');
          return;
        }
        const descId = btn.getAttribute('data-desc');
        if (descId === selectedFuncId) {
          sound.success();
          matchedPairs.add(descId);
          const pair = p.pairs.find((x) => x.id === descId);
          stageFeedback = { ok: true, text: `${pair.func} — ${pair.desc}.` };
          selectedFuncId = null;
          if (matchedPairs.size === p.pairs.length) {
            unlockedCodePieces.A = p.codeDigit;
            sound.clue();
          }
        } else {
          sound.error();
          const chosen = p.pairs.find((x) => x.id === selectedFuncId);
          stageFeedback = {
            ok: false,
            text: `Fungsi yang dipilih tidak sesuai dengan peran farmasetis ${chosen?.func || 'eksipien tersebut'}. Telaah kembali Monografi Eksipien dari awal!`,
          };
        }
        render();
      });
    });

    stageEl.querySelector('#btn-restart-case')?.addEventListener('click', restartCaseFromStart);

    stageEl.querySelector('#btn-to-pb')?.addEventListener('click', () => {
      sound.sparkle();
      stageFeedback = null;
      subPhase = 'question';
      stage = 'puzzleB';
      render();
    });
  }

  // Tahap 2 Jawaban: KUALI FORMULASI (CAULDRON ASLI — Bagian H.1!)
  function renderPuzzleBCauldron(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleB;
    const solved = Boolean(unlockedCodePieces.B);
    const failed = stageFeedback && !stageFeedback.ok;
    const fillPct = Math.min(100, 18 + selectedIngredients.size * 27);

    stageEl.innerHTML = `
      <div class="alchemy-lab-stage fade-in-up">
        <div class="alchemy-bg" style="background-image:url('${p.bg}')"></div>
        <div class="alchemy-overlay">
          <div class="alchemy-top">
            <div class="alchemy-banner">
              <span class="alchemy-kicker">⚗️ ${p.badge}</span>
              <h3>${p.answerHeader}</h3>
            </div>
            ${!solved && !failed ? `<button class="btn-ghost-sm" id="btn-back-q">← Baca Pertanyaan</button>` : ''}
          </div>

          <div class="alchemy-workspace">
            <!-- Rak Kandidat Eksipien Farmasi -->
            <div class="alchemy-shelf">
              <h4>Kandidat Eksipien (${selectedIngredients.size} / ${p.requiredCount} Dipilih)</h4>
              <div class="alchemy-ing-list">
                ${p.ingredients
                  .map((ing) => {
                    const picked = selectedIngredients.has(ing.id);
                    return `
                      <button class="alchemy-ing-btn ${picked ? 'is-picked' : ''}" data-ing="${ing.id}" ${solved || failed ? 'disabled' : ''}>
                        <span class="ing-orb" style="background:${ing.color}">${ing.icon}</span>
                        <div>
                          <strong>${ing.name}</strong>
                          <small>${ing.sub}</small>
                        </div>
                        <span class="ing-plus">${picked ? '✓' : '+'}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <!-- KUALI (CAULDRON) BERKAKI TIGA DENGAN CAIRAN BERGELEMBUNG & UAP MAGIS -->
            <div class="alchemy-cauldron-zone">
              <div class="cauldron-stage-box ${solved ? 'is-complete' : ''} ${failed ? 'is-failed' : ''}">
                ${renderCauldronSVG(fillPct, selectedIngredients.size, solved, failed)}

                <div class="cauldron-slots">
                  ${[0, 1, 2]
                    .map((idx) => {
                      const arr = Array.from(selectedIngredients);
                      const ing = p.ingredients.find((x) => x.id === arr[idx]);
                      return `<div class="cauldron-slot">${ing ? `${ing.icon} ${ing.name}` : 'Slot Kosong'}</div>`;
                    })
                    .join('')}
                </div>
              </div>

              <div class="alchemy-actions">
                ${
                  !solved && !failed
                    ? `
                      <button class="btn-secondary" id="btn-alch-reset">↺ Kosongkan Kuali</button>
                      <button class="btn-gold btn-lg" id="btn-alch-submit">✦ Racik Formula</button>
                    `
                    : solved
                    ? `<button class="btn-gold btn-lg" id="btn-to-pc">Lanjut ke Tahap 3 · Urutan Proses ▸</button>`
                    : ''
                }
              </div>
            </div>
          </div>

          ${
            stageFeedback
              ? `<div class="alchemy-feedback ${stageFeedback.ok ? 'fb-ok' : 'fb-err'}">
                  <strong>${stageFeedback.ok ? '✨ Ramuan Kuali Harmonis!' : '✕ Formulasi Gagal — Kasus Harus Diulang'}</strong>
                  <p>${stageFeedback.text}</p>
                  ${solved ? `<div class="alchemy-code-pill">🔑 ${p.codeClueText}</div>` : ''}
                  ${
                    failed
                      ? `<div class="fb-action-row"><button class="btn-danger btn-lg" id="btn-restart-case">↻ Ulangi Kasus dari Awal</button></div>`
                      : ''
                  }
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

    stageEl.querySelectorAll('[data-ing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ing');
        sound.click();
        if (selectedIngredients.has(id)) {
          selectedIngredients.delete(id);
        } else {
          if (selectedIngredients.size >= p.requiredCount) {
            showToast(`Kuali hanya menerima tepat ${p.requiredCount} eksipien. Lepas salah satu dulu!`, 'info');
            return;
          }
          selectedIngredients.add(id);
        }
        render();
      });
    });

    stageEl.querySelector('#btn-alch-reset')?.addEventListener('click', () => {
      sound.click();
      selectedIngredients.clear();
      render();
    });

    stageEl.querySelector('#btn-alch-submit')?.addEventListener('click', () => {
      if (selectedIngredients.size !== p.requiredCount) {
        sound.error();
        showToast(`Masukkan tepat ${p.requiredCount} eksipien ke dalam kuali sebelum meracik!`, 'error');
        return;
      }
      const chosen = Array.from(selectedIngredients).map((id) => p.ingredients.find((x) => x.id === id));
      const wrongOnes = chosen.filter((x) => !x.needed);
      if (wrongOnes.length === 0) {
        sound.success();
        unlockedCodePieces.B = p.codeDigit;
        stageFeedback = {
          ok: true,
          text: 'Sempurna! Sodium Starch Glycolate (superdisintegran) + Magnesium Stearate (lubrikan) + Sucralose (pemanis) memenuhi ketiga syarat target tablet cepat hancur.',
        };
        sound.clue();
      } else {
        sound.error();
        stageFeedback = {
          ok: false,
          text: wrongOnes.map((w) => `${w.name}: ${w.feedback}`).join(' '),
        };
      }
      render();
    });

    stageEl.querySelector('#btn-restart-case')?.addEventListener('click', restartCaseFromStart);

    stageEl.querySelector('#btn-to-pc')?.addEventListener('click', () => {
      sound.sparkle();
      stageFeedback = null;
      subPhase = 'question';
      stage = 'puzzleC';
      render();
    });
  }

  // Tahap 3 Jawaban: Urutan Proses Formulasi Tablet
  function renderPuzzleCSequence(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleC;
    const solved = Boolean(unlockedCodePieces.C);
    const failed = stageFeedback && !stageFeedback.ok;

    stageEl.innerHTML = `
      <div class="env-stage-card" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="puzzle-panel fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge}</span>
            <span class="phase-indicator">Langkah B · Susun Urutan</span>
          </div>
          <div class="answer-top-row">
            <h2>${p.answerHeader}</h2>
            ${!solved && !failed ? `<button class="btn-secondary btn-sm" id="btn-back-q">← Baca Pertanyaan</button>` : ''}
          </div>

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
                      <button class="seq-btn" data-move="${idx}|-1" ${idx === 0 || solved || failed ? 'disabled' : ''}>▲</button>
                      <button class="seq-btn" data-move="${idx}|1" ${idx === stepOrderIds.length - 1 || solved || failed ? 'disabled' : ''}>▼</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="puzzle-cta-row">
            ${
              !solved && !failed
                ? `<button class="btn-gold btn-lg" id="btn-check-seq">✦ Kunci Urutan Proses</button>`
                : solved
                ? `<button class="btn-gold btn-lg" id="btn-to-pd">Lanjut ke Tahap 4 · Kunci Lemari Formula ▸</button>`
                : ''
            }
          </div>

          ${
            stageFeedback
              ? `<div class="puzzle-feedback ${stageFeedback.ok ? 'fb-ok' : 'fb-err'}">
                  <strong>${stageFeedback.ok ? '✓ Urutan Proses Presisi!' : '✕ Urutan Proses Keliru — Kasus Harus Diulang'}</strong>
                  <p>${stageFeedback.text}</p>
                  ${solved ? `<p><strong>🔑 ${p.codeClueText}</strong></p>` : ''}
                  ${
                    failed
                      ? `<div class="fb-action-row"><button class="btn-danger btn-lg" id="btn-restart-case">↻ Ulangi Kasus dari Awal</button></div>`
                      : ''
                  }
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
          text: 'Tepat! Penimbangan & pengayakan → pencampuran zat aktif dan eksipien utama → penambahan Magnesium Stearate di tahap akhir (singkat) → kompresi & evaluasi mutu fisik.',
        };
        sound.clue();
      } else {
        sound.error();
        stageFeedback = {
          ok: false,
          text: 'Urutan belum tepat secara farmasetis! Perhatikan kembali kapan bahan ditimbang, kapan pencampuran utama dilakukan, dan mengapa lubrikan hidrofobik harus ditambahkan pada tahap akhir sebelum pencetakan.',
        };
      }
      render();
    });

    stageEl.querySelector('#btn-restart-case')?.addEventListener('click', restartCaseFromStart);

    stageEl.querySelector('#btn-to-pd')?.addEventListener('click', () => {
      sound.sparkle();
      stageFeedback = null;
      subPhase = 'question';
      stage = 'puzzleD';
      render();
    });
  }

  // Tahap 4 Jawaban: Kunci Lemari Formula 3 Digit
  function renderPuzzleDLock(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleD;
    const failed = stageFeedback && !stageFeedback.ok;

    stageEl.innerHTML = `
      <div class="env-stage-card" style="background-image:url('${p.bg}')">
        <div class="env-stage-scrim"></div>
        <div class="puzzle-panel lock-panel fade-in-up">
          <div class="step-pill-row">
            <span class="badge-pill">${p.badge}</span>
            <span class="phase-indicator">Langkah B · Buka Kunci</span>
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
                <button class="dial-step" data-dial="${idx}|1" ${failed ? 'disabled' : ''}>▲</button>
                <div class="dial-display">${lockDigits[idx]}</div>
                <button class="dial-step" data-dial="${idx}|-1" ${failed ? 'disabled' : ''}>▼</button>
              </div>
            `
              )
              .join('')}
          </div>

          ${
            !failed
              ? `<div class="puzzle-cta-row">
                  <button class="btn-gold btn-xl" id="btn-unlock-cabinet">🔓 Buka Lemari Formula</button>
                </div>`
              : ''
          }

          ${
            stageFeedback
              ? `<div class="puzzle-feedback fb-err">
                  <strong>✕ Kombinasi Kunci Salah — Sistem Mengunci Kembali</strong>
                  <p>${stageFeedback.text}</p>
                  <div class="fb-action-row"><button class="btn-danger btn-lg" id="btn-restart-case">↻ Ulangi Kasus dari Awal</button></div>
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    stageEl.querySelectorAll('[data-dial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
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
        stageFeedback = {
          ok: false,
          text: 'Kombinasi 3 digit tidak cocok dengan kunci hasil Tahap 1, 2, dan 3.',
        };
      }
      render();
    });

    stageEl.querySelector('#btn-restart-case')?.addEventListener('click', restartCaseFromStart);
  }

  function mountNotePopup(layer, note) {
    const already = collectedNotes.has(note.id);
    layer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <h3>${note.icon} ${note.locationName} — ${note.title}</h3>
            <button class="modal-close-btn" id="note-close">✕</button>
          </div>
          <div class="modal-body">
            <div class="clue-paper-box">
              <span class="badge-pill">${note.notebookField}</span>
              <h4>${note.summary}</h4>
              <p>${note.detail}</p>
            </div>
            <div class="pip-mini-quote">
              <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
              <p>"${note.pipComment}"</p>
            </div>
            <div class="clue-modal-actions">
              <button class="btn-gold btn-lg" id="btn-collect-note">
                ${already ? '✓ Sudah di Catatan Lab' : '✦ Simpan ke Catatan Lab'}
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
        collectedNotes.add(note.id);
        sound.clue();
        showToast(note.systemNotice, 'success');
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

// Ilustrasi SVG KUALI (CAULDRON) Berkaki Tiga Asli — Bagian H.1!
function renderCauldronSVG(fillPct, count, solved, failed) {
  const liquidCol = failed ? '#C95B7A' : solved ? '#49A9A1' : count >= 2 ? '#C18EBE' : '#9673C8';
  const glowCol = failed ? '#C95B7A' : solved ? '#D6B66C' : '#C18EBE';
  return `
    <svg viewBox="0 0 260 220" class="cauldron-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kuali Formulasi Alchemora">
      <defs>
        <radialGradient id="cauldronGlow" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stop-color="${glowCol}" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="${glowCol}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="ironBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#593477"/>
          <stop offset="48%" stop-color="#301F47"/>
          <stop offset="100%" stop-color="#1A0E29"/>
        </linearGradient>
        <linearGradient id="brewSurface" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#744477"/>
          <stop offset="50%" stop-color="${liquidCol}"/>
          <stop offset="100%" stop-color="#D6C5F0"/>
        </linearGradient>
      </defs>

      <!-- Cahaya Magis & Uap Ramuan Naik -->
      <ellipse cx="130" cy="78" rx="96" ry="56" fill="url(#cauldronGlow)"/>
      <g class="cauldron-steam" opacity="${count > 0 ? '0.9' : '0.35'}">
        <path d="M98 62 Q88 40 102 22" stroke="${glowCol}" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M130 58 Q140 34 128 12" stroke="#F2E8D5" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <path d="M160 62 Q170 42 156 24" stroke="${glowCol}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <circle cx="112" cy="36" r="3" fill="#D6B66C"/>
        <circle cx="148" cy="26" r="2.5" fill="#FAF1F8"/>
      </g>

      <!-- Api Emas Hangat di Bawah Kuali -->
      <ellipse cx="130" cy="200" rx="64" ry="11" fill="rgba(214,182,108,0.28)"/>
      <path d="M106 196 Q116 172 126 192 Q132 166 142 190 Q150 174 156 196 Z" fill="#D6B66C" opacity="0.88"/>
      <path d="M116 196 Q126 178 134 192 Q140 180 146 196 Z" fill="#F2E8D5" opacity="0.9"/>

      <!-- Kaki Tiga Kuali -->
      <path d="M74 166 L60 198 L75 198 L88 172 Z" fill="#21132F" stroke="#D6B66C" stroke-width="1.8"/>
      <path d="M186 166 L200 198 L185 198 L172 172 Z" fill="#21132F" stroke="#D6B66C" stroke-width="1.8"/>
      <path d="M123 176 L120 202 L140 202 L137 176 Z" fill="#17152F" stroke="#D6B66C" stroke-width="1.6"/>

      <!-- Gagang Samping Kuali -->
      <path d="M52 104 C32 104 32 136 56 136" fill="none" stroke="#D6B66C" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M208 104 C228 104 228 136 204 136" fill="none" stroke="#D6B66C" stroke-width="5.5" stroke-linecap="round"/>

      <!-- Badan Kuali Bundar Besar -->
      <path d="M56 88 C44 138 66 184 130 184 C194 184 216 138 204 88 Z"
            fill="url(#ironBody)" stroke="#D6B66C" stroke-width="3"/>
      <!-- Kilau Logam Kuali & Simbol Alkimia -->
      <path d="M72 108 Q68 144 90 166" stroke="#9673C8" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.38"/>
      <polygon points="130,122 142,144 118,144" fill="none" stroke="#D6B66C" stroke-width="2" opacity="0.65"/>
      <circle cx="130" cy="136" r="16" fill="none" stroke="#D6B66C" stroke-width="1.5" opacity="0.5"/>

      <!-- Bibir Kuali (Rim) -->
      <ellipse cx="130" cy="86" rx="79" ry="22" fill="#49285F" stroke="#D6B66C" stroke-width="3.5"/>
      <ellipse cx="130" cy="86" rx="68" ry="16" fill="#21132F"/>

      <!-- Cairan Ramuan Bercahaya & Gelembung di Dalam Kuali -->
      <ellipse cx="130" cy="88" rx="${Math.round(52 + (fillPct / 100) * 14)}" ry="13.5" fill="url(#brewSurface)"/>
      <circle cx="104" cy="86" r="${count > 0 ? 5.5 : 3}" fill="#FAF1F8" opacity="0.85" class="cauldron-bubble b1"/>
      <circle cx="134" cy="82" r="${count > 1 ? 6.5 : 3.5}" fill="#F2E8D5" opacity="0.9" class="cauldron-bubble b2"/>
      <circle cx="156" cy="88" r="${count > 2 ? 5 : 2.5}" fill="#FAF1F8" opacity="0.8" class="cauldron-bubble b3"/>
    </svg>
  `;
}

function buildVisualScene(bgUrl, locationLabel) {
  return `
    <div class="full-visual-scene" style="background-image:url('${bgUrl}')">
      <div class="scene-location-ribbon">📍 ${locationLabel}</div>
    </div>
  `;
}

// SCR-09 Gameplay: Level 2 — The Incomplete Formula (Alchemora, PRD Section 8)
// Full state machine covering Scenes 1 through 9 + Laboratory Notebook + Puzzles A, B (Alchemy Lab), C, D (Formula Lock).
import { LEVEL_2_CONTENT } from '../data/level2Content.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderLevel2Screen(container) {
  let stage = 'scene1_arrival';
  // Stages:
  // 'scene1_arrival' -> 'scene1_exterior' -> 'scene2_elara' -> 'scene2_accept'
  // -> 'scene3_intro' -> 'scene3_explore_lab'
  // -> 'scene4_intro' -> 'scene4_puzzleA'
  // -> 'scene5_intro' -> 'scene5_puzzleB' (Alchemy Lab cauldron!)
  // -> 'scene6_intro' -> 'scene6_puzzleC' (Process Sequence)
  // -> 'scene7_intro' -> 'scene7_puzzleD' (Formula Lock)
  // -> 'scene8_complete'

  const collectedNotes = new Set();
  const unlockedCodePieces = { A: null, B: null, C: null };
  let notebookOpen = false;
  let activeNoteModal = null;
  let mistakes = 0;
  let feedbackMsg = null;
  let showHintText = null;
  let cleanupExplorer = null;

  // Puzzle A matching state
  let selectedFuncId = null;
  const matchedPairs = new Set();
  const shuffledDescs = [...LEVEL_2_CONTENT.puzzleA.pairs].sort((a, b) => a.desc.localeCompare(b.desc));

  // Puzzle B Alchemy Lab state
  const selectedIngredients = new Set();
  let alchemySeconds = 45;
  let alchemyTimerId = null;

  // Puzzle C Process Sequence state
  let stepOrderIds = [...LEVEL_2_CONTENT.puzzleC.initialShuffledIds];

  // Puzzle D Formula Lock state
  let lockDigits = ['0', '0', '0'];

  function clearAsync() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
    if (alchemyTimerId) {
      clearInterval(alchemyTimerId);
      alchemyTimerId = null;
    }
  }

  function currentHint() {
    if (stage === 'scene1_exterior') return 'Dekati pintu besar Alchemora Grand Laboratory lalu tekan Enter Laboratory.';
    if (stage === 'scene3_explore_lab') return 'Kumpulkan catatan di Ingredient Storage, Research Desk, dan Formulation Workbench.';
    if (stage === 'scene4_puzzleA') return LEVEL_2_CONTENT.puzzleA.hint;
    if (stage === 'scene5_puzzleB') return LEVEL_2_CONTENT.puzzleB.hint;
    if (stage === 'scene6_puzzleC') return LEVEL_2_CONTENT.puzzleC.hint;
    if (stage === 'scene7_puzzleD') return LEVEL_2_CONTENT.puzzleD.hint;
    return LEVEL_2_CONTENT.initialHint;
  }

  function renderLabNotebookDrawer() {
    if (!notebookOpen) return '';
    return `
      <div class="notebook-backdrop" id="nb-backdrop">
        <aside class="notebook-drawer">
          <div class="notebook-header">
            <h3>🧪 Laboratory Notebook — Alchemora</h3>
            <button class="modal-close-btn" id="nb-close">✕</button>
          </div>
          <div class="notebook-body">
            <div class="code-clues-strip">
              <strong>Potongan Kode Formula Lock:</strong>
              <div class="code-chips">
                <span class="code-chip ${unlockedCodePieces.A ? 'is-found' : ''}">A: ${unlockedCodePieces.A || '?'}</span>
                <span class="code-chip ${unlockedCodePieces.B ? 'is-found' : ''}">B: ${unlockedCodePieces.B || '?'}</span>
                <span class="code-chip ${unlockedCodePieces.C ? 'is-found' : ''}">C: ${unlockedCodePieces.C || '?'}</span>
              </div>
            </div>

            ${LEVEL_2_CONTENT.notes
              .map((n) => {
                const has = collectedNotes.has(n.id);
                return `
                  <div class="nb-entry ${has ? 'is-collected' : 'is-locked'}">
                    <div class="nb-entry-top">
                      <span>${n.icon} ${n.notebookField}</span>
                      <span class="nb-status">${has ? '✓ Collected' : '🔒 Terkunci'}</span>
                    </div>
                    ${
                      has
                        ? `<p><strong>${n.summary}</strong></p><p class="nb-detail">${n.detail}</p>`
                        : `<p class="nb-locked-text">Periksa <em>${n.locationName}</em> untuk menemukan catatan ini.</p>`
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
      scene1_arrival: 8,
      scene1_exterior: 14,
      scene2_elara: 20,
      scene2_accept: 26,
      scene3_intro: 32,
      scene3_explore_lab: 38 + collectedNotes.size * 5,
      scene4_intro: 56,
      scene4_puzzleA: 62,
      scene5_intro: 70,
      scene5_puzzleB: 76,
      scene6_intro: 82,
      scene6_puzzleC: 88,
      scene7_intro: 92,
      scene7_puzzleD: 96,
      scene8_complete: 100,
    }[stage] || 10;

    container.innerHTML = `
      <div class="screen-gameplay theme-alchemora ${stage === 'scene5_puzzleB' ? 'is-alchemy-dark' : ''}">
        ${renderTopHud({
          activeRoute: 'gameplay',
          extraRightHtml: `
            <button class="hud-action-pill" id="btn-open-notebook">🧪 Lab Notebook (${collectedNotes.size}/3)</button>
            <button class="hud-hint-pill" id="btn-pip-hint">💡 Hint Pip</button>
          `,
        })}

        <div class="gameplay-subbar">
          <div class="gp-level-tag">⚗️ Level 2 · The Incomplete Formula (Formulation)</div>
          <div class="gp-progress-wrap">
            <span>Progres Formula</span>
            <div class="progress-track"><div class="progress-fill" style="width:${stepProgress}%"></div></div>
          </div>
          <button class="btn-ghost-sm" id="gp-exit-world">← Kembali ke Alchemora</button>
        </div>

        ${
          showHintText
            ? `<div class="pip-hint-banner">
                <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
                <div><strong>Petunjuk Pip:</strong> ${showHintText}</div>
                <button class="hint-close" id="close-hint-btn">✕</button>
              </div>`
            : ''
        }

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
    container.querySelector('#btn-pip-hint')?.addEventListener('click', () => {
      sound.sparkle();
      showHintText = currentHint();
      render();
    });
    container.querySelector('#close-hint-btn')?.addEventListener('click', () => {
      showHintText = null;
      render();
    });
    container.querySelector('#gp-exit-world')?.addEventListener('click', () => {
      sound.click();
      clearAsync();
      store.navigate('world-lobby', { worldId: 'alchemora' });
    });

    const stageEl = container.querySelector('#gp-stage');
    const dlgEl = container.querySelector('#gp-dialogue-layer');

    if (stage === 'scene1_arrival') {
      stageEl.innerHTML = buildLabBackdrop('Gerbang Kerajaan Alchemora', '⚗️', 'Cahaya zamrud dan ungu berkilau dari jendela kaca besar Laboratorium Formulasi.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene1Dialogue, {
        onComplete: () => {
          stage = 'scene1_exterior';
          render();
        },
      });
    } else if (stage === 'scene1_exterior') {
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'alchemora',
        title: 'Halaman Alchemora Grand Laboratory',
        questObjective: 'Berjalan menuju pintu laboratorium dan tekan Enter Laboratory',
        startPos: { x: 50, y: 80 },
        decor: [
          { label: 'Menara Destilasi', x: 22, y: 66, w: 18, h: 16, kind: 'building', icon: '🔥' },
          { label: 'Taman Kristal', x: 78, y: 66, w: 18, h: 16, kind: 'garden', icon: '💎' },
        ],
        hotspots: [
          {
            id: 'lab_entrance',
            label: 'Alchemora Grand Laboratory',
            icon: '🧪',
            x: 50,
            y: 28,
            active: true,
            actionLabel: 'Enter Laboratory',
            onInteract: () => {
              sound.sparkle();
              stage = 'scene2_elara';
              render();
            },
          },
        ],
      });
    } else if (stage === 'scene2_elara') {
      stageEl.innerHTML = buildLabBackdrop('Meja Formulasi Elara', '📜', 'Catatan laboratorium berserakan dan beberapa label botol eksipien tampak tertukar.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene2Dialogue, {
        onComplete: () => {
          stage = 'scene2_accept';
          render();
        },
      });
    } else if (stage === 'scene2_accept') {
      stageEl.innerHTML = `
        <div class="quest-accept-card">
          <span class="badge-pill">WORLD 2 · ALCHEMORA · FORMULATION</span>
          <h2>Level 2: ${LEVEL_2_CONTENT.title}</h2>
          <p><strong>Tujuan Pembelajaran & Escape Room Misi:</strong></p>
          <ul class="obj-list">
            ${LEVEL_2_CONTENT.objectives.map((o) => `<li>✦ ${o}</li>`).join('')}
          </ul>
          <div class="reward-preview-strip">
            <span>⭐ +150 XP</span>
            <span>🪙 +30 Coins</span>
            <span>🔮 Crystal of Formulation</span>
          </div>
          <button class="btn-gold btn-lg" id="btn-accept-l2">✦ Accept Level & Jelajahi Laboratorium ▸</button>
        </div>
      `;
      stageEl.querySelector('#btn-accept-l2')?.addEventListener('click', () => {
        sound.sparkle();
        stage = 'scene3_intro';
        render();
      });
    } else if (stage === 'scene3_intro') {
      stageEl.innerHTML = buildLabBackdrop('Laboratorium Utama Alchemora', '🔬', 'Finn menyambutmu di dekat rak penyimpanan bahan dan meja riset.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene3IntroDialogue, {
        onComplete: () => {
          stage = 'scene3_explore_lab';
          showToast('Laboratory Notebook aktif! Kumpulkan 3 catatan di laboratorium.', 'info');
          render();
        },
      });
    } else if (stage === 'scene3_explore_lab') {
      const allFound = collectedNotes.size === LEVEL_2_CONTENT.notes.length;
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'lab',
        title: 'Alchemora Laboratory — Eksplorasi 3 Stasiun',
        questObjective: allFound
          ? 'Semua catatan terkumpul! Klik "Mulai Puzzle A" atau temui Elara'
          : `Kumpulkan catatan laboratorium (${collectedNotes.size}/3 Note)`,
        startPos: { x: 50, y: 78 },
        decor: [
          { label: 'Lemari Formula (Terkunci)', x: 50, y: 50, w: 18, h: 12, kind: 'desk', icon: '🔐' },
        ],
        hotspots: [
          {
            id: 'ingredient_storage',
            label: 'Ingredient Storage',
            icon: '🏺',
            x: 20,
            y: 30,
            active: !collectedNotes.has('note_storage'),
            completed: collectedNotes.has('note_storage'),
            actionLabel: 'Periksa Ingredient Storage',
            onInteract: () => {
              activeNoteModal = LEVEL_2_CONTENT.notes[0];
              render();
            },
          },
          {
            id: 'research_desk',
            label: 'Research Desk',
            icon: '📖',
            x: 50,
            y: 22,
            active: !collectedNotes.has('note_research'),
            completed: collectedNotes.has('note_research'),
            actionLabel: 'Periksa Research Desk',
            onInteract: () => {
              activeNoteModal = LEVEL_2_CONTENT.notes[1];
              render();
            },
          },
          {
            id: 'formulation_workbench',
            label: 'Formulation Workbench',
            icon: '⚗️',
            x: 80,
            y: 30,
            active: !collectedNotes.has('note_workbench'),
            completed: collectedNotes.has('note_workbench'),
            actionLabel: 'Periksa Workbench',
            onInteract: () => {
              activeNoteModal = LEVEL_2_CONTENT.notes[2];
              render();
            },
          },
          ...(allFound
            ? [
                {
                  id: 'elara_start_puzzles',
                  label: 'Elara (Mulai Puzzle A)',
                  icon: '⭐',
                  x: 50,
                  y: 66,
                  active: true,
                  actionLabel: 'Mulai Puzzle A: Excipient ID',
                  onInteract: () => {
                    sound.sparkle();
                    stage = 'scene4_intro';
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
          <span>✓ Semua catatan laboratorium terkumpul (3/3)!</span>
          <button class="btn-gold" id="btn-go-l2-pa">Lanjut ke Puzzle A: Excipient Identification ▸</button>
        `;
        stageEl.appendChild(bar);
        bar.querySelector('#btn-go-l2-pa')?.addEventListener('click', () => {
          sound.sparkle();
          stage = 'scene4_intro';
          render();
        });
      }
    } else if (stage === 'scene4_intro') {
      stageEl.innerHTML = buildLabBackdrop('Puzzle A — Identifikasi Fungsi Eksipien', '🏷️', 'Label-label bahan di meja Elara tertukar dan perlu dicocokkan dengan fungsinya.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene4Dialogue, {
        onComplete: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene4_puzzleA';
          render();
        },
      });
    } else if (stage === 'scene4_puzzleA') {
      renderPuzzleA(stageEl);
    } else if (stage === 'scene5_intro') {
      stageEl.innerHTML = buildLabBackdrop('Memasuki Alchemy Lab — Formula Selection', '🔮', 'Saatnya memilih eksipien yang tepat untuk target sediaan fiktif Lumina-Mint.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene5Dialogue, {
        onComplete: () => {
          feedbackMsg = null;
          showHintText = null;
          alchemySeconds = 45;
          stage = 'scene5_puzzleB';
          render();
        },
      });
    } else if (stage === 'scene5_puzzleB') {
      renderPuzzleBAlchemyLab(stageEl);
    } else if (stage === 'scene6_intro') {
      stageEl.innerHTML = buildLabBackdrop('Puzzle C — Menyusun Urutan Proses', '📋', 'Potongan catatan proses formulasi perlu disusun dalam urutan logis.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene6Dialogue, {
        onComplete: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene6_puzzleC';
          render();
        },
      });
    } else if (stage === 'scene6_puzzleC') {
      renderPuzzleCSequence(stageEl);
    } else if (stage === 'scene7_intro') {
      stageEl.innerHTML = buildLabBackdrop('Lemari Penyimpanan Formula Terkunci', '🔐', 'Gabungkan potongan kode dari Puzzle A, B, dan C untuk membuka Formula Lock.');
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene7Dialogue, {
        onComplete: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene7_puzzleD';
          render();
        },
      });
    } else if (stage === 'scene7_puzzleD') {
      renderPuzzleDLock(stageEl);
    } else if (stage === 'scene8_complete') {
      stageEl.innerHTML = `
        <div class="formula-recovered-stage">
          <div class="formula-board-done">
            <span class="badge-pill">✦ FORMULA BOARD PULIH ✦</span>
            <h2>Lumina-Mint (Sediaan Tablet Fiktif Edukasi)</h2>
            <div class="fb-summary-pills">
              <span>✓ 5 Fungsi Eksipien Cocok</span>
              <span>✓ Penghancur + Lubrikan + Pemanis</span>
              <span>✓ 4 Tahap Proses Tepat</span>
              <span>✓ Kode Kunci 5-3-4 Terbuka</span>
            </div>
          </div>
        </div>
      `;
      mountDialogue(dlgEl, LEVEL_2_CONTENT.scene8Dialogue, {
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
                ${already ? '✓ Sudah di Laboratory Notebook' : '✦ Collect Note ke Laboratory Notebook'}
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

  // Puzzle A: Excipient Identification (Matching Cards)
  function renderPuzzleA(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleA;
    const allMatched = matchedPairs.size === p.pairs.length;
    if (allMatched && !unlockedCodePieces.A) {
      unlockedCodePieces.A = p.codeDigit;
    }

    stageEl.innerHTML = `
      <div class="puzzle-panel">
        <div class="puzzle-head">
          <span class="badge-pill">PUZZLE A · EXCIPIENT MATCHING (${matchedPairs.size}/${p.pairs.length})</span>
          <h2>${p.title}</h2>
          <p>${p.instruction}</p>
        </div>

        <div class="matching-grid">
          <div class="match-col">
            <h4>1. Pilih Fungsi Eksipien</h4>
            ${p.pairs
              .map((pair) => {
                const done = matchedPairs.has(pair.id);
                const sel = selectedFuncId === pair.id;
                return `
                  <button class="match-card ${done ? 'is-matched' : ''} ${sel ? 'is-selected' : ''}"
                          data-func="${pair.id}" ${done ? 'disabled' : ''}>
                    <span>${done ? '✓' : '🏷️'} ${pair.func}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="match-col">
            <h4>2. Pasangkan dengan Deskripsi</h4>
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
          feedbackMsg
            ? `<div class="puzzle-feedback ${feedbackMsg.ok ? 'fb-ok' : 'fb-err'}">
                <p>${feedbackMsg.text}</p>
              </div>`
            : ''
        }

        ${
          allMatched
            ? `<div class="code-reward-box">
                <strong>🔑 ${p.codeClueText}</strong>
                <button class="btn-gold btn-lg" id="btn-to-l2-pb">Lanjut ke Puzzle B: Alchemy Lab ▸</button>
              </div>`
            : ''
        }
      </div>
    `;

    stageEl.querySelectorAll('[data-func]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        selectedFuncId = btn.getAttribute('data-func');
        feedbackMsg = null;
        render();
      });
    });

    stageEl.querySelectorAll('[data-desc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!selectedFuncId) {
          showToast('Pilih satu fungsi eksipien di kolom kiri terlebih dahulu!', 'info');
          return;
        }
        const descId = btn.getAttribute('data-desc');
        if (descId === selectedFuncId) {
          sound.success();
          matchedPairs.add(descId);
          const pair = p.pairs.find((x) => x.id === descId);
          feedbackMsg = { ok: true, text: `Cocok! ${pair.func} berfungsi untuk: ${pair.desc}.` };
          selectedFuncId = null;
          if (matchedPairs.size === p.pairs.length) {
            unlockedCodePieces.A = p.codeDigit;
            sound.clue();
          }
        } else {
          sound.error();
          mistakes += 1;
          feedbackMsg = {
            ok: false,
            text: 'Pasangan belum tepat! Coba cek kembali "Excipient Functions Guide" di Laboratory Notebook.',
          };
          showHintText = p.hint;
        }
        render();
      });
    });

    stageEl.querySelector('#btn-to-l2-pb')?.addEventListener('click', () => {
      sound.sparkle();
      feedbackMsg = null;
      showHintText = null;
      stage = 'scene5_intro';
      render();
    });
  }

  // Puzzle B: Formula Selection — Dark Mystical Alchemy Lab Mini-Game (PRD Section 4.2 & 8.8, PDF Page 6)
  function renderPuzzleBAlchemyLab(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleB;
    const solved = Boolean(unlockedCodePieces.B);

    stageEl.innerHTML = `
      <div class="alchemy-lab-stage">
        <div class="alchemy-bg" style="background-image:url('./assets/images/alchemy_lab_bg.jpg')"></div>
        <div class="alchemy-overlay">
          <div class="alchemy-top">
            <div class="alchemy-banner">
              <span class="alchemy-kicker">⚗️ ALCHEMY LAB MINI-GAME · PUZZLE B</span>
              <h3>${p.objectiveTitle}</h3>
              <p>${p.objectiveDesc}</p>
            </div>
            <div class="alchemy-timer" id="alchemy-timer">
              ⏱ 00:${String(alchemySeconds).padStart(2, '0')}
            </div>
          </div>

          <div class="alchemy-workspace">
            <!-- Left Ingredient Shelf -->
            <div class="alchemy-shelf">
              <h4>Pilih ${p.requiredCount} Eksipien (${selectedIngredients.size}/${p.requiredCount})</h4>
              <div class="alchemy-ing-list">
                ${p.ingredients
                  .map((ing) => {
                    const picked = selectedIngredients.has(ing.id);
                    return `
                      <button class="alchemy-ing-btn ${picked ? 'is-picked' : ''}" data-ing="${ing.id}" ${solved ? 'disabled' : ''}>
                        <span class="ing-orb" style="background:${ing.color}">${ing.icon}</span>
                        <div>
                          <strong>${ing.name}</strong>
                          <small>Fungsi: ${ing.role}</small>
                        </div>
                        <span class="ing-plus">${picked ? '✓' : '+'}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <!-- Center Glowing Cauldron -->
            <div class="alchemy-cauldron-zone">
              <div class="cauldron-glow ${selectedIngredients.size > 0 ? 'is-active' : ''} ${solved ? 'is-complete' : ''}">
                <div class="potion-flask-visual">
                  <div class="potion-liquid" style="height:${25 + selectedIngredients.size * 22}%"></div>
                  <div class="potion-bubbles"><span></span><span></span><span></span></div>
                </div>
                <div class="cauldron-slots">
                  ${[0, 1, 2]
                    .map((idx) => {
                      const arr = Array.from(selectedIngredients);
                      const ing = p.ingredients.find((x) => x.id === arr[idx]);
                      return `<div class="cauldron-slot">${ing ? `${ing.icon} ${ing.role}` : 'Slot Kosong'}</div>`;
                    })
                    .join('')}
                </div>
              </div>

              <div class="alchemy-actions">
                ${
                  !solved
                    ? `
                      <button class="btn-secondary" id="btn-alch-reset">↺ Kosongkan Kuali</button>
                      <button class="btn-gold btn-lg" id="btn-alch-submit">✦ Submit Formula</button>
                    `
                    : `<button class="btn-gold btn-lg" id="btn-to-l2-pc">Lanjut ke Puzzle C: Process Sequence ▸</button>`
                }
              </div>
            </div>
          </div>

          ${
            feedbackMsg
              ? `<div class="alchemy-feedback ${feedbackMsg.ok ? 'fb-ok' : 'fb-err'}">
                  <strong>${feedbackMsg.ok ? '✨ Formula Harmonious!' : '⚠ Evaluasi Formulasi'}</strong>
                  <p>${feedbackMsg.text}</p>
                  ${solved ? `<div class="alchemy-code-pill">🔑 ${p.codeClueText}</div>` : ''}
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    // Soft ambient countdown timer (aesthetic challenge — never fails level on 0, gives gentle nudge)
    if (!solved) {
      alchemyTimerId = setInterval(() => {
        if (alchemySeconds > 0) {
          alchemySeconds -= 1;
          const tEl = stageEl.querySelector('#alchemy-timer');
          if (tEl) tEl.textContent = `⏱ 00:${String(alchemySeconds).padStart(2, '0')}`;
        }
      }, 1000);
    }

    stageEl.querySelectorAll('[data-ing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ing');
        sound.click();
        if (selectedIngredients.has(id)) {
          selectedIngredients.delete(id);
        } else {
          if (selectedIngredients.size >= p.requiredCount) {
            showToast(`Maksimal ${p.requiredCount} eksipien di kuali. Hapus salah satu dulu!`, 'info');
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
      feedbackMsg = null;
      render();
    });

    stageEl.querySelector('#btn-alch-submit')?.addEventListener('click', () => {
      if (selectedIngredients.size !== p.requiredCount) {
        sound.error();
        feedbackMsg = { ok: false, text: `Pilih tepat ${p.requiredCount} eksipien sebelum menekan Submit!` };
        render();
        return;
      }
      const chosen = Array.from(selectedIngredients).map((id) => p.ingredients.find((x) => x.id === id));
      const wrongOnes = chosen.filter((x) => !x.needed);
      if (wrongOnes.length === 0) {
        sound.success();
        unlockedCodePieces.B = p.codeDigit;
        feedbackMsg = {
          ok: true,
          text: 'Sempurna! Penghancur + Lubrikan + Pemanis memenuhi seluruh tujuan sediaan fiktif Lumina-Mint.',
        };
        sound.clue();
      } else {
        sound.error();
        mistakes += 1;
        feedbackMsg = {
          ok: false,
          text: wrongOnes.map((w) => `${w.name}: ${w.feedback}`).join(' '),
        };
        showHintText = p.hint;
      }
      render();
    });

    stageEl.querySelector('#btn-to-l2-pc')?.addEventListener('click', () => {
      sound.sparkle();
      feedbackMsg = null;
      showHintText = null;
      stage = 'scene6_intro';
      render();
    });
  }

  // Puzzle C: Process Sequence (Reorderable Step Cards)
  function renderPuzzleCSequence(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleC;
    const solved = Boolean(unlockedCodePieces.C);

    stageEl.innerHTML = `
      <div class="puzzle-panel">
        <div class="puzzle-head">
          <span class="badge-pill">PUZZLE C · PROCESS SEQUENCE</span>
          <h2>${p.title}</h2>
          <p>${p.instruction}</p>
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
                    <button class="seq-btn" data-move="${idx}|-1" ${idx === 0 || solved ? 'disabled' : ''} title="Naikkan">▲</button>
                    <button class="seq-btn" data-move="${idx}|1" ${idx === stepOrderIds.length - 1 || solved ? 'disabled' : ''} title="Turunkan">▼</button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="puzzle-cta-row">
          ${
            !solved
              ? `<button class="btn-gold btn-lg" id="btn-check-seq">✦ Periksa Urutan Proses</button>`
              : `<button class="btn-gold btn-lg" id="btn-to-l2-pd">Lanjut ke Puzzle D: Formula Lock ▸</button>`
          }
        </div>

        ${
          feedbackMsg
            ? `<div class="puzzle-feedback ${feedbackMsg.ok ? 'fb-ok' : 'fb-err'}">
                <strong>${feedbackMsg.ok ? '✓ Urutan Proses Tepat!' : '⚠ Urutan Belum Sesuai Catatan'}</strong>
                <p>${feedbackMsg.text}</p>
                ${solved ? `<p><strong>🔑 ${p.codeClueText}</strong></p>` : ''}
              </div>`
            : ''
        }
      </div>
    `;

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
        feedbackMsg = {
          ok: true,
          text: 'Urutan sangat logis! Verifikasi & penimbangan dilakukan pertama, diikuti pencampuran utama, penambahan lubrikan di akhir agar tidak melapisi partikel terlalu dini, lalu pencetakan & pemeriksaan visual.',
        };
        sound.clue();
      } else {
        sound.error();
        mistakes += 1;
        feedbackMsg = {
          ok: false,
          text: 'Urutan masih belum cocok dengan catatan Formulation Workbench. Perhatikan bahwa lubrikan selalu ditambahkan di tahap akhir pencampuran sebelum pencetakan!',
        };
        showHintText = p.hint;
      }
      render();
    });

    stageEl.querySelector('#btn-to-l2-pd')?.addEventListener('click', () => {
      sound.sparkle();
      feedbackMsg = null;
      showHintText = null;
      stage = 'scene7_intro';
      render();
    });
  }

  // Puzzle D: Formula Lock (3-Digit Combination from Puzzles A, B, C)
  function renderPuzzleDLock(stageEl) {
    const p = LEVEL_2_CONTENT.puzzleD;

    stageEl.innerHTML = `
      <div class="puzzle-panel lock-panel">
        <div class="puzzle-head">
          <span class="badge-pill">PUZZLE D · FORMULA LOCK</span>
          <h2>🔐 ${p.title}</h2>
          <p>${p.instruction}</p>
        </div>

        <div class="lock-clues-summary">
          <span>Hasil Puzzle A: <strong>${unlockedCodePieces.A || '?'}</strong></span>
          <span>Hasil Puzzle B: <strong>${unlockedCodePieces.B || '?'}</strong></span>
          <span>Hasil Puzzle C: <strong>${unlockedCodePieces.C || '?'}</strong></span>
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
          feedbackMsg
            ? `<div class="puzzle-feedback ${feedbackMsg.ok ? 'fb-ok' : 'fb-err'}">
                <p>${feedbackMsg.text}</p>
              </div>`
            : ''
        }
      </div>
    `;

    stageEl.querySelectorAll('[data-dial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        const [idxStr, deltaStr] = btn.getAttribute('data-dial').split('|');
        const idx = Number(idxStr);
        const val = (Number(lockDigits[idx]) + Number(deltaStr) + 10) % 10;
        lockDigits[idx] = String(val);
        render();
      });
    });

    stageEl.querySelector('#btn-unlock-cabinet')?.addEventListener('click', () => {
      const ok = p.expectedCode.every((d, i) => lockDigits[i] === d);
      if (ok) {
        sound.fanfare();
        showToast('🔓 Lemari Formula terbuka! Halaman formula yang hilang berhasil ditemukan!', 'success');
        feedbackMsg = null;
        showHintText = null;
        stage = 'scene8_complete';
        render();
      } else {
        sound.error();
        mistakes += 1;
        feedbackMsg = {
          ok: false,
          text: 'Kombinasi kode belum cocok! Cek potongan kode A, B, dan C di atas (atau di Laboratory Notebook).',
        };
        showHintText = p.hint;
        render();
      }
    });
  }

  render();
  return clearAsync;
}

function buildLabBackdrop(title, icon, desc) {
  return `
    <div class="story-scene-backdrop backdrop-alchemora">
      <div class="scene-card-visual">
        <div class="scene-big-icon">${icon}</div>
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
    </div>
  `;
}

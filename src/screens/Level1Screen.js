// SCR-09 Gameplay: Level 1 — The Patient's Puzzle (Apothecaria, PRD Section 7)
// Full state machine covering Scenes 1 through 8 + Case Notebook + Puzzles A, B, C, D + Pip Hint without restarting level.
import { LEVEL_1_CONTENT } from '../data/level1Content.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderLevel1Screen(container) {
  let stage = 'scene1_arrival';
  // Stages:
  // 'scene1_arrival' -> 'scene1_explore_town' -> 'scene2_aurelia' -> 'scene2_accept'
  // -> 'scene3_clinic_dialogue' -> 'scene4_investigate' -> 'scene5_puzzleA'
  // -> 'scene6_intro' -> 'scene6_puzzleB' -> 'scene6_puzzleC'
  // -> 'scene7_intro' -> 'scene7_puzzleD' -> 'scene8_complete'

  const collectedClues = new Set();
  let notebookOpen = false;
  let activeClueModal = null;
  let mistakes = 0;
  let feedbackMsg = null; // { ok: boolean, text: string }
  let showHintText = null;
  let cleanupExplorer = null;

  function clearExplorer() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
  }

  function currentHint() {
    if (stage === 'scene1_explore_town') return 'Berjalanlah menuju penanda emas Royal Apothecary dan tekan Interaksi (atau klik langsung gedungnya).';
    if (stage === 'scene4_investigate') return 'Kunjungi 3 ruangan di Healing Clinic (Consultation Room, Medical Archive, Clinic Pharmacy) lalu tekan Collect Clue!';
    if (stage === 'scene5_puzzleA') return LEVEL_1_CONTENT.puzzleA.hint;
    if (stage === 'scene6_puzzleB') return LEVEL_1_CONTENT.puzzleB.hint;
    if (stage === 'scene6_puzzleC') return LEVEL_1_CONTENT.puzzleC.hint;
    if (stage === 'scene7_puzzleD') return LEVEL_1_CONTENT.puzzleD.hint;
    return LEVEL_1_CONTENT.initialHint;
  }

  function renderNotebookDrawer() {
    if (!notebookOpen) return '';
    return `
      <div class="notebook-backdrop" id="nb-backdrop">
        <aside class="notebook-drawer">
          <div class="notebook-header">
            <h3>📒 Case Notebook — Mira</h3>
            <button class="modal-close-btn" id="nb-close">✕</button>
          </div>
          <div class="notebook-body">
            <div class="patient-chip">
              <img src="./assets/images/mira_portrait.jpg" alt="Mira" />
              <div>
                <strong>Pasien: Mira</strong>
                <small>Healing Clinic · Apothecaria (${collectedClues.size}/3 Clue Terkumpul)</small>
              </div>
            </div>
            ${LEVEL_1_CONTENT.clues
              .map((c) => {
                const has = collectedClues.has(c.id);
                return `
                  <div class="nb-entry ${has ? 'is-collected' : 'is-locked'}">
                    <div class="nb-entry-top">
                      <span>${c.icon} ${c.notebookField}</span>
                      <span class="nb-status">${has ? '✓ Collected' : '🔒 Terkunci'}</span>
                    </div>
                    ${
                      has
                        ? `<p><strong>${c.summary}</strong></p><p class="nb-detail">${c.detail}</p>`
                        : `<p class="nb-locked-text">Periksa <em>${c.locationName}</em> untuk menemukan catatan ini.</p>`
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

    const stepProgress = {
      scene1_arrival: 10,
      scene1_explore_town: 18,
      scene2_aurelia: 26,
      scene2_accept: 32,
      scene3_clinic_dialogue: 40,
      scene4_investigate: 48 + collectedClues.size * 6,
      scene5_puzzleA: 68,
      scene6_intro: 74,
      scene6_puzzleB: 80,
      scene6_puzzleC: 88,
      scene7_intro: 92,
      scene7_puzzleD: 96,
      scene8_complete: 100,
    }[stage] || 10;

    container.innerHTML = `
      <div class="screen-gameplay theme-apothecaria">
        ${renderTopHud({
          activeRoute: 'gameplay',
          extraRightHtml: `
            <button class="hud-action-pill" id="btn-open-notebook">📒 Case Notebook (${collectedClues.size}/3)</button>
            <button class="hud-hint-pill" id="btn-pip-hint">💡 Hint Pip</button>
          `,
        })}

        <div class="gameplay-subbar">
          <div class="gp-level-tag">🌿 Level 1 · The Patient's Puzzle (Therapeutics)</div>
          <div class="gp-progress-wrap">
            <span>Progres Kasus</span>
            <div class="progress-track"><div class="progress-fill" style="width:${stepProgress}%"></div></div>
          </div>
          <button class="btn-ghost-sm" id="gp-exit-world">← Kembali ke Apothecaria</button>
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
      clearExplorer();
      store.navigate('world-lobby', { worldId: 'apothecaria' });
    });

    const stageEl = container.querySelector('#gp-stage');
    const dlgEl = container.querySelector('#gp-dialogue-layer');

    // Stage Routing
    if (stage === 'scene1_arrival') {
      stageEl.innerHTML = buildSceneBackdrop('Gerbang Kerajaan Apothecaria', '🌿', 'Suasana hangat kota penyembuhan dengan aroma tanaman obat & klinik kerajaan.');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.scene1Dialogue, {
        onComplete: () => {
          stage = 'scene1_explore_town';
          render();
        },
      });
    } else if (stage === 'scene1_explore_town') {
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'apothecaria',
        title: 'Apothecaria Town Square',
        questObjective: 'Berjalan menuju Royal Apothecary dan temui Aurelia',
        startPos: { x: 50, y: 80 },
        decor: [
          { label: 'Central Fountain', x: 50, y: 54, w: 16, h: 16, kind: 'fountain', icon: '⛲' },
          { label: 'Herbal Garden', x: 80, y: 74, w: 18, h: 16, kind: 'garden', icon: '🌸' },
          { label: 'Knowledge Library', x: 20, y: 74, w: 18, h: 16, kind: 'building', icon: '📚' },
        ],
        hotspots: [
          {
            id: 'royal_apothecary',
            label: 'Royal Apothecary',
            icon: '🏛️',
            x: 32,
            y: 28,
            active: true,
            actionLabel: 'Masuk Royal Apothecary',
            onInteract: () => {
              sound.sparkle();
              stage = 'scene2_aurelia';
              render();
            },
          },
          {
            id: 'healing_clinic_locked',
            label: 'Healing Clinic',
            icon: '🩺',
            x: 72,
            y: 30,
            active: false,
            actionLabel: 'Lihat Healing Clinic',
            onInteract: () => {
              showToast('Temui Aurelia di Royal Apothecary terlebih dahulu!', 'info');
            },
          },
        ],
      });
    } else if (stage === 'scene2_aurelia') {
      stageEl.innerHTML = buildSceneBackdrop('Royal Apothecary — Ruang Kerja Aurelia', '📜', 'Rak ramuan herbal dan dokumen klinis tertata rapi di meja Aurelia.');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.scene2Dialogue, {
        onChoice: (choiceId) => {
          if (choiceId === 'more') {
            mountDialogue(dlgEl, LEVEL_1_CONTENT.scene2ExtraInfo, {
              onComplete: () => {
                stage = 'scene2_accept';
                render();
              },
            });
          } else {
            stage = 'scene2_accept';
            render();
          }
        },
      });
    } else if (stage === 'scene2_accept') {
      stageEl.innerHTML = `
        <div class="quest-accept-card">
          <span class="badge-pill">WORLD 1 · APOTHECARIA · THERAPEUTICS</span>
          <h2>Level 1: ${LEVEL_1_CONTENT.title}</h2>
          <p><strong>Tujuan Pembelajaran & Misi:</strong></p>
          <ul class="obj-list">
            ${LEVEL_1_CONTENT.objectives.map((o) => `<li>✦ ${o}</li>`).join('')}
          </ul>
          <div class="reward-preview-strip">
            <span>⭐ +150 XP</span>
            <span>🪙 +20 Coins</span>
            <span>💎 Therapeutic Insight</span>
            <span>🔓 Membuka Level 2</span>
          </div>
          <button class="btn-gold btn-lg" id="btn-accept-l1">✦ Accept Level & Pergi ke Healing Clinic ▸</button>
        </div>
      `;
      stageEl.querySelector('#btn-accept-l1')?.addEventListener('click', () => {
        sound.sparkle();
        stage = 'scene3_clinic_dialogue';
        render();
      });
    } else if (stage === 'scene3_clinic_dialogue') {
      stageEl.innerHTML = buildSceneBackdrop('Healing Clinic — Ruang Konsultasi', '🩺', 'Dr. Alden mendampingi Mira yang menunggu evaluasi terapi yang tepat.');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.scene3Dialogue, {
        onComplete: () => {
          stage = 'scene4_investigate';
          showToast('Case Notebook terbuka! Jelajahi 3 ruangan untuk mengumpulkan clue.', 'info');
          render();
        },
      });
    } else if (stage === 'scene4_investigate') {
      const allFound = collectedClues.size === LEVEL_1_CONTENT.clues.length;
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'clinic',
        title: 'Healing Clinic — Investigasi 3 Ruangan',
        questObjective: allFound
          ? 'Semua clue terkumpul! Klik tombol "Lanjut ke Puzzle A" atau bicara dengan Dr. Alden'
          : `Kumpulkan catatan pasien di 3 ruangan (${collectedClues.size}/3 Clue)`,
        startPos: { x: 50, y: 76 },
        decor: [
          { label: 'Meja Resepsionis', x: 50, y: 46, w: 18, h: 12, kind: 'desk', icon: '🏥' },
        ],
        hotspots: [
          {
            id: 'consultation_room',
            label: 'Consultation Room',
            icon: '📋',
            x: 22,
            y: 30,
            active: !collectedClues.has('clue_complaint'),
            completed: collectedClues.has('clue_complaint'),
            actionLabel: 'Inspect Patient & Notes',
            onInteract: () => openClueInspection(LEVEL_1_CONTENT.clues[0]),
          },
          {
            id: 'medical_archive',
            label: 'Medical Archive',
            icon: '🗂️',
            x: 50,
            y: 22,
            active: !collectedClues.has('clue_allergy'),
            completed: collectedClues.has('clue_allergy'),
            actionLabel: 'Buka Medical Archive',
            onInteract: () => openClueInspection(LEVEL_1_CONTENT.clues[1]),
          },
          {
            id: 'clinic_pharmacy',
            label: 'Clinic Pharmacy',
            icon: '💊',
            x: 78,
            y: 30,
            active: !collectedClues.has('clue_medication'),
            completed: collectedClues.has('clue_medication'),
            actionLabel: 'Periksa Clinic Pharmacy',
            onInteract: () => openClueInspection(LEVEL_1_CONTENT.clues[2]),
          },
          ...(allFound
            ? [
                {
                  id: 'proceed_puzzle_a',
                  label: 'Dr. Alden (Analisis Profil)',
                  icon: '⭐',
                  x: 50,
                  y: 62,
                  active: true,
                  actionLabel: 'Mulai Puzzle A: Patient Profile',
                  onInteract: () => {
                    sound.sparkle();
                    feedbackMsg = null;
                    showHintText = null;
                    stage = 'scene5_puzzleA';
                    render();
                  },
                },
              ]
            : []),
        ],
      });

      if (allFound) {
        const banner = document.createElement('div');
        banner.className = 'proceed-floating-bar';
        banner.innerHTML = `
          <span>✓ Case Notebook Mira lengkap (3/3 Clue)!</span>
          <button class="btn-gold" id="btn-go-puzzle-a">Lanjut ke Puzzle A: Patient Profile ▸</button>
        `;
        stageEl.appendChild(banner);
        banner.querySelector('#btn-go-puzzle-a')?.addEventListener('click', () => {
          sound.sparkle();
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene5_puzzleA';
          render();
        });
      }
    } else if (stage === 'scene5_puzzleA') {
      renderChoicePuzzle(stageEl, LEVEL_1_CONTENT.puzzleA, {
        showProfileSummary: true,
        onCorrect: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene6_intro';
          render();
        },
      });
    } else if (stage === 'scene6_intro') {
      stageEl.innerHTML = buildSceneBackdrop('Ruang Konsultasi — Tinjauan Terapi bersama Aurelia', '💊', 'Aurelia menyiapkan 4 kartu pilihan terapi untuk dianalisis terhadap profil Mira.');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.scene6IntroDialogue, {
        onComplete: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene6_puzzleB';
          render();
        },
      });
    } else if (stage === 'scene6_puzzleB') {
      renderTherapyCardsPuzzle(stageEl);
    } else if (stage === 'scene6_puzzleC') {
      renderChoicePuzzle(stageEl, LEVEL_1_CONTENT.puzzleC, {
        showProfileSummary: false,
        onCorrect: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene7_intro';
          render();
        },
      });
    } else if (stage === 'scene7_intro') {
      stageEl.innerHTML = buildSceneBackdrop('Ruang Konsultasi — Rencana Pemantauan Pasien', '📋', 'Menentukan parameter monitoring dan edukasi setelah terapi dipilih.');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.scene7IntroDialogue, {
        onComplete: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene7_puzzleD';
          render();
        },
      });
    } else if (stage === 'scene7_puzzleD') {
      renderChoicePuzzle(stageEl, LEVEL_1_CONTENT.puzzleD, {
        showProfileSummary: false,
        onCorrect: () => {
          feedbackMsg = null;
          showHintText = null;
          stage = 'scene8_complete';
          render();
        },
      });
    } else if (stage === 'scene8_complete') {
      stageEl.innerHTML = buildSceneBackdrop('Kasus Mira Terselesaikan!', '✨', 'Aurelia, Dr. Alden, dan Mira tersenyum lega berkat ketelitian analisismu.');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.scene8Dialogue, {
        onComplete: () => {
          const score = Math.max(70, 100 - mistakes * 7);
          const result = store.completeLevel('1', score, LEVEL_1_CONTENT.explanation);
          store.navigate('result', { result });
        },
      });
    }

    if (activeClueModal) {
      mountCluePopup(container.querySelector('#clue-modal-layer'), activeClueModal);
    }
  }

  function openClueInspection(clue) {
    activeClueModal = clue;
    render();
  }

  function mountCluePopup(layer, clue) {
    const already = collectedClues.has(clue.id);
    layer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <h3>${clue.icon} ${clue.locationName} — ${clue.title}</h3>
            <button class="modal-close-btn" id="clue-close">✕</button>
          </div>
          <div class="modal-body">
            <div class="clue-paper-box">
              <span class="badge-pill">${clue.notebookField}</span>
              <h4>${clue.summary}</h4>
              <p>${clue.detail}</p>
            </div>
            <div class="pip-mini-quote">
              <img src="./assets/images/pip_portrait.jpg" alt="Pip" />
              <p>"${clue.pipComment}"</p>
            </div>
            <div class="clue-modal-actions">
              <button class="btn-gold btn-lg" id="btn-collect-clue">
                ${already ? '✓ Sudah Tersimpan di Case Notebook' : '✦ Collect Clue ke Case Notebook'}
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
        collectedClues.add(clue.id);
        sound.clue();
        showToast(clue.systemNotice, 'success');
      } else {
        sound.click();
      }
      activeClueModal = null;
      render();
    });
  }

  function renderChoicePuzzle(stageEl, puzzle, { showProfileSummary, onCorrect }) {
    stageEl.innerHTML = `
      <div class="puzzle-panel">
        <div class="puzzle-head">
          <span class="badge-pill">APOTHECARIA · THERAPEUTICS</span>
          <h2>${puzzle.title}</h2>
          <p>${puzzle.instruction}</p>
        </div>

        ${
          showProfileSummary
            ? `
              <div class="profile-summary-grid">
                ${LEVEL_1_CONTENT.clues
                  .map(
                    (c) => `
                  <div class="ps-chip">
                    <span class="ps-head">${c.icon} ${c.notebookField} · ✓ Collected</span>
                    <strong>${c.summary}</strong>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
            : ''
        }

        ${puzzle.question ? `<div class="puzzle-question">${puzzle.question}</div>` : ''}

        <div class="puzzle-options-list">
          ${puzzle.options
            .map(
              (opt) => `
            <button class="puzzle-option-btn" data-opt="${opt.id}">
              <span class="opt-bullet">✦</span>
              <span>${opt.label}</span>
            </button>
          `
            )
            .join('')}
        </div>

        ${
          feedbackMsg
            ? `<div class="puzzle-feedback ${feedbackMsg.ok ? 'fb-ok' : 'fb-err'}">
                <strong>${feedbackMsg.ok ? '✓ Jawaban Tepat!' : '⚠ Perlu Ditinjau Kembali'}</strong>
                <p>${feedbackMsg.text}</p>
                ${
                  feedbackMsg.ok
                    ? `<button class="btn-gold" id="btn-puzzle-next">Lanjutkan ▸</button>`
                    : `<small>Kamu bisa membuka Case Notebook atau menekan "Hint Pip" lalu mencoba lagi tanpa mengulang level.</small>`
                }
              </div>`
            : ''
        }
      </div>
    `;

    stageEl.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const oid = btn.getAttribute('data-opt');
        const opt = puzzle.options.find((o) => o.id === oid);
        if (!opt) return;
        if (opt.isCorrect) {
          sound.success();
          feedbackMsg = { ok: true, text: opt.feedback };
        } else {
          sound.error();
          mistakes += 1;
          feedbackMsg = { ok: false, text: opt.feedback };
          showHintText = puzzle.hint;
        }
        render();
      });
    });

    stageEl.querySelector('#btn-puzzle-next')?.addEventListener('click', () => {
      sound.sparkle();
      onCorrect();
    });
  }

  function renderTherapyCardsPuzzle(stageEl) {
    const p = LEVEL_1_CONTENT.puzzleB;
    stageEl.innerHTML = `
      <div class="puzzle-panel">
        <div class="puzzle-head">
          <span class="badge-pill">PUZZLE B · THERAPY MATCH</span>
          <h2>${p.title}</h2>
          <p>${p.instruction}</p>
        </div>

        <div class="therapy-cards-grid">
          ${p.cards
            .map(
              (card) => `
            <button class="therapy-card" data-card="${card.id}">
              <div class="tc-top">
                <span class="tc-tag">${card.tag}</span>
              </div>
              <h4>${card.name}</h4>
              <p><strong>Indikasi:</strong> ${card.indication}</p>
              <p class="tc-safety"><strong>Catatan Profil:</strong> ${card.safetyNote}</p>
              <span class="tc-cta">Pilih Terapi Ini ▸</span>
            </button>
          `
            )
            .join('')}
        </div>

        ${
          feedbackMsg
            ? `<div class="puzzle-feedback ${feedbackMsg.ok ? 'fb-ok' : 'fb-err'}">
                <strong>${feedbackMsg.ok ? '✓ Pilihan Terapi Sesuai!' : '⚠ Evaluasi Keamanan / Kesesuaian'}</strong>
                <p>${feedbackMsg.text}</p>
                ${
                  feedbackMsg.ok
                    ? `<button class="btn-gold" id="btn-to-puzzle-c">Lanjut ke Puzzle C: Safety Check ▸</button>`
                    : `<small>Tinjau kembali Case Notebook Mira dan pilih opsi terapi lain.</small>`
                }
              </div>`
            : ''
        }
      </div>
    `;

    stageEl.querySelectorAll('[data-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-card');
        const card = p.cards.find((c) => c.id === cid);
        if (!card) return;
        if (card.isCorrect) {
          sound.success();
          feedbackMsg = { ok: true, text: card.feedback };
        } else {
          sound.error();
          mistakes += 1;
          feedbackMsg = { ok: false, text: card.feedback };
          showHintText = p.hint;
        }
        render();
      });
    });

    stageEl.querySelector('#btn-to-puzzle-c')?.addEventListener('click', () => {
      sound.sparkle();
      feedbackMsg = null;
      showHintText = null;
      stage = 'scene6_puzzleC';
      render();
    });
  }

  render();
  return clearExplorer;
}

function buildSceneBackdrop(title, icon, desc) {
  return `
    <div class="story-scene-backdrop">
      <div class="scene-card-visual">
        <div class="scene-big-icon">${icon}</div>
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
    </div>
  `;
}

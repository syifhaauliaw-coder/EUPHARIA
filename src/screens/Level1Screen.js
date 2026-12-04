// SCR-09 Gameplay Level 1: Teka-Teki Pasien Mira — Kerajaan Apothecaria (Bagian E, F, G)
// Fitur: Lingkungan ilustrasi nyata tiap ruangan, Pertanyaan terpisah dari Jawaban, Produk BPOM nyata (Sanmol/Proris/Ponstan/Aspilets),
// dan aturan SALAH MENJAWAB = ULANGI KASUS DARI AWAL!
import { LEVEL_1_CONTENT } from '../data/level1Content.js';
import { store, showToast } from '../state/store.js';
import { sound } from '../state/sound.js';
import { renderTopHud, bindTopHudEvents } from '../components/TopHud.js';
import { mountDialogue } from '../components/DialogueBox.js';
import { mountTopDownExplorer } from '../components/TopDownExplorer.js';

export function renderLevel1Screen(container) {
  let stage = 'arrival';
  // 'arrival' -> 'explore_town' -> 'aurelia_dlg' -> 'accept_card'
  // -> 'clinic_dlg' -> 'investigate_clinic' -> 'case_step' (stepIdx 0..3, subPhase 'question' | 'answer') -> 'complete_dlg'

  const collectedClues = new Set();
  let stepIdx = 0;
  let subPhase = 'question'; // 'question' | 'answer'
  let notebookOpen = false;
  let activeClueModal = null;
  let caseResets = 0;
  let answerResult = null; // { ok: boolean, feedback: string }
  let cleanupExplorer = null;

  function clearExplorer() {
    if (cleanupExplorer) {
      cleanupExplorer();
      cleanupExplorer = null;
    }
  }

  // Aturan E.6: Salah menjawab -> Ulangi kasus dari awal!
  function restartCaseFromStart() {
    caseResets += 1;
    collectedClues.clear();
    stepIdx = 0;
    subPhase = 'question';
    answerResult = null;
    activeClueModal = null;
    notebookOpen = false;
    stage = 'investigate_clinic';
    sound.click();
    showToast('Kasus diulang dari awal. Telaah kembali berkas di 3 ruangan klinik!', 'info');
    render();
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
                <small>Klinik Penyembuhan · ${collectedClues.size}/3 Berkas Terkumpul</small>
              </div>
            </div>
            ${LEVEL_1_CONTENT.clues
              .map((c) => {
                const has = collectedClues.has(c.id);
                return `
                  <div class="nb-entry ${has ? 'is-collected' : 'is-locked'}">
                    <div class="nb-entry-top">
                      <span>${c.icon} ${c.notebookField}</span>
                      <span class="nb-status">${has ? '✓ Tercatat' : '🔒 Belum Diperiksa'}</span>
                    </div>
                    ${
                      has
                        ? `<p><strong>${c.summary}</strong></p><p class="nb-detail">${c.detail}</p>`
                        : `<p class="nb-locked-text">Periksa <em>${c.locationName}</em> untuk membaca berkas ini.</p>`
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

    const stepProgress =
      stage === 'arrival' ? 8
      : stage === 'explore_town' ? 16
      : stage === 'aurelia_dlg' || stage === 'accept_card' ? 28
      : stage === 'clinic_dlg' ? 36
      : stage === 'investigate_clinic' ? 42 + collectedClues.size * 8
      : stage === 'case_step' ? 68 + stepIdx * 8
      : 100;

    container.innerHTML = `
      <div class="screen-gameplay theme-apothecaria">
        ${renderTopHud({
          activeRoute: 'gameplay',
          extraRightHtml: `
            <button class="hud-action-pill" id="btn-open-notebook">📒 Catatan Kasus (${collectedClues.size}/3)</button>
          `,
        })}

        <div class="gameplay-subbar">
          <div class="gp-level-tag">🌿 Level 1 · ${LEVEL_1_CONTENT.title}</div>
          <div class="gp-progress-wrap">
            <span>Progres Kasus</span>
            <div class="progress-track"><div class="progress-fill" style="width:${stepProgress}%"></div></div>
          </div>
          <button class="btn-ghost-sm" id="gp-exit-world">← Kembali ke Apothecaria</button>
        </div>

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
        title: 'Alun-Alun Kota Apothecaria',
        questObjective: 'Masuk ke Apotek Kerajaan untuk menemui Aurelia',
        startPos: { x: 50, y: 80 },
        decor: [
          { label: 'Air Mancur Kristal', x: 50, y: 54, w: 15, h: 15, kind: 'fountain', icon: '⛲' },
          { label: 'Taman Herbal', x: 80, y: 74, w: 17, h: 15, kind: 'garden', icon: '🌸' },
        ],
        hotspots: [
          {
            id: 'royal_apothecary',
            label: 'Apotek Kerajaan',
            icon: '🏛️',
            x: 32,
            y: 30,
            active: true,
            actionLabel: 'Masuk Apotek Kerajaan',
            onInteract: () => {
              sound.sparkle();
              stage = 'aurelia_dlg';
              render();
            },
          },
          {
            id: 'healing_clinic_wait',
            label: 'Klinik Penyembuhan',
            icon: '🩺',
            x: 72,
            y: 32,
            active: false,
            actionLabel: 'Lihat Klinik',
            onInteract: () => showToast('Temui Aurelia di Apotek Kerajaan terlebih dahulu!', 'info'),
          },
        ],
      });
    } else if (stage === 'aurelia_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.apothecary, 'Apotek Kerajaan — Ruang Kerja Aurelia');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.aureliaDialogue, {
        onChoice: (choiceId) => {
          if (choiceId === 'more') {
            mountDialogue(dlgEl, LEVEL_1_CONTENT.aureliaExtraInfo, {
              onComplete: () => {
                stage = 'accept_card';
                render();
              },
            });
          } else {
            stage = 'accept_card';
            render();
          }
        },
      });
    } else if (stage === 'accept_card') {
      stageEl.innerHTML = `
        <div class="env-stage-card" style="background-image:url('${LEVEL_1_CONTENT.environments.apothecary}')">
          <div class="env-stage-scrim"></div>
          <div class="quest-accept-card">
            <span class="badge-pill">APOTHECARIA · TERAPEUTIKA</span>
            <h2>Level 1 · ${LEVEL_1_CONTENT.title}</h2>
            <ul class="obj-list">
              ${LEVEL_1_CONTENT.objectives.map((o) => `<li>✦ ${o}</li>`).join('')}
            </ul>
            <div class="case-rule-notice">
              ⚠ <strong>Aturan Kasus:</strong> Telaah berkas pasien dengan cermat. Jika salah memilih jawaban, kasus akan diulang dari awal!
            </div>
            <div class="reward-preview-strip">
              <span>⭐ +150 XP</span>
              <span>🪙 +20 Koin</span>
              <span>💎 Kristal Wawasan Terapi</span>
            </div>
            <button class="btn-gold btn-lg" id="btn-accept-l1">✦ Terima Misi & Menuju Klinik Penyembuhan ▸</button>
          </div>
        </div>
      `;
      stageEl.querySelector('#btn-accept-l1')?.addEventListener('click', () => {
        sound.sparkle();
        stage = 'clinic_dlg';
        render();
      });
    } else if (stage === 'clinic_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.clinic, 'Klinik Penyembuhan — Ruang Konsultasi');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.clinicDialogue, {
        onComplete: () => {
          stage = 'investigate_clinic';
          showToast('Jelajahi 3 ruangan klinik untuk mengumpulkan berkas pasien Mira!', 'info');
          render();
        },
      });
    } else if (stage === 'investigate_clinic') {
      const allFound = collectedClues.size === LEVEL_1_CONTENT.clues.length;
      cleanupExplorer = mountTopDownExplorer(stageEl, {
        theme: 'clinic',
        bgImage: LEVEL_1_CONTENT.environments.clinic,
        title: 'Klinik Penyembuhan — Investigasi Berkas Pasien',
        questObjective: allFound
          ? 'Semua berkas lengkap! Temui dr. Alden atau klik "Mulai Analisis Kasus"'
          : `Periksa 3 ruangan klinik (${collectedClues.size}/3 berkas)`,
        startPos: { x: 50, y: 78 },
        hotspots: [
          {
            id: 'consultation_room',
            label: 'Ruang Konsultasi',
            icon: '📋',
            x: 22,
            y: 34,
            active: !collectedClues.has('clue_complaint'),
            completed: collectedClues.has('clue_complaint'),
            actionLabel: 'Periksa Lembar Konsultasi',
            onInteract: () => {
              activeClueModal = LEVEL_1_CONTENT.clues[0];
              render();
            },
          },
          {
            id: 'medical_archive',
            label: 'Ruang Arsip Medis',
            icon: '🗂️',
            x: 50,
            y: 24,
            active: !collectedClues.has('clue_history'),
            completed: collectedClues.has('clue_history'),
            actionLabel: 'Buka Arsip Rekam Medis',
            onInteract: () => {
              activeClueModal = LEVEL_1_CONTENT.clues[1];
              render();
            },
          },
          {
            id: 'clinic_pharmacy',
            label: 'Apotek Klinik',
            icon: '💊',
            x: 78,
            y: 34,
            active: !collectedClues.has('clue_medication'),
            completed: collectedClues.has('clue_medication'),
            actionLabel: 'Cek Daftar Obat Rutin',
            onInteract: () => {
              activeClueModal = LEVEL_1_CONTENT.clues[2];
              render();
            },
          },
          ...(allFound
            ? [
                {
                  id: 'start_analysis',
                  label: 'dr. Alden & Aurelia',
                  icon: '⭐',
                  x: 50,
                  y: 60,
                  active: true,
                  actionLabel: 'Mulai Analisis Kasus',
                  onInteract: () => {
                    sound.sparkle();
                    stepIdx = 0;
                    subPhase = 'question';
                    answerResult = null;
                    stage = 'case_step';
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
          <span>✓ Ketiga berkas klinis Mira telah lengkap di Catatan Kasus!</span>
          <button class="btn-gold" id="btn-start-case-steps">Mulai Analisis Kasus ▸</button>
        `;
        stageEl.appendChild(bar);
        bar.querySelector('#btn-start-case-steps')?.addEventListener('click', () => {
          sound.sparkle();
          stepIdx = 0;
          subPhase = 'question';
          answerResult = null;
          stage = 'case_step';
          render();
        });
      }
    } else if (stage === 'case_step') {
      renderSeparatedCaseStep(stageEl, LEVEL_1_CONTENT.steps[stepIdx]);
    } else if (stage === 'complete_dlg') {
      stageEl.innerHTML = buildVisualScene(LEVEL_1_CONTENT.environments.apothecary, 'Keputusan Terapi Mira Tuntas!');
      mountDialogue(dlgEl, LEVEL_1_CONTENT.completionDialogue, {
        onComplete: () => {
          const score = Math.max(70, 100 - caseResets * 10);
          const result = store.completeLevel('1', score, LEVEL_1_CONTENT.explanation);
          store.navigate('result', { result });
        },
      });
    }

    if (activeClueModal) {
      mountCluePopup(container.querySelector('#clue-modal-layer'), activeClueModal);
    }
  }

  // Pemisahan Bagian PERTANYAAN dan Bagian JAWABAN (Bagian E.3, E.4, E.5, E.6)
  function renderSeparatedCaseStep(stageEl, step) {
    if (subPhase === 'question') {
      stageEl.innerHTML = `
        <div class="env-stage-card" style="background-image:url('${step.bg}')">
          <div class="env-stage-scrim"></div>
          <div class="question-brief-card fade-in-up">
            <div class="step-pill-row">
              <span class="badge-pill">${step.badge}</span>
              <span class="phase-indicator">Langkah A · Pahami Pertanyaan</span>
            </div>
            <h2>${step.questionTitle}</h2>
            <p class="question-context">${step.questionContext}</p>
            <div class="question-callout">
              <span class="q-mark">?</span>
              <p>${step.questionPrompt}</p>
            </div>
            <div class="question-brief-actions">
              <button class="btn-secondary" id="btn-review-nb">📒 Telaah Catatan Kasus</button>
              <button class="btn-gold btn-lg" id="btn-proceed-answer">Lanjut ke Pilihan Jawaban ▸</button>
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
      // Phase: ANSWER
      const locked = Boolean(answerResult);
      stageEl.innerHTML = `
        <div class="env-stage-card" style="background-image:url('${step.bg}')">
          <div class="env-stage-scrim"></div>
          <div class="puzzle-panel fade-in-up">
            <div class="step-pill-row">
              <span class="badge-pill">${step.badge}</span>
              <span class="phase-indicator">Langkah B · Tentukan Jawaban</span>
            </div>
            <div class="answer-top-row">
              <h2>${step.answerHeader}</h2>
              ${!locked ? `<button class="btn-secondary btn-sm" id="btn-back-question">← Baca Pertanyaan</button>` : ''}
            </div>

            ${
              step.isProductCards
                ? `
                  <div class="therapy-cards-grid">
                    ${step.options
                      .map(
                        (opt) => `
                      <button class="therapy-card" data-ans="${opt.id}" ${locked ? 'disabled' : ''}>
                        <span class="tc-tag">${opt.meta}</span>
                        <h4>${opt.name}</h4>
                        <div class="tc-active-ing">Zat aktif: <strong>${opt.activeIngredient}</strong></div>
                        <p>${opt.desc}</p>
                        <span class="tc-cta">Pilih Produk Ini ▸</span>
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
                      <button class="puzzle-option-btn" data-ans="${opt.id}" ${locked ? 'disabled' : ''}>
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
                    <strong>${answerResult.ok ? '✓ Keputusan Tepat!' : '✕ Keputusan Belum Tepat — Kasus Harus Diulang'}</strong>
                    <p>${answerResult.feedback}</p>
                    <div class="fb-action-row">
                      ${
                        answerResult.ok
                          ? `<button class="btn-gold btn-lg" id="btn-next-step">
                              ${stepIdx < LEVEL_1_CONTENT.steps.length - 1 ? 'Lanjut ke Tahap Berikutnya ▸' : 'Selesaikan Kasus ✦'}
                            </button>`
                          : `<button class="btn-danger btn-lg" id="btn-restart-case">↻ Ulangi Kasus dari Awal</button>`
                      }
                    </div>
                  </div>`
                : ''
            }
          </div>
        </div>
      `;

      stageEl.querySelector('#btn-back-question')?.addEventListener('click', () => {
        sound.click();
        subPhase = 'question';
        render();
      });

      stageEl.querySelectorAll('[data-ans]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (locked) return;
          const id = btn.getAttribute('data-ans');
          const opt = step.options.find((o) => o.id === id);
          if (!opt) return;
          if (opt.isCorrect) {
            sound.success();
            answerResult = { ok: true, feedback: opt.feedback };
          } else {
            sound.error();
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

      stageEl.querySelector('#btn-restart-case')?.addEventListener('click', () => {
        restartCaseFromStart();
      });
    }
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
                ${already ? '✓ Sudah di Catatan Kasus' : '✦ Simpan ke Catatan Kasus'}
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

  render();
  return clearExplorer;
}

function buildVisualScene(bgUrl, locationLabel) {
  return `
    <div class="full-visual-scene" style="background-image:url('${bgUrl}')">
      <div class="scene-location-ribbon">📍 ${locationLabel}</div>
    </div>
  `;
}

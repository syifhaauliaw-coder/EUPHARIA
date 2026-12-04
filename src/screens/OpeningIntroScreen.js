// SCR-04: Film Pembuka Sinematik Mengalir Alami — TANPA "Scene 1 / Scene 2", Transisi Crossfade & Musik (Bagian C)
import { INTRO_BEATS, INTRO_TOTAL_SECONDS } from '../data/introScript.js';
import { store } from '../state/store.js';
import { sound } from '../state/sound.js';

export function renderOpeningIntroScreen(container) {
  let elapsed = 0;
  let lastBeatId = null;
  let paused = false;
  let finished = false;
  let intervalId = null;
  let activeBgSlot = 0;

  container.innerHTML = `
    <div class="screen-intro-cinema" id="cinema-root">
      <!-- Dual-layer crossfade background for seamless movie transitions -->
      <div class="cinema-bg-layer is-visible" id="cinema-bg-0"></div>
      <div class="cinema-bg-layer" id="cinema-bg-1"></div>
      <div class="cinema-atmo-layer" id="cinema-atmo"></div>

      <!-- Magical floating light motes & 5-kingdom convergence beams -->
      <div class="cinema-motes" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="cinema-beams" id="cinema-beams" aria-hidden="true">
        <i style="--beam-col:#49A9A1; --rot:-55deg"></i>
        <i style="--beam-col:#2E9E76; --rot:-25deg"></i>
        <i style="--beam-col:#7BA87E; --rot:0deg"></i>
        <i style="--beam-col:#3CB8C8; --rot:25deg"></i>
        <i style="--beam-col:#DCE6F5; --rot:55deg"></i>
      </div>

      <!-- Subtle film-style controls in corner (NO Scene 1/2 labels!) -->
      <div class="cinema-controls-top">
        <button class="cinema-btn" id="btn-cinema-pause">⏸ Jeda</button>
        <button class="cinema-btn" id="btn-cinema-skip">Lewati ⏭</button>
      </div>

      <!-- Center visual focal crystal & cinematic title -->
      <div class="cinema-focal">
        <div class="pharmacrystal-orb" id="cinema-crystal">
          <div class="crystal-facet"></div>
        </div>
        <h1 class="cinema-title" id="cinema-title"></h1>
        <div class="cinema-subtitle-tag" id="cinema-subtag"></div>
        <div class="cinema-cta-wrap" id="cinema-cta" style="display:none;">
          <button class="btn-gold btn-xl" id="btn-begin-journey">✦ Mulai Perjalananmu ▸</button>
        </div>
      </div>

      <!-- Subtle cinema letterbox bottom narrative & thin progress hairline -->
      <div class="cinema-bottom">
        <p class="cinema-caption" id="cinema-caption"></p>
        <div class="cinema-hairline">
          <div class="cinema-hairline-fill" id="cinema-progress" style="width:0%"></div>
        </div>
      </div>
    </div>
  `;

  const bg0 = container.querySelector('#cinema-bg-0');
  const bg1 = container.querySelector('#cinema-bg-1');
  const atmoEl = container.querySelector('#cinema-atmo');
  const beamsEl = container.querySelector('#cinema-beams');
  const crystalEl = container.querySelector('#cinema-crystal');
  const titleEl = container.querySelector('#cinema-title');
  const subtagEl = container.querySelector('#cinema-subtag');
  const captionEl = container.querySelector('#cinema-caption');
  const ctaEl = container.querySelector('#cinema-cta');
  const progEl = container.querySelector('#cinema-progress');
  const pauseBtn = container.querySelector('#btn-cinema-pause');

  sound.startAmbient();

  function transitionToBeat(beat) {
    if (!beat || beat.id === lastBeatId) return;
    lastBeatId = beat.id;

    // Crossfade between bg0 and bg1 with smooth Ken Burns camera motion
    const nextSlot = activeBgSlot === 0 ? 1 : 0;
    const incoming = nextSlot === 0 ? bg0 : bg1;
    const outgoing = activeBgSlot === 0 ? bg1 : bg0;
    incoming.style.backgroundImage = `url('${beat.bg}')`;
    incoming.className = `cinema-bg-layer ${beat.camera} is-visible`;
    outgoing.classList.remove('is-visible');
    activeBgSlot = nextSlot;

    atmoEl.className = `cinema-atmo-layer ${beat.atmosphere}`;
    crystalEl.className = `pharmacrystal-orb state-${beat.crystalState}`;
    crystalEl.style.setProperty('--orb-accent', beat.accent);
    beamsEl.classList.toggle('is-active', beat.crystalState === 'awakening' || beat.crystalState === 'radiant');

    titleEl.textContent = beat.title || '';
    titleEl.classList.remove('cinema-fade-in');
    void titleEl.offsetWidth;
    if (beat.title) titleEl.classList.add('cinema-fade-in');

    subtagEl.textContent = beat.subtitle || '';
    subtagEl.style.display = beat.subtitle ? 'block' : 'none';

    captionEl.textContent = beat.caption || '';
    captionEl.style.opacity = beat.caption ? '1' : '0';

    if (beat.caption) {
      const voEnabled = store.state?.settings?.voiceOverEnabled ?? true;
      sound.speak(beat.caption, voEnabled);
    }

    if (beat.id === 'reveal') {
      sound.fanfare();
      ctaEl.style.display = 'flex';
    }
  }

  function finishIntro() {
    clearInterval(intervalId);
    sound.stopSpeech();
    sound.stopAmbient();
    store.markIntroSeen();
    sound.sparkle();
    store.navigate('hub');
  }

  function tick() {
    if (paused || finished) return;
    elapsed += 0.25;
    if (elapsed >= INTRO_TOTAL_SECONDS) {
      elapsed = INTRO_TOTAL_SECONDS;
      finished = true;
      ctaEl.style.display = 'flex';
      clearInterval(intervalId);
    }
    progEl.style.width = `${(elapsed / INTRO_TOTAL_SECONDS) * 100}%`;

    const beat =
      INTRO_BEATS.find((b) => elapsed >= b.start && elapsed < b.end) ||
      INTRO_BEATS[INTRO_BEATS.length - 1];
    transitionToBeat(beat);
  }

  transitionToBeat(INTRO_BEATS[0]);
  intervalId = setInterval(tick, 250);

  pauseBtn?.addEventListener('click', () => {
    sound.click();
    paused = !paused;
    pauseBtn.textContent = paused ? '▶ Lanjut' : '⏸ Jeda';
    if (paused) {
      sound.stopSpeech();
      sound.stopAmbient();
    } else {
      sound.startAmbient();
    }
  });

  container.querySelector('#btn-cinema-skip')?.addEventListener('click', () => {
    sound.click();
    finishIntro();
  });

  container.querySelector('#btn-begin-journey')?.addEventListener('click', () => {
    finishIntro();
  });

  return () => {
    clearInterval(intervalId);
    sound.stopSpeech();
    sound.stopAmbient();
  };
}

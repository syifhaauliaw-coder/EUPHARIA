// Synthesizer Audio Fantasi & Musik Suasana Per Kerajaan (Bagian H)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ambientTimer = null;
    this.currentTheme = null;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (!this.enabled) {
      this.stopAmbient();
      this.stopSpeech();
    }
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _playTone(freq, duration = 0.16, type = 'sine', volume = 0.065, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0004, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  click() {
    this._playTone(587.33, 0.08, 'triangle', 0.05);
  }

  hover() {
    this._playTone(880, 0.06, 'sine', 0.025);
  }

  door() {
    this._playTone(392.0, 0.14, 'triangle', 0.055, 0);
    this._playTone(523.25, 0.18, 'sine', 0.055, 0.08);
    this._playTone(659.25, 0.25, 'sine', 0.05, 0.16);
  }

  bubble() {
    this._playTone(340, 0.09, 'sine', 0.06, 0);
    this._playTone(490, 0.11, 'sine', 0.055, 0.06);
    this._playTone(660, 0.14, 'triangle', 0.05, 0.12);
  }

  sparkle() {
    this._playTone(783.99, 0.16, 'sine', 0.055, 0);
    this._playTone(1046.5, 0.22, 'sine', 0.05, 0.07);
  }

  clue() {
    this._playTone(523.25, 0.14, 'triangle', 0.065, 0);
    this._playTone(659.25, 0.14, 'triangle', 0.065, 0.08);
    this._playTone(783.99, 0.28, 'sine', 0.07, 0.16);
  }

  success() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) =>
      this._playTone(n, 0.24, 'triangle', 0.068, idx * 0.08)
    );
  }

  fanfare() {
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((n, idx) =>
      this._playTone(n, 0.34, 'sine', 0.07, idx * 0.09)
    );
  }

  error() {
    this._playTone(255, 0.18, 'sawtooth', 0.038, 0);
    this._playTone(205, 0.24, 'sawtooth', 0.038, 0.11);
  }

  coin() {
    this._playTone(987.77, 0.1, 'sine', 0.065, 0);
    this._playTone(1318.51, 0.22, 'sine', 0.065, 0.07);
  }

  // Musik suasana lembut berbeda untuk setiap kerajaan
  startAmbient(theme = 'cinema') {
    if (this.currentTheme === theme && this.ambientTimer) return;
    this.stopAmbient();
    if (!this.enabled) return;
    this.currentTheme = theme;

    const themeChords = {
      cinema: {
        tempo: 2800,
        wave: 'sine',
        bars: [
          [261.63, 329.63, 392.0, 493.88],
          [220.0, 261.63, 329.63, 392.0],
          [174.61, 220.0, 261.63, 329.63],
          [196.0, 246.94, 293.66, 392.0],
        ],
      },
      apothecaria: {
        tempo: 3200,
        wave: 'sine',
        bars: [
          [293.66, 369.99, 440.0, 587.33],
          [246.94, 293.66, 369.99, 493.88],
          [196.0, 246.94, 293.66, 440.0],
          [220.0, 277.18, 329.63, 440.0],
        ],
      },
      alchemora: {
        tempo: 2600,
        wave: 'triangle',
        bars: [
          [220.0, 261.63, 329.63, 493.88],
          [174.61, 220.0, 261.63, 440.0],
          [246.94, 293.66, 369.99, 523.25],
          [196.0, 246.94, 329.63, 493.88],
        ],
      },
      hub: {
        tempo: 3400,
        wave: 'sine',
        bars: [
          [261.63, 329.63, 392.0, 523.25],
          [220.0, 261.63, 329.63, 440.0],
          [196.0, 246.94, 293.66, 392.0],
        ],
      },
    };

    const cfg = themeChords[theme] || themeChords.cinema;
    let step = 0;
    const playBar = () => {
      if (!this.enabled) return;
      const chord = cfg.bars[step % cfg.bars.length];
      chord.forEach((f, idx) => {
        this._playTone(f, cfg.tempo / 1000, cfg.wave, 0.017, idx * 0.22);
      });
      this._playTone(chord[3] * 1.5, 1.0, 'sine', 0.012, 1.2);
      step += 1;
    };
    playBar();
    this.ambientTimer = setInterval(playBar, cfg.tempo);
  }

  stopAmbient() {
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    this.currentTheme = null;
  }

  speak(text, enabled = true) {
    if (!this.enabled || !enabled || !text || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'id-ID';
      utter.rate = 0.96;
      utter.pitch = 1.03;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  stopSpeech() {
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }
}

export const sound = new SoundEngine();

// Synthesizer Audio Fantasi & Musik Sinematik Web Audio API

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ambientTimer = null;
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

  _playTone(freq, duration = 0.16, type = 'sine', volume = 0.07, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  click() {
    this._playTone(587.33, 0.08, 'triangle', 0.055);
  }

  sparkle() {
    this._playTone(783.99, 0.16, 'sine', 0.055, 0);
    this._playTone(1046.5, 0.2, 'sine', 0.05, 0.07);
  }

  clue() {
    this._playTone(523.25, 0.14, 'triangle', 0.065, 0);
    this._playTone(659.25, 0.14, 'triangle', 0.065, 0.08);
    this._playTone(783.99, 0.26, 'sine', 0.075, 0.16);
  }

  success() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) =>
      this._playTone(n, 0.24, 'triangle', 0.07, idx * 0.08)
    );
  }

  fanfare() {
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((n, idx) =>
      this._playTone(n, 0.34, 'sine', 0.075, idx * 0.09)
    );
  }

  error() {
    this._playTone(255, 0.18, 'sawtooth', 0.04, 0);
    this._playTone(205, 0.24, 'sawtooth', 0.04, 0.11);
  }

  coin() {
    this._playTone(987.77, 0.1, 'sine', 0.065, 0);
    this._playTone(1318.51, 0.22, 'sine', 0.065, 0.07);
  }

  // Musik fantasi orkestral lembut untuk Opening Cinematic
  startAmbient() {
    this.stopAmbient();
    if (!this.enabled) return;
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G
    ];
    let step = 0;
    const playBar = () => {
      if (!this.enabled) return;
      const chord = chords[step % chords.length];
      chord.forEach((f, idx) => {
        this._playTone(f, 2.5, 'sine', 0.025, idx * 0.18);
      });
      this._playTone(chord[3] * 2, 1.2, 'triangle', 0.018, 1.1);
      step += 1;
    };
    playBar();
    this.ambientTimer = setInterval(playBar, 2800);
  }

  stopAmbient() {
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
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

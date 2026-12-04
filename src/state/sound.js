// Procedural Fantasy Web Audio Synthesizer (zero external audio dependencies)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (!this.enabled && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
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

  _playTone(freq, duration = 0.14, type = 'sine', volume = 0.08, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this._playTone(587.33, 0.08, 'triangle', 0.06);
  }

  sparkle() {
    this._playTone(783.99, 0.15, 'sine', 0.06, 0);
    this._playTone(1046.5, 0.18, 'sine', 0.05, 0.06);
  }

  clue() {
    this._playTone(523.25, 0.14, 'triangle', 0.07, 0);
    this._playTone(659.25, 0.14, 'triangle', 0.07, 0.08);
    this._playTone(783.99, 0.24, 'sine', 0.08, 0.16);
  }

  success() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this._playTone(n, 0.22, 'triangle', 0.075, idx * 0.08));
  }

  fanfare() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    notes.forEach((n, idx) => this._playTone(n, 0.3, 'sine', 0.08, idx * 0.09));
  }

  error() {
    this._playTone(260, 0.15, 'sawtooth', 0.045, 0);
    this._playTone(215, 0.2, 'sawtooth', 0.045, 0.1);
  }

  coin() {
    this._playTone(987.77, 0.1, 'sine', 0.07, 0);
    this._playTone(1318.51, 0.22, 'sine', 0.07, 0.07);
  }

  speak(text, enabled = true) {
    if (!this.enabled || !enabled || !text || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.94;
      utter.pitch = 1.02;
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

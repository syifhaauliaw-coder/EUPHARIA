// Synthesizer Audio Fantasi, Musik Suasana Per Kerajaan, & Storyteller Voice-Over Profesional
// Fitur: pemilihan suara narator paling hangat/natural, audio ducking saat narasi, & sinkronisasi selesai bicara (onEnd).

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ambientTimer = null;
    this.currentTheme = null;
    this.duckFactor = 1.0;
    this.cachedVoice = null;
    this._speechToken = 0;

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const refreshVoice = () => {
        this.cachedVoice = this._pickBestStorytellerVoice();
      };
      refreshVoice();
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoice);
    }
  }

  _pickBestStorytellerVoice() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const idVoices = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('id'));
    if (idVoices.length) {
      // Prioritaskan suara neural/natural hangat (Edge Ardi/Gadis Natural, Google Bahasa Indonesia)
      const preferredOrder = [
        /ardi.*natural|ardi.*online/i,
        /gadis.*natural|gadis.*online/i,
        /google.*bahasa|google.*indones/i,
        /natural|neural|online/i,
        /ardi|andika|damayanti/i,
      ];
      for (const rx of preferredOrder) {
        const hit = idVoices.find((v) => rx.test(v.name));
        if (hit) return hit;
      }
      return idVoices[0];
    }
    return voices.find((v) => /natural|neural|google/i.test(v.name)) || voices[0];
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (!this.enabled) {
      this.stopAmbient();
      this.stopSpeech();
    }
  }

  setDucking(isSpeaking) {
    this.duckFactor = isSpeaking ? 0.45 : 1.0;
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

  _playTone(freq, duration = 0.16, type = 'sine', volume = 0.065, delay = 0, useDuck = false) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const finalVol = Math.max(0.002, volume * (useDuck ? this.duckFactor : 1.0));
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0004, now);
    gain.gain.exponentialRampToValueAtTime(finalVol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  click() {
    this._playTone(587.33, 0.08, 'triangle', 0.05);
  }

  hover() {
    this._playTone(880, 0.06, 'sine', 0.025);
  }

  door() {
    this._playTone(392.0, 0.16, 'triangle', 0.05, 0);
    this._playTone(523.25, 0.2, 'sine', 0.05, 0.08);
    this._playTone(659.25, 0.28, 'sine', 0.045, 0.16);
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
      this._playTone(n, 0.4, 'sine', 0.068, idx * 0.1)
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

  // Efek suara sinematik khusus film pembuka
  playStormSwell() {
    this._playTone(98.0, 1.8, 'sine', 0.085, 0);
    this._playTone(130.81, 1.5, 'triangle', 0.05, 0.15);
    this._playTone(185.0, 0.9, 'sawtooth', 0.025, 0.4);
  }

  playKingdomWhoosh() {
    this._playTone(392.0, 0.35, 'sine', 0.038, 0);
    this._playTone(587.33, 0.42, 'sine', 0.035, 0.09);
    this._playTone(880.0, 0.5, 'sine', 0.028, 0.18);
  }

  playConvergenceRise() {
    [261.63, 329.63, 392.0, 523.25, 659.25, 783.99].forEach((f, i) =>
      this._playTone(f, 0.9, 'sine', 0.045, i * 0.12)
    );
  }

  // Musik suasana orkestral lembut dengan ducking otomatis saat narator berbicara
  startAmbient(theme = 'cinema') {
    if (this.currentTheme === theme && this.ambientTimer) return;
    this.stopAmbient();
    if (!this.enabled) return;
    this.currentTheme = theme;

    const themeChords = {
      cinema: {
        tempo: 3000,
        wave: 'sine',
        bars: [
          [196.0, 261.63, 329.63, 392.0, 493.88],
          [174.61, 220.0, 261.63, 329.63, 392.0],
          [146.83, 220.0, 261.63, 329.63, 440.0],
          [196.0, 246.94, 293.66, 392.0, 493.88],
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
          [196.0, 246.94, 293.66, 493.88],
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
        this._playTone(f, cfg.tempo / 950, cfg.wave, 0.019, idx * 0.22, true);
      });
      this._playTone(chord[chord.length - 1] * 1.5, 1.2, 'sine', 0.011, 1.35, true);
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

  /**
   * Storyteller Voice-Over Sinematik:
   * - Memilih suara neural hangat/dalam terbaik yang tersedia di browser.
   * - Artikulasi lambat, dalam, dramatis, dengan jeda alami antar kalimat.
   * - Memanggil onDone() TEPAT setelah narator selesai berbicara (tidak pernah memotong kalimat!).
   */
  narrate(text, { enabled = true, rate = 0.87, pitch = 0.86, onDone = null } = {}) {
    this.stopSpeech();
    const token = ++this._speechToken;

    if (!text) {
      onDone?.();
      return;
    }

    const words = text.trim().split(/\s+/).length;
    const fallbackMs = Math.max(3600, Math.round(words * 560 + 1200));

    if (!this.enabled || !enabled || typeof window === 'undefined' || !window.speechSynthesis) {
      this._fallbackTimer = setTimeout(() => {
        if (token === this._speechToken) onDone?.();
      }, fallbackMs);
      return;
    }

    const voice = this.cachedVoice || this._pickBestStorytellerVoice();
    this.cachedVoice = voice;

    // Pecah menjadi frasa kalimat agar ada tarikan napas alami dan artikulasi lebih jelas
    const clauses = text
      .split(/(?<=[.!?;—])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    let finished = false;
    const finishOnce = () => {
      if (finished || token !== this._speechToken) return;
      finished = true;
      clearTimeout(safetyTimer);
      this.setDucking(false);
      onDone?.();
    };

    // Pengaman apabila browser tidak menembak event onend (jarang terjadi, tapi menjamin film tidak macet)
    const safetyTimer = setTimeout(finishOnce, Math.max(12000, words * 950 + 4500));

    this.setDucking(true);

    const speakClause = (idx) => {
      if (token !== this._speechToken) return;
      if (idx >= clauses.length) {
        finishOnce();
        return;
      }
      try {
        const utter = new SpeechSynthesisUtterance(clauses[idx]);
        if (voice) utter.voice = voice;
        utter.lang = voice?.lang || 'id-ID';
        utter.rate = rate;
        utter.pitch = pitch;
        utter.volume = 1.0;

        utter.onend = () => {
          if (token !== this._speechToken) return;
          if (idx < clauses.length - 1) {
            setTimeout(() => speakClause(idx + 1), 240);
          } else {
            finishOnce();
          }
        };
        utter.onerror = () => {
          finishOnce();
        };
        window.speechSynthesis.speak(utter);
      } catch (_) {
        finishOnce();
      }
    };

    speakClause(0);
  }

  pauseSpeech() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.pause();
      } catch (_) {}
    }
  }

  resumeSpeech() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.resume();
      } catch (_) {}
    }
  }

  stopSpeech() {
    this._speechToken += 1;
    clearTimeout(this._fallbackTimer);
    this.setDucking(false);
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }
}

export const sound = new SoundEngine();

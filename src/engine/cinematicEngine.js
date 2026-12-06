// EUPHARIA 60fps Speech-Synchronized Fantasy Film Cinematography Engine
// Adegan TIDAK pernah berpindah sebelum narator selesai berbicara + jeda napas musikal alami!
import { getChibiSpriteSrc } from '../components/AvatarRenderer.js';

export const FILM_ACTS = [
  {
    id: 'overflight',
    voSrc: './assets/audio/vo_overflight.mp3',
    minDuration: 5.5,
    breathAfterSpeech: 0.9,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/cinema_sanctuary.jpg',
    camStart: { zoom: 1.24, panX: -0.05, panY: -0.04 },
    camEnd: { zoom: 1.04, panX: 0.04, panY: 0.03 },
    vfx: 'dawn',
    accent: '#D6B66C',
    crystal: 'radiant',
    title: '',
    subtitle: '',
    caption: 'Di balik cakrawala dunia biasa, terhampar Eupharia. Negeri melayang tempat ilmu farmasi menjaga nyala kehidupan.',
  },
  {
    id: 'imbalance',
    voSrc: './assets/audio/vo_imbalance.mp3',
    minDuration: 6.0,
    breathAfterSpeech: 1.0,
    rate: 0.94,
    pitch: 1.0,
    bg: './assets/images/cinema_imbalance.jpg',
    camStart: { zoom: 1.04, panX: 0, panY: 0.02 },
    camEnd: { zoom: 1.26, panX: 0, panY: -0.04 },
    vfx: 'storm',
    accent: '#C18EBE',
    crystal: 'shatter',
    title: 'The Great Imbalance',
    subtitle: '',
    caption: 'Namun kekuatan misterius meredupkan The Pharmacrystal. Lima cahaya pengetahuannya pecah dan terpencar ke penjuru langit.',
  },
  {
    id: 'apothecaria',
    voSrc: './assets/audio/vo_apothecaria.mp3',
    minDuration: 4.0,
    breathAfterSpeech: 0.8,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/world_apothecaria.jpg',
    camStart: { zoom: 1.16, panX: -0.07, panY: 0.01 },
    camEnd: { zoom: 1.05, panX: 0.06, panY: -0.02 },
    vfx: 'petals',
    accent: '#49A9A1',
    crystal: 'pip-flight',
    title: 'Apothecaria',
    subtitle: 'Therapeutics',
    caption: 'Apothecaria. Tempat seni penyembuhan memulihkan kehidupan.',
  },
  {
    id: 'alchemora',
    voSrc: './assets/audio/vo_alchemora.mp3',
    minDuration: 4.0,
    breathAfterSpeech: 0.8,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/world_alchemora.jpg',
    camStart: { zoom: 1.06, panX: 0.07, panY: 0.02 },
    camEnd: { zoom: 1.18, panX: -0.05, panY: -0.02 },
    vfx: 'embers',
    accent: '#2E9E76',
    crystal: 'pip-flight',
    title: 'Alchemora',
    subtitle: 'Formulation',
    caption: 'Alchemora. Tempat sains meracik bahan menjadi sediaan obat.',
  },
  {
    id: 'biovale',
    voSrc: './assets/audio/vo_biovale.mp3',
    minDuration: 4.0,
    breathAfterSpeech: 0.8,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/world_biovale.jpg',
    camStart: { zoom: 1.18, panX: -0.05, panY: -0.03 },
    camEnd: { zoom: 1.05, panX: 0.05, panY: 0.02 },
    vfx: 'fireflies',
    accent: '#7BA87E',
    crystal: 'pip-flight',
    title: 'Biovale',
    subtitle: 'Life Sciences',
    caption: 'Biovale. Hutan bercahaya tempat rahasia kehidupan tersingkap.',
  },
  {
    id: 'microterra',
    voSrc: './assets/audio/vo_microterra.mp3',
    minDuration: 4.0,
    breathAfterSpeech: 0.8,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/world_microterra.jpg',
    camStart: { zoom: 1.08, panX: 0.06, panY: -0.02 },
    camEnd: { zoom: 1.2, panX: -0.06, panY: 0.02 },
    vfx: 'bubbles',
    accent: '#3CB8C8',
    crystal: 'pip-flight',
    title: 'Microterra',
    subtitle: 'Microorganisms',
    caption: 'Microterra. Alam tak kasatmata yang membentuk keseimbangan dunia.',
  },
  {
    id: 'veridica',
    voSrc: './assets/audio/vo_veridica.mp3',
    minDuration: 4.0,
    breathAfterSpeech: 0.85,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/world_veridica.jpg',
    camStart: { zoom: 1.2, panX: -0.05, panY: 0.03 },
    camEnd: { zoom: 1.05, panX: 0.05, panY: -0.03 },
    vfx: 'prisms',
    accent: '#DCE6F5',
    crystal: 'pip-flight',
    title: 'Veridica',
    subtitle: 'Pharmaceutical Quality',
    caption: 'Veridica. Benteng presisi dan mutu yang melindungi setiap obat.',
  },
  {
    id: 'convergence',
    voSrc: './assets/audio/vo_convergence.mp3',
    minDuration: 5.5,
    breathAfterSpeech: 1.0,
    rate: 0.95,
    pitch: 1.05,
    bg: './assets/images/hub_academy.jpg',
    camStart: { zoom: 1.22, panX: 0, panY: 0.04 },
    camEnd: { zoom: 1.03, panX: 0, panY: -0.02 },
    vfx: 'convergence',
    accent: '#D6B66C',
    crystal: 'awakening',
    title: 'Lima Kerajaan · Satu Takdir',
    subtitle: '',
    caption: 'Kini giliranmu, Apprentice. Satukan kembali lima cahaya ilmu pengetahuan dan pulihkan keseimbangan Eupharia.',
  },
  {
    id: 'reveal',
    voSrc: null,
    minDuration: 5.0,
    breathAfterSpeech: 0.5,
    rate: 0.96,
    pitch: 1.04,
    bg: './assets/images/landing_bg.jpg',
    camStart: { zoom: 1.12, panX: 0, panY: 0 },
    camEnd: { zoom: 1.02, panX: 0, panY: -0.01 },
    vfx: 'reveal',
    accent: '#D6B66C',
    crystal: 'title-crest',
    title: 'EUPHARIA',
    subtitle: 'Unveiling the Adventure Behind Pharmacy',
    caption: '',
  },
];

function easeInOutCubic(x) {
  const t = Math.max(0, Math.min(1, x));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export class CinematicFilmEngine {
  constructor(canvas, appearance, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.appearance = appearance;
    this.callbacks = callbacks;

    this.globalTime = 0;
    this.actIndex = 0;
    this.actElapsed = 0;
    this.speechDone = false;
    this.speechDoneAt = null;
    this.paused = false;
    this.finished = false;
    this.lastTs = null;
    this.rafId = null;
    this.prevAct = null;
    this.transitionProgress = 1;

    this.images = {};
    this.particles = this._createParticles(85);
    this.clouds = this._createClouds(7);
    this.shards = [
      { col: '#49A9A1', ang: -2.4, spd: 1.1 },
      { col: '#2E9E76', ang: -0.7, spd: 1.25 },
      { col: '#7BA87E', ang: 0.35, spd: 1.05 },
      { col: '#3CB8C8', ang: 1.85, spd: 1.2 },
      { col: '#DCE6F5', ang: 2.75, spd: 1.15 },
    ];

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.resize();
    this._preload();
  }

  _preload() {
    const urls = new Set(FILM_ACTS.map((a) => a.bg));
    urls.add('./assets/images/pip_portrait.jpg');
    urls.add(getChibiSpriteSrc(this.appearance));
    for (const url of urls) {
      const img = new Image();
      img.src = url;
      this.images[url] = img;
    }
  }

  _createParticles(count) {
    return Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.3 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.04,
      vy: -0.02 - Math.random() * 0.05,
      size: 2 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  _createClouds(count) {
    return Array.from({ length: count }, (_, i) => ({
      x: (i / count) * 1.4 - 0.2,
      y: 0.12 + (i % 4) * 0.22,
      scale: 0.8 + (i % 3) * 0.45,
      speed: 0.012 + (i % 3) * 0.009,
    }));
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.getBoundingClientRect();
    this.w = Math.max(320, rect.width || window.innerWidth);
    this.h = Math.max(240, rect.height || window.innerHeight);
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Dipanggil dari OpeningIntroScreen tepat saat narator selesai membaca kalimat adegan aktif!
  notifySpeechFinished(actId) {
    const cur = FILM_ACTS[this.actIndex];
    if (cur && cur.id === actId) {
      this.speechDone = true;
      this.speechDoneAt = this.actElapsed;
    }
  }

  _enterAct(index) {
    this.prevAct = index > 0 ? FILM_ACTS[index - 1] : null;
    this.actIndex = index;
    this.actElapsed = 0;
    this.transitionProgress = this.prevAct ? 0 : 1;
    const act = FILM_ACTS[this.actIndex];
    this.speechDone = !act.caption;
    this.speechDoneAt = !act.caption ? 0 : null;
    this.callbacks.onActChange?.(act, index, FILM_ACTS.length);
  }

  start() {
    this.lastTs = performance.now();
    this._enterAct(0);
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      if (!this.paused) {
        this._update(dt);
      }
      this._draw();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  setPaused(val) {
    this.paused = val;
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
  }

  _update(dt) {
    this.globalTime += dt;
    const act = FILM_ACTS[this.actIndex];

    if (!this.finished) {
      this.actElapsed += dt;
      if (this.transitionProgress < 1) {
        this.transitionProgress = Math.min(1, this.transitionProgress + dt * 1.05);
      }

      // Adegan hanya pindah jika:
      // 1) Narator SUDAH selesai berbicara (speechDone === true)
      // 2) Jeda napas musikal alami setelah suara selesai (breathAfterSpeech) telah terlewati
      // 3) Durasi visual minimal adegan (minDuration) tercapai
      const breathElapsed = this.speechDone && this.speechDoneAt !== null ? this.actElapsed - this.speechDoneAt : 0;
      const readyToAdvance =
        this.speechDone &&
        this.actElapsed >= act.minDuration &&
        breathElapsed >= (act.breathAfterSpeech || 0.8);

      if (readyToAdvance) {
        if (this.actIndex < FILM_ACTS.length - 1) {
          this._enterAct(this.actIndex + 1);
        } else {
          this.finished = true;
          this.callbacks.onFinish?.();
        }
      }

      const actFrac = Math.min(0.98, this.actElapsed / Math.max(act.minDuration + 1.5, 4));
      const overallProgress = (this.actIndex + actFrac) / FILM_ACTS.length;
      this.callbacks.onProgress?.(this.finished ? 1 : overallProgress);
    }

    for (const c of this.clouds) {
      c.x += c.speed * dt;
      if (c.x > 1.35) c.x = -0.35;
    }

    for (const p of this.particles) {
      p.phase += dt * 2.2;
      if (act.vfx === 'petals') {
        p.x += (0.045 * p.z + Math.sin(p.phase) * 0.015) * dt;
        p.y += 0.06 * p.z * dt;
      } else if (act.vfx === 'storm') {
        const dx = 0.5 - p.x;
        const dy = 0.45 - p.y;
        p.x += (dx * 0.35 - dy * 0.45) * dt;
        p.y += (dy * 0.35 + dx * 0.45) * dt;
      } else if (act.vfx === 'convergence') {
        const dx = 0.5 - p.x;
        const dy = 0.42 - p.y;
        p.x += (dx * 0.65 - dy * 0.3) * dt;
        p.y += (dy * 0.65 + dx * 0.3) * dt;
        if (Math.hypot(dx, dy) < 0.04) {
          p.x = Math.random() < 0.5 ? Math.random() * 0.15 : 0.85 + Math.random() * 0.15;
          p.y = Math.random();
        }
      } else {
        p.x += (p.vx + Math.sin(p.phase) * 0.014) * p.z * dt;
        p.y += p.vy * p.z * dt;
      }
      if (p.y < -0.05) p.y = 1.05;
      if (p.y > 1.05) p.y = -0.05;
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
    }
  }

  _drawCoverImage(img, cam, alpha = 1, shake = 0) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const ctx = this.ctx;
    const scaleBase = Math.max(this.w / img.naturalWidth, this.h / img.naturalHeight);
    const scale = scaleBase * cam.zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const sx = shake ? (Math.random() - 0.5) * shake : 0;
    const sy = shake ? (Math.random() - 0.5) * shake : 0;
    const dx = (this.w - dw) * 0.5 + cam.panX * this.w + sx;
    const dy = (this.h - dh) * 0.5 + cam.panY * this.h + sy;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  }

  _interpCam(act, tNorm) {
    const e = easeInOutCubic(Math.min(1, tNorm));
    return {
      zoom: act.camStart.zoom + (act.camEnd.zoom - act.camStart.zoom) * e,
      panX: act.camStart.panX + (act.camEnd.panX - act.camStart.panX) * e,
      panY: act.camStart.panY + (act.camEnd.panY - act.camStart.panY) * e,
    };
  }

  _draw() {
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    const act = FILM_ACTS[this.actIndex];
    // Kamera bergerak mulus sepanjang durasi aktual adegan (berlanjut halus bila narasi lebih panjang)
    const camSpan = Math.max(act.minDuration + 2.2, 6.5);
    const localT = Math.min(1, this.actElapsed / camSpan);

    ctx.fillStyle = '#12081f';
    ctx.fillRect(0, 0, w, h);

    if (this.prevAct && this.transitionProgress < 1) {
      this._drawCoverImage(this.images[this.prevAct.bg], this.prevAct.camEnd, 1);
    }

    const cam = this._interpCam(act, localT);
    const shake = act.vfx === 'storm' && localT > 0.18 && localT < 0.88 ? 7 * Math.sin(localT * Math.PI) : 0;
    this._drawCoverImage(this.images[act.bg], cam, easeInOutCubic(this.transitionProgress), shake);

    this._drawAtmosphere(act);
    this._drawClouds(act);

    if (act.crystal === 'radiant') {
      this._draw3DCrystal(w * 0.5, h * 0.42, Math.min(w, h) * 0.14, this.globalTime, '#D6B66C', 1, false);
    } else if (act.crystal === 'shatter') {
      this._drawStormLightning();
      const cracked = localT > 0.38;
      this._draw3DCrystal(w * 0.5, h * 0.43, Math.min(w, h) * 0.15, this.globalTime * 1.4, '#C18EBE', cracked ? 0.35 : 0.85, cracked);
      if (cracked) this._drawScatteringShards(Math.min(1, (localT - 0.38) / 0.62));
    } else if (act.crystal === 'pip-flight') {
      this._drawFlyingPip(localT, act.accent);
    } else if (act.crystal === 'awakening') {
      this._drawConvergenceRibbons(localT);
      this._draw3DCrystal(w * 0.5, h * 0.34, Math.min(w, h) * 0.135, this.globalTime * 1.6, '#D6B66C', 0.45 + localT * 0.75, false);
      this._drawHeroApprentice(localT);
    } else if (act.crystal === 'title-crest') {
      this._drawTitleHalo(localT);
    }

    this._drawParticles(act);

    if (this.transitionProgress < 1) {
      this._drawLightFlareWipe(this.transitionProgress, act.accent);
    }

    const barH = Math.max(24, h * 0.06);
    ctx.fillStyle = 'rgba(11, 5, 20, 0.88)';
    ctx.fillRect(0, 0, w, barH);
    ctx.fillRect(0, h - barH, w, barH);
  }

  _drawAtmosphere(act) {
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, h * 0.1, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
    if (act.vfx === 'storm') {
      grad.addColorStop(0, 'rgba(58, 20, 88, 0.2)');
      grad.addColorStop(1, 'rgba(12, 4, 24, 0.84)');
    } else if (act.vfx === 'reveal') {
      grad.addColorStop(0, 'rgba(32, 14, 54, 0.42)');
      grad.addColorStop(1, 'rgba(16, 7, 30, 0.82)');
    } else {
      grad.addColorStop(0, 'rgba(26, 12, 44, 0.18)');
      grad.addColorStop(1, 'rgba(18, 8, 34, 0.7)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (act.vfx === 'dawn' || act.vfx === 'convergence' || act.vfx === 'reveal') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 4; i++) {
        const angle = -0.35 + i * 0.22 + Math.sin(this.globalTime * 0.4 + i) * 0.06;
        ctx.save();
        ctx.translate(w * (0.25 + i * 0.18), -h * 0.1);
        ctx.rotate(angle);
        const rg = ctx.createLinearGradient(0, 0, 0, h * 1.3);
        rg.addColorStop(0, 'rgba(242, 232, 213, 0.2)');
        rg.addColorStop(1, 'rgba(214, 182, 108, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(-55, 0, 110, h * 1.3);
        ctx.restore();
      }
      ctx.restore();
    }
  }

  _drawClouds(act) {
    const ctx = this.ctx;
    ctx.save();
    for (const c of this.clouds) {
      const cx = c.x * this.w;
      const cy = c.y * this.h;
      const rx = 180 * c.scale;
      const ry = 48 * c.scale;
      const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, rx);
      const tint = act.vfx === 'storm' ? '92, 54, 128' : '250, 241, 248';
      g.addColorStop(0, `rgba(${tint}, 0.2)`);
      g.addColorStop(1, `rgba(${tint}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _draw3DCrystal(cx, cy, r, t, accent, glowAlpha, cracked) {
    const ctx = this.ctx;
    const rot = t * 0.9;
    cy += Math.sin(t * 2.1) * 7;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const halo = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 2.4);
    halo.addColorStop(0, `rgba(255, 250, 240, ${0.72 * glowAlpha})`);
    halo.addColorStop(0.35, accent + (glowAlpha > 0.6 ? '88' : '44'));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    const top = { x: cx, y: cy - r * 1.15 };
    const bot = { x: cx, y: cy + r * 1.15 };
    const mid = [];
    for (let i = 0; i < 4; i++) {
      const a = rot + (i * Math.PI) / 2;
      mid.push({ x: cx + Math.cos(a) * r * 0.68, y: cy + Math.sin(a) * r * 0.2, z: Math.sin(a) });
    }

    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 4; i++) {
      const p1 = mid[i];
      const p2 = mid[(i + 1) % 4];
      const shade = 0.55 + (p1.z + p2.z) * 0.22;
      ctx.beginPath();
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      ctx.fillStyle = cracked
        ? `rgba(110, 72, 148, ${0.42 + shade * 0.25})`
        : `rgba(235, 212, 255, ${0.45 + shade * 0.4})`;
      ctx.fill();
      ctx.strokeStyle = cracked ? '#C18EBE' : '#F2E8D5';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(bot.x, bot.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      ctx.fillStyle = cracked
        ? `rgba(54, 26, 84, ${0.5 + shade * 0.25})`
        : `rgba(164, 126, 220, ${0.45 + shade * 0.35})`;
      ctx.fill();
      ctx.stroke();
    }

    ctx.strokeStyle = `rgba(214, 182, 108, ${0.72 * glowAlpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.45, r * 0.38, Math.sin(t * 0.5) * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawStormLightning() {
    if (Math.sin(this.globalTime * 13) < 0.74) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = '#F5D6FF';
    ctx.shadowColor = '#C18EBE';
    ctx.shadowBlur = 18;
    ctx.lineWidth = 2.6;
    let lx = this.w * (0.25 + ((Math.floor(this.globalTime * 7) * 37) % 50) / 100);
    let ly = 0;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    for (let s = 0; s < 7; s++) {
      lx += (Math.random() - 0.5) * 75;
      ly += this.h * 0.11;
      ctx.lineTo(lx, ly);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawScatteringShards(p) {
    const ctx = this.ctx;
    const e = easeInOutCubic(p);
    const cx = this.w * 0.5;
    const cy = this.h * 0.43;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const sh of this.shards) {
      const dist = e * Math.max(this.w, this.h) * 0.62 * sh.spd;
      const sx = cx + Math.cos(sh.ang) * dist;
      const sy = cy + Math.sin(sh.ang) * dist;
      const g = ctx.createLinearGradient(cx + Math.cos(sh.ang) * dist * 0.55, cy + Math.sin(sh.ang) * dist * 0.55, sx, sy);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, sh.col);
      ctx.strokeStyle = g;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(sh.ang) * dist * 0.55, cy + Math.sin(sh.ang) * dist * 0.55);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(sx, sy, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawFlyingPip(localT, accent) {
    const ctx = this.ctx;
    const pipImg = this.images['./assets/images/pip_portrait.jpg'];
    const px = this.w * (0.12 + localT * 0.76);
    const py = this.h * (0.58 + Math.sin(localT * Math.PI * 2.5) * 0.07);
    const r = 32;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 1; i <= 14; i++) {
      const bt = Math.max(0, localT - i * 0.022);
      const tx = this.w * (0.12 + bt * 0.76);
      const ty = this.h * (0.58 + Math.sin(bt * Math.PI * 2.5) * 0.07);
      ctx.fillStyle = accent;
      ctx.globalAlpha = (1 - i / 15) * 0.58;
      ctx.beginPath();
      ctx.arc(tx, ty, 12 * (1 - i / 16), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(px, py, r + 3, 0, Math.PI * 2);
    ctx.fillStyle = '#D6B66C';
    ctx.fill();

    if (pipImg && pipImg.complete) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(pipImg, px - r, py - r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawConvergenceRibbons(localT) {
    const ctx = this.ctx;
    const cx = this.w * 0.5;
    const cy = this.h * 0.34;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    this.shards.forEach((sh) => {
      const a0 = sh.ang + this.globalTime * 0.5;
      const startR = Math.max(this.w, this.h) * 0.65 * (1 - localT * 0.75);
      const sx = cx + Math.cos(a0) * startR;
      const sy = cy + Math.sin(a0) * startR;
      const mx = cx + Math.cos(a0 + 0.6) * startR * 0.45;
      const my = cy + Math.sin(a0 + 0.6) * startR * 0.45;
      ctx.strokeStyle = sh.col;
      ctx.lineWidth = 4 + localT * 4;
      ctx.shadowColor = sh.col;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, cx, cy);
      ctx.stroke();
    });
    ctx.restore();
  }

  _drawHeroApprentice(localT) {
    const ctx = this.ctx;
    const heroImg = this.images[getChibiSpriteSrc(this.appearance)];
    if (!heroImg || !heroImg.complete || heroImg.naturalWidth === 0) return;

    const e = easeInOutCubic(Math.min(1, localT * 1.6));
    const targetH = Math.min(230, this.h * 0.38);
    const targetW = (heroImg.naturalWidth / heroImg.naturalHeight) * targetH;
    const hx = this.w * 0.5 - targetW * 0.5;
    const hy = this.h * 0.78 - targetH + (1 - e) * 32 + Math.sin(this.globalTime * 2.5) * 4;

    ctx.save();
    ctx.globalAlpha = e;
    ctx.shadowColor = '#D6B66C';
    ctx.shadowBlur = 26;
    ctx.drawImage(heroImg, hx, hy, targetW, targetH);
    ctx.restore();
  }

  _drawTitleHalo(localT) {
    const ctx = this.ctx;
    const cx = this.w * 0.5;
    const cy = this.h * 0.46;
    const r = Math.min(this.w, this.h) * (0.28 + localT * 0.08);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r * 1.8);
    g.addColorStop(0, 'rgba(255, 248, 224, 0.42)');
    g.addColorStop(0.45, 'rgba(214, 182, 108, 0.2)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawParticles(act) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const p of this.particles) {
      const px = p.x * this.w;
      const py = p.y * this.h;
      const r = p.size * p.z;
      const alpha = 0.35 + 0.55 * Math.abs(Math.sin(p.phase));
      ctx.globalAlpha = alpha;

      if (act.vfx === 'petals') {
        ctx.fillStyle = '#EBC9E2';
        ctx.beginPath();
        ctx.ellipse(px, py, r * 1.3, r * 0.65, p.phase, 0, Math.PI * 2);
        ctx.fill();
      } else if (act.vfx === 'bubbles') {
        ctx.strokeStyle = '#7CE6F2';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, r * 1.4, 0, Math.PI * 2);
        ctx.stroke();
      } else if (act.vfx === 'prisms') {
        ctx.fillStyle = '#DCE6F5';
        ctx.beginPath();
        ctx.moveTo(px, py - r * 1.5);
        ctx.lineTo(px + r, py);
        ctx.lineTo(px, py + r * 1.5);
        ctx.lineTo(px - r, py);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = act.vfx === 'embers' ? '#6AD0AB' : act.vfx === 'storm' ? '#C18EBE' : '#F2E8D5';
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawLightFlareWipe(progress, accent) {
    const ctx = this.ctx;
    const bell = Math.sin(progress * Math.PI);
    const fx = progress * this.w;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(fx, this.h * 0.5, 10, fx, this.h * 0.5, this.w * 0.42);
    g.addColorStop(0, `rgba(255, 250, 238, ${0.72 * bell})`);
    g.addColorStop(0.4, accent + '66');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.w, this.h);
    ctx.restore();
  }
}

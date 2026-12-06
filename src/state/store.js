// Store State Global & Penyimpanan Otomatis (Bahasa Indonesia, Koleksi Karakter Transparan & Pembelian Koin)
import { DEFAULT_APPEARANCE, findHeroById, getFreeHeroIds, resolveHeroId } from '../data/catalog.js';
import { getLevelMeta } from '../data/worlds.js';
import { sound } from './sound.js';

const KEY_GUEST = 'eupharia_guest_save_v1';
const KEY_ACCOUNTS = 'eupharia_accounts_v1';
const KEY_SESSION = 'eupharia_active_session_v1';

function generatePlayerId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix = chars[Math.floor(Math.random() * chars.length)] + chars[Math.floor(Math.random() * chars.length)];
  return `EUPH-${num}-${suffix}`;
}

function normalizeSave(save) {
  if (!save?.player) return save;
  const freeIds = getFreeHeroIds();
  const prevOwned = Array.isArray(save.player.ownedCharacters) ? save.player.ownedCharacters : [];
  save.player.ownedCharacters = Array.from(new Set([...freeIds, ...prevOwned]));

  const g = save.player.appearance?.gender === 'masculine' ? 'masculine' : 'feminine';
  const resolvedId = resolveHeroId(save.player.appearance?.heroId, g);
  const hero = findHeroById(resolvedId, g);
  // Pastikan karakter aktif benar-benar dimiliki; jika hasil migrasi dari ID terkunci, fallback ke gratis
  const finalHero = save.player.ownedCharacters.includes(hero.id)
    ? hero
    : findHeroById(g === 'masculine' ? 'm_alchemist' : 'f_scholar', g);
  save.player.appearance = {
    gender: finalHero.gender,
    heroId: finalHero.id,
  };
  return save;
}

export function createFreshSave(isGuest = true, email = null) {
  return {
    player: {
      id: generatePlayerId(),
      name: '',
      characterCreated: false,
      isGuest,
      accountEmail: email,
      appearance: { ...DEFAULT_APPEARANCE },
      ownedCharacters: getFreeHeroIds(),
      coins: 0,
      xp: 0,
      level: 1,
    },
    progress: {
      introSeen: false,
      world2TransitionSeen: false,
      levels: {
        '1': { status: 'available', bestScore: 0, attempts: 0, completedAt: null },
        '2': { status: 'locked', bestScore: 0, attempts: 0, completedAt: null },
      },
      worlds: {
        apothecaria: { unlocked: true, completed: false },
        alchemora: { unlocked: true, completed: false },
        biovale: { unlocked: false, completed: false },
        microterra: { unlocked: false, completed: false },
        veridica: { unlocked: false, completed: false },
      },
      codex: [],
      badges: [],
      storyItems: [],
      codexFragments: 0,
    },
    settings: {
      soundEnabled: true,
      voiceOverEnabled: true,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function xpRequiredForLevel(level) {
  return level * 200;
}

class GameStore {
  constructor() {
    this.state = null;
    this.route = 'landing';
    this.routeParams = {};
    this.listeners = new Set();
    this._loadSession();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    this.listeners.forEach((fn) => fn(this));
  }

  _readAccounts() {
    try {
      return JSON.parse(localStorage.getItem(KEY_ACCOUNTS) || '{}');
    } catch {
      return {};
    }
  }

  _writeAccounts(accounts) {
    localStorage.setItem(KEY_ACCOUNTS, JSON.stringify(accounts));
  }

  _loadSession() {
    try {
      const session = JSON.parse(localStorage.getItem(KEY_SESSION) || 'null');
      if (session?.type === 'account' && session.email) {
        const accounts = this._readAccounts();
        if (accounts[session.email]?.save) {
          this.state = normalizeSave(accounts[session.email].save);
          sound.setEnabled(this.state.settings?.soundEnabled ?? true);
          return;
        }
      }
      const guestRaw = localStorage.getItem(KEY_GUEST);
      if (guestRaw) {
        this.state = normalizeSave(JSON.parse(guestRaw));
        sound.setEnabled(this.state.settings?.soundEnabled ?? true);
      }
    } catch {
      this.state = null;
    }
  }

  hasSavedGame() {
    return Boolean(this.state && this.state.player?.characterCreated);
  }

  save(silent = true) {
    if (!this.state) return;
    this.state.updatedAt = new Date().toISOString();
    if (this.state.player.isGuest) {
      localStorage.setItem(KEY_GUEST, JSON.stringify(this.state));
      localStorage.setItem(KEY_SESSION, JSON.stringify({ type: 'guest' }));
    } else if (this.state.player.accountEmail) {
      const accounts = this._readAccounts();
      const email = this.state.player.accountEmail;
      if (accounts[email]) {
        accounts[email].save = this.state;
        this._writeAccounts(accounts);
      }
      localStorage.setItem(KEY_SESSION, JSON.stringify({ type: 'account', email }));
    }
    if (!silent) {
      showToast('Progres tersimpan otomatis ✨', 'info');
    }
  }

  navigate(route, params = {}) {
    sound.stopSpeech();
    sound.stopAmbient();
    this.route = route;
    this.routeParams = params;
    window.scrollTo({ top: 0, behavior: 'instant' });
    this._emit();
  }

  startAsGuest(forceNew = false) {
    if (!forceNew && this.state?.player?.isGuest && this.state.player.characterCreated) {
      this.navigate(this.state.progress.introSeen ? 'hub' : 'intro');
      return;
    }
    const existingGuest = !forceNew ? localStorage.getItem(KEY_GUEST) : null;
    if (existingGuest) {
      try {
        const parsed = normalizeSave(JSON.parse(existingGuest));
        if (parsed?.player?.characterCreated) {
          this.state = parsed;
          this.save(true);
          this.navigate(this.state.progress.introSeen ? 'hub' : 'intro');
          return;
        }
      } catch (_) {}
    }
    this.state = createFreshSave(true, null);
    this.save(true);
    this.navigate('character');
  }

  createAccount(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Masukkan alamat email yang valid.' };
    }
    if (!password || password.length < 4) {
      return { ok: false, error: 'Kata sandi minimal 4 karakter.' };
    }
    const accounts = this._readAccounts();
    if (accounts[cleanEmail]) {
      return { ok: false, error: 'Email sudah terdaftar. Silakan gunakan tab Masuk.' };
    }
    const fresh = createFreshSave(false, cleanEmail);
    accounts[cleanEmail] = { email: cleanEmail, password, save: fresh };
    this._writeAccounts(accounts);
    this.state = fresh;
    this.save(true);
    showToast('Akun Eupharia berhasil dibuat! ✨', 'success');
    this.navigate('character');
    return { ok: true };
  }

  loginAccount(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const accounts = this._readAccounts();
    const rec = accounts[cleanEmail];
    if (!rec || rec.password !== password) {
      return { ok: false, error: 'Email atau kata sandi tidak cocok.' };
    }
    this.state = normalizeSave(rec.save);
    sound.setEnabled(this.state.settings?.soundEnabled ?? true);
    localStorage.setItem(KEY_SESSION, JSON.stringify({ type: 'account', email: cleanEmail }));
    showToast(`Selamat datang kembali, ${this.state.player.name || 'Apprentice'}!`, 'success');
    if (!this.state.player.characterCreated) {
      this.navigate('character');
    } else if (!this.state.progress.introSeen) {
      this.navigate('intro');
    } else {
      this.navigate('hub');
    }
    return { ok: true };
  }

  linkGuestToAccount(email, password) {
    if (!this.state || !this.state.player.isGuest) {
      return { ok: false, error: 'Kamu sudah menggunakan akun terdaftar.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Masukkan alamat email yang valid.' };
    }
    if (!password || password.length < 4) {
      return { ok: false, error: 'Kata sandi minimal 4 karakter.' };
    }
    const accounts = this._readAccounts();
    if (accounts[cleanEmail]) {
      return { ok: false, error: 'Email ini sudah terdaftar. Gunakan email lain.' };
    }
    this.state.player.isGuest = false;
    this.state.player.accountEmail = cleanEmail;
    accounts[cleanEmail] = { email: cleanEmail, password, save: this.state };
    this._writeAccounts(accounts);
    localStorage.removeItem(KEY_GUEST);
    localStorage.setItem(KEY_SESSION, JSON.stringify({ type: 'account', email: cleanEmail }));
    this.save(true);
    this._emit();
    showToast('Progres Tamu berhasil ditautkan ke Akun tanpa hilang! 🎉', 'success');
    return { ok: true };
  }

  logout() {
    localStorage.removeItem(KEY_SESSION);
    this.state = null;
    this.navigate('landing');
  }

  isCharacterOwned(heroId) {
    const hero = findHeroById(heroId);
    if (!hero || hero.id !== heroId) return false;
    if (hero.isFree) return true;
    return Boolean(this.state?.player?.ownedCharacters?.includes(heroId));
  }

  confirmCharacter(appearance, name) {
    if (!this.state) this.state = createFreshSave(true, null);
    const hero = findHeroById(appearance?.heroId, appearance?.gender || 'feminine');
    if (!this.isCharacterOwned(hero.id)) {
      showToast('Buka karakter ini terlebih dahulu menggunakan Koin Eupharia.', 'error');
      return false;
    }
    this.state.player.appearance = {
      gender: hero.gender,
      heroId: hero.id,
    };
    this.state.player.name = name.trim();
    this.state.player.characterCreated = true;
    this.save(false);
    if (!this.state.progress.introSeen) {
      this.navigate('intro');
    } else {
      this.navigate('hub');
    }
    return true;
  }

  buyCharacter(heroId) {
    if (!this.state) return { ok: false, error: 'Sesi permainan belum aktif.' };
    const hero = findHeroById(heroId);
    if (!hero || hero.id !== heroId) return { ok: false, error: 'Karakter tidak ditemukan.' };
    if (this.isCharacterOwned(heroId)) {
      return { ok: true, alreadyOwned: true, hero };
    }
    if (this.state.player.coins < hero.price) {
      const kurang = hero.price - this.state.player.coins;
      return {
        ok: false,
        error: `Koin belum cukup! Butuh ${hero.price} Koin Eupharia (kurang ${kurang} Koin lagi).`,
      };
    }
    this.state.player.coins -= hero.price;
    if (!Array.isArray(this.state.player.ownedCharacters)) {
      this.state.player.ownedCharacters = getFreeHeroIds();
    }
    this.state.player.ownedCharacters.push(heroId);
    sound.coin();
    if (!this.state.progress.badges.some((b) => b.id === 'character_collector')) {
      this.state.progress.badges.push({
        id: 'character_collector',
        name: 'Kolektor Karakter',
        icon: '✨',
        desc: 'Membuka karakter petualang pertamamu menggunakan Koin Eupharia.',
      });
    }
    this.save(true);
    this._emit();
    showToast(`Berhasil membuka karakter ${hero.fullName}! ✨`, 'success');
    return { ok: true, purchased: true, hero };
  }

  selectOrBuyCharacter(heroId) {
    if (!this.state) return { ok: false, error: 'Sesi permainan belum aktif.' };
    const hero = findHeroById(heroId);
    if (!hero || hero.id !== heroId) return { ok: false, error: 'Karakter tidak ditemukan.' };

    if (!this.isCharacterOwned(heroId)) {
      const res = this.buyCharacter(heroId);
      if (!res.ok) return res;
    }

    this.state.player.appearance = {
      gender: hero.gender,
      heroId: hero.id,
    };
    this.save(true);
    this._emit();
    return { ok: true, equipped: true, hero };
  }

  markIntroSeen() {
    if (!this.state) return;
    this.state.progress.introSeen = true;
    this.save(true);
  }

  markWorld2TransitionSeen() {
    if (!this.state) return;
    this.state.progress.world2TransitionSeen = true;
    this.save(true);
  }

  setSetting(key, value) {
    if (!this.state) return;
    this.state.settings[key] = value;
    if (key === 'soundEnabled') sound.setEnabled(value);
    this.save(true);
    this._emit();
  }

  completeLevel(levelId, score, explanationData) {
    if (!this.state) return null;
    const id = String(levelId);
    const meta = getLevelMeta(id);
    if (!meta) return null;

    const lvl = this.state.progress.levels[id] || { status: 'available', bestScore: 0, attempts: 0, completedAt: null };
    const isFirstClear = lvl.status !== 'completed';
    lvl.status = 'completed';
    lvl.attempts = (lvl.attempts || 0) + 1;
    lvl.bestScore = Math.max(lvl.bestScore || 0, score);
    lvl.completedAt = new Date().toISOString();
    this.state.progress.levels[id] = lvl;

    const gainedXp = isFirstClear ? meta.xp : 30;
    const gainedCoins = isFirstClear ? meta.coins : 5;
    this.state.player.xp += gainedXp;
    this.state.player.coins += gainedCoins;

    let leveledUp = false;
    while (this.state.player.xp >= xpRequiredForLevel(this.state.player.level)) {
      this.state.player.xp -= xpRequiredForLevel(this.state.player.level);
      this.state.player.level += 1;
      leveledUp = true;
    }

    let gainedStoryItem = null;
    if (meta.storyItem && !this.state.progress.storyItems.some((s) => s.id === meta.storyItem.id)) {
      this.state.progress.storyItems.push(meta.storyItem);
      gainedStoryItem = meta.storyItem;
    }

    const gainedFragments = isFirstClear ? meta.codexFragment || 1 : 0;
    this.state.progress.codexFragments = (this.state.progress.codexFragments || 0) + gainedFragments;

    let gainedBadge = null;
    if (meta.badge && !this.state.progress.badges.some((b) => b.id === meta.badge.id)) {
      this.state.progress.badges.push(meta.badge);
      gainedBadge = meta.badge;
    }

    const newCodex = [];
    if (explanationData?.codexEntries) {
      for (const entry of explanationData.codexEntries) {
        if (!this.state.progress.codex.some((c) => c.id === entry.id)) {
          this.state.progress.codex.push(entry);
          newCodex.push(entry);
        }
      }
    }

    if (id === '1') {
      this.state.progress.worlds.apothecaria.completed = true;
      if (this.state.progress.levels['2']?.status === 'locked') {
        this.state.progress.levels['2'].status = 'available';
      }
    } else if (id === '2') {
      this.state.progress.worlds.alchemora.completed = true;
    }

    this.save(true);
    this._emit();

    return {
      levelId: id,
      meta,
      score,
      isFirstClear,
      gainedXp,
      gainedCoins,
      leveledUp,
      gainedStoryItem,
      gainedFragments,
      gainedBadge,
      newCodex,
      explanation: explanationData,
    };
  }
}

export const store = new GameStore();

export function showToast(message, type = 'info') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  root.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 350);
  }, 3200);
}

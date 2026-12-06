// Katalog 12 Karakter Chibi Fantasi Transparan Murni (6 Perempuan + 6 Laki-laki)
// Sistem Gratis & Terkunci Koin Eupharia (50, 65, 70, 100 Koin) — Tanpa Kustomisasi Tambahan

export const HERO_CLASSES = [
  // === 6 KARAKTER PEREMPUAN ===
  {
    id: 'f_scholar',
    gender: 'feminine',
    name: 'Rini',
    title: 'Cendekia Akademi',
    fullName: 'Rini — Cendekia Akademi',
    price: 0,
    isFree: true,
    accent: '#9673C8',
    spriteImg: './assets/sprites/chibi_f_scholar.png',
    desc: 'Cendekia muda penuh rasa ingin tahu yang selalu membawa buku kodeks herbal ke setiap penjuru akademi.',
    stats: { magic: 82, mana: 90, defense: 70, speed: 80 },
  },
  {
    id: 'f_alchemist',
    gender: 'feminine',
    name: 'Lyra',
    title: 'Alkemis Herbal',
    fullName: 'Lyra — Alkemis Herbal',
    price: 0,
    isFree: true,
    accent: '#2E9E76',
    spriteImg: './assets/sprites/chibi_f_alchemist.png',
    desc: 'Peracik ramuan alam berhias dedaunan dengan labu eliksir bercahaya dan sabuk penuh botol ekstrak.',
    stats: { magic: 85, mana: 86, defense: 74, speed: 82 },
  },
  {
    id: 'f_robe',
    gender: 'feminine',
    name: 'Elina',
    title: 'Penyihir Kristal',
    fullName: 'Elina — Penyihir Kristal',
    price: 50,
    isFree: false,
    accent: '#7A54B8',
    spriteImg: './assets/sprites/chibi_f_robe.png',
    desc: 'Penyihir muda berjubah ungu-emas dengan tongkat kristal Pharmacrystal yang memancarkan harmoni.',
    stats: { magic: 94, mana: 92, defense: 68, speed: 80 },
  },
  {
    id: 'f_sakura',
    gender: 'feminine',
    name: 'Sera',
    title: 'Akademisi Safir',
    fullName: 'Sera — Akademisi Safir',
    price: 65,
    isFree: false,
    accent: '#4A8BC2',
    spriteImg: './assets/sprites/chibi_f_sakura.png',
    desc: 'Peneliti terkemuka berseragam biru safir akademi yang teliti mengurai setiap teka-teki terapeutika.',
    stats: { magic: 88, mana: 95, defense: 76, speed: 84 },
  },
  {
    id: 'f_royal',
    gender: 'feminine',
    name: 'Clara',
    title: 'Apoteker Zamrud',
    fullName: 'Clara — Apoteker Zamrud',
    price: 70,
    isFree: false,
    accent: '#3B9E8C',
    spriteImg: './assets/sprites/chibi_f_royal.png',
    desc: 'Utusan kerajaan berjubah ungu-zamrud dan tongkat kristal zamrud pelindung keseimbangan obat.',
    stats: { magic: 92, mana: 94, defense: 82, speed: 78 },
  },
  {
    id: 'f_celestial',
    gender: 'feminine',
    name: 'Aurelia',
    title: 'Apoteker Surya',
    fullName: 'Aurelia — Apoteker Surya',
    price: 100,
    isFree: false,
    accent: '#D6A44C',
    spriteImg: './assets/sprites/chibi_f_celestial.png',
    desc: 'Pewaris cahaya agung berjubah rubi-emas kerajaan dengan tongkat surya berkekuatan penyembuhan tertinggi.',
    stats: { magic: 98, mana: 96, defense: 86, speed: 85 },
  },

  // === 6 KARAKTER LAKI-LAKI ===
  {
    id: 'm_alchemist',
    gender: 'masculine',
    name: 'Reno',
    title: 'Alkemis Herbal',
    fullName: 'Reno — Alkemis Herbal',
    price: 0,
    isFree: true,
    accent: '#2E9E76',
    spriteImg: './assets/sprites/chibi_m_alchemist.png',
    desc: 'Peracik energik bertunik zamrud yang sigap membawa labu ramuan segar dan kantong tanaman obat.',
    stats: { magic: 84, mana: 86, defense: 76, speed: 86 },
  },
  {
    id: 'm_robe',
    gender: 'masculine',
    name: 'Aldric',
    title: 'Apprentice Kristal',
    fullName: 'Aldric — Apprentice Kristal',
    price: 0,
    isFree: true,
    accent: '#7A54B8',
    spriteImg: './assets/sprites/chibi_m_robe.png',
    desc: 'Murid akademi berjubah bintang ungu-emas yang memegang tongkat bola kristal Pharmacrystal.',
    stats: { magic: 88, mana: 90, defense: 72, speed: 80 },
  },
  {
    id: 'm_scholar',
    gender: 'masculine',
    name: 'Vesper',
    title: 'Peracik Arkana',
    fullName: 'Vesper — Peracik Arkana',
    price: 50,
    isFree: false,
    accent: '#8861A5',
    spriteImg: './assets/sprites/chibi_m_scholar.png',
    desc: 'Ahli formulasi malam bertunik ungu arkana yang menguasai ekstraksi ramuan berkilau penuh presisi.',
    stats: { magic: 92, mana: 90, defense: 74, speed: 84 },
  },
  {
    id: 'm_pyro',
    gender: 'masculine',
    name: 'Ignis',
    title: 'Ahli Destilasi',
    fullName: 'Ignis — Ahli Destilasi',
    price: 65,
    isFree: false,
    accent: '#C8553D',
    spriteImg: './assets/sprites/chibi_m_pyro.png',
    desc: 'Spesialis destilasi bertunik merah rubi yang meracik eliksir hangat berenergi tinggi di Alchemora.',
    stats: { magic: 95, mana: 86, defense: 76, speed: 88 },
  },
  {
    id: 'm_royal',
    gender: 'masculine',
    name: 'Kael',
    title: 'Penjaga Safir',
    fullName: 'Kael — Penjaga Safir',
    price: 70,
    isFree: false,
    accent: '#4A7BC2',
    spriteImg: './assets/sprites/chibi_m_royal.png',
    desc: 'Ksatria apoteker berjubah bintang biru safir dengan ketepatan klinis dan daya tahan tinggi.',
    stats: { magic: 90, mana: 94, defense: 86, speed: 82 },
  },
  {
    id: 'm_celestial',
    gender: 'masculine',
    name: 'Orion',
    title: 'Apoteker Agung',
    fullName: 'Orion — Apoteker Agung',
    price: 100,
    isFree: false,
    accent: '#39A7B5',
    spriteImg: './assets/sprites/chibi_m_celestial.png',
    desc: 'Penjaga bintang pirus-emas dari benteng tertinggi Eupharia yang menguasai harmoni lima kerajaan.',
    stats: { magic: 98, mana: 96, defense: 88, speed: 86 },
  },
];

// Peta migrasi ID lama agar progres tersimpan sebelumnya tetap aman
const LEGACY_HERO_MAP = {
  f_sorceress: 'f_scholar',
  f_summoner: 'f_alchemist',
  f_priestess: 'f_scholar',
  f_warlock: 'f_alchemist',
  m_pyromancer: 'm_alchemist',
  m_chrono: 'm_robe',
  m_warlock: 'm_robe',
  m_cleric: 'm_alchemist',
};

export function resolveHeroId(heroId, fallbackGender = 'feminine') {
  if (HERO_CLASSES.some((h) => h.id === heroId)) return heroId;
  if (heroId && LEGACY_HERO_MAP[heroId]) return LEGACY_HERO_MAP[heroId];
  return fallbackGender === 'masculine' ? 'm_alchemist' : 'f_scholar';
}

export function findHeroById(heroId, fallbackGender = 'feminine') {
  const resolved = resolveHeroId(heroId, fallbackGender);
  return HERO_CLASSES.find((h) => h.id === resolved) || HERO_CLASSES[0];
}

export function getFreeHeroIds() {
  return HERO_CLASSES.filter((h) => h.isFree).map((h) => h.id);
}

export const DEFAULT_APPEARANCE = {
  gender: 'feminine',
  heroId: 'f_scholar',
};

export const CHARACTER_PORTRAITS = {
  pip: { name: 'Pip', role: 'Sahabat Pengetahuan', img: './assets/images/pip_portrait.jpg', accent: '#9673C8' },
  aurelia: { name: 'Aurelia', role: 'Apoteker Kerajaan', img: './assets/images/aurelia_portrait.jpg', accent: '#49A9A1' },
  alden: { name: 'dr. Alden', role: 'Tabib Kerajaan', img: './assets/images/alden_portrait.jpg', accent: '#A4D9D1' },
  mira: { name: 'Mira', role: 'Warga Apothecaria', img: './assets/images/mira_portrait.jpg', accent: '#C18EBE' },
  elara: { name: 'Elara', role: 'Formulator Kerajaan', img: './assets/images/elara_portrait.jpg', accent: '#2E9E76' },
  finn: { name: 'Finn', role: 'Asisten Laboratorium', img: './assets/images/finn_portrait.jpg', accent: '#C87D55' },
};

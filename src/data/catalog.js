// Katalog 10 Karakter Chibi Fantasi (5 Perempuan + 5 Laki-laki) & Kustomisasi Eupharia

export const HERO_CLASSES = [
  // === 5 KARAKTER PEREMPUAN ===
  {
    id: 'f_sorceress',
    gender: 'feminine',
    name: 'Sorceress — Elina',
    shortName: 'Sorceress',
    outfitLabel: 'Jubah Penyihir Klasik',
    accent: '#9673C8',
    fullImg: './assets/heroes/f_sorceress_full.png',
    portImg: './assets/heroes/f_sorceress_port.jpg',
    desc: 'Penyihir muda berambut lavender dengan jubah berbintang dan tongkat kristal Pharmacrystal.',
    stats: { magic: 94, mana: 90, defense: 62, speed: 78 },
  },
  {
    id: 'f_scholar',
    gender: 'feminine',
    name: 'Scholar — Rini',
    shortName: 'Scholar',
    outfitLabel: 'Seragam Akademi Sihir',
    accent: '#C18EBE',
    fullImg: './assets/heroes/f_scholar_full.png',
    portImg: './assets/heroes/f_scholar_port.jpg',
    desc: 'Cendekia ceria berseragam akademi yang selalu membawa buku kodeks dan tongkat riset.',
    stats: { magic: 84, mana: 95, defense: 68, speed: 82 },
  },
  {
    id: 'f_summoner',
    gender: 'feminine',
    name: 'Summoner — Lyra',
    shortName: 'Summoner',
    outfitLabel: 'Tunik Peri Alam',
    accent: '#49A9A1',
    fullImg: './assets/heroes/f_summoner_full.png',
    portImg: './assets/heroes/f_summoner_port.jpg',
    desc: 'Elf hutan penyembuh herbal dengan tongkat sulur zamrud dan peri kecil pendamping.',
    stats: { magic: 86, mana: 88, defense: 74, speed: 80 },
  },
  {
    id: 'f_priestess',
    gender: 'feminine',
    name: 'Priestess — Clara',
    shortName: 'Priestess',
    outfitLabel: 'Gaun Pendeta Cahaya',
    accent: '#D6B66C',
    fullImg: './assets/heroes/f_priestess_full.png',
    portImg: './assets/heroes/f_priestess_port.jpg',
    desc: 'Penjaga cahaya penyembuhan bergaun putih-emas dengan tongkat surya yang menenangkan.',
    stats: { magic: 82, mana: 92, defense: 86, speed: 70 },
  },
  {
    id: 'f_warlock',
    gender: 'feminine',
    name: 'Warlock — Vesper',
    shortName: 'Warlock',
    outfitLabel: 'Jubah Gothic Gelap',
    accent: '#8861A5',
    fullImg: './assets/heroes/f_warlock_full.png',
    portImg: './assets/heroes/f_warlock_port.jpg',
    desc: 'Ahli ramuan arkana berambut perak dengan jubah gothic dan botol eliksir bercahaya.',
    stats: { magic: 96, mana: 86, defense: 64, speed: 84 },
  },

  // === 5 KARAKTER LAKI-LAKI ===
  {
    id: 'm_pyromancer',
    gender: 'masculine',
    name: 'Pyromancer',
    shortName: 'Pyromancer',
    outfitLabel: 'Jubah Api',
    accent: '#D96B43',
    fullImg: './assets/heroes/m_pyromancer_full.png',
    portImg: './assets/heroes/m_pyromancer_port.jpg',
    desc: 'Pengendali energi api destilasi dengan jubah merah-emas dan tongkat nyala abadi.',
    stats: { magic: 95, mana: 82, defense: 66, speed: 85 },
  },
  {
    id: 'm_chrono',
    gender: 'masculine',
    name: 'Chrono-Mage',
    shortName: 'Chrono-Mage',
    outfitLabel: 'Seragam Waktu',
    accent: '#7298C9',
    fullImg: './assets/heroes/m_chrono_full.png',
    portImg: './assets/heroes/m_chrono_port.jpg',
    desc: 'Penjaga ketepatan waktu dan stabilitas sediaan dengan jubah astral dan jam pasir emas.',
    stats: { magic: 88, mana: 94, defense: 72, speed: 92 },
  },
  {
    id: 'm_alchemist',
    gender: 'masculine',
    name: 'Alchemist',
    shortName: 'Alchemist',
    outfitLabel: 'Kostum Petualang',
    accent: '#2E9E76',
    fullImg: './assets/heroes/m_alchemist_full.png',
    portImg: './assets/heroes/m_alchemist_port.jpg',
    desc: 'Peracik energik berkacamata kuningan dengan rompi petualang penuh botol ramuan.',
    stats: { magic: 84, mana: 88, defense: 78, speed: 86 },
  },
  {
    id: 'm_warlock',
    gender: 'masculine',
    name: 'Warlock',
    shortName: 'Warlock',
    outfitLabel: 'Jubah Kegelapan',
    accent: '#9673C8',
    fullImg: './assets/heroes/m_warlock_full.png',
    portImg: './assets/heroes/m_warlock_port.jpg',
    desc: 'Peneliti grimoire kuno berambut putih dengan mantel ungu-hitam berantai perak.',
    stats: { magic: 94, mana: 90, defense: 68, speed: 76 },
  },
  {
    id: 'm_cleric',
    gender: 'masculine',
    name: 'Cleric',
    shortName: 'Cleric',
    outfitLabel: 'Jubah Cahaya',
    accent: '#D6B66C',
    fullImg: './assets/heroes/m_cleric_full.png',
    portImg: './assets/heroes/m_cleric_port.jpg',
    desc: 'Tabib cahaya berjubah putih-emas dengan tongkat suci pelindung keseimbangan dunia.',
    stats: { magic: 82, mana: 92, defense: 88, speed: 74 },
  },
];

export function findHeroById(heroId, fallbackGender = 'feminine') {
  return (
    HERO_CLASSES.find((h) => h.id === heroId) ||
    HERO_CLASSES.find((h) => h.gender === fallbackGender) ||
    HERO_CLASSES[0]
  );
}

export const CUSTOMIZATION_CATEGORIES = [
  { id: 'accessory', label: 'Aksesori', icon: '🎩' },
  { id: 'expression', label: 'Ekspresi', icon: '☺' },
  { id: 'hairColor', label: 'Aura Magis', icon: '✨' },
  { id: 'outfit', label: 'Kostum Bonus', icon: '🧥' },
];

export const CATALOG_ITEMS = {
  gender: [
    { id: 'feminine', category: 'gender', label: 'Perempuan', price: 0, isFree: true },
    { id: 'masculine', category: 'gender', label: 'Laki-laki', price: 0, isFree: true },
  ],
  skinTone: [
    { id: 'light', category: 'skinTone', label: 'Alami', price: 0, isFree: true, color: '#FCE5D4', shadow: '#E8BEA2' },
    { id: 'ivory', category: 'skinTone', label: 'Gading Hangat', price: 0, isFree: true, color: '#F3CFAF', shadow: '#D8A780' },
    { id: 'medium', category: 'skinTone', label: 'Kuning Langsat', price: 0, isFree: true, color: '#DEAE84', shadow: '#BF885C' },
    { id: 'tan', category: 'skinTone', label: 'Sawo Matang', price: 0, isFree: true, color: '#B97E52', shadow: '#945B35' },
    { id: 'deep', category: 'skinTone', label: 'Cokelat Eksotis', price: 0, isFree: true, color: '#7D4E34', shadow: '#5B341F' },
  ],
  hairStyle: [
    { id: 'long', category: 'hairStyle', label: 'Bawaan Karakter', price: 0, isFree: true },
    { id: 'braided', category: 'hairStyle', label: 'Mahkota Kepang', price: 50, isFree: false },
    { id: 'ponytail', category: 'hairStyle', label: 'Kuncir Tinggi Berpita', price: 60, isFree: false },
  ],
  hairColor: [
    { id: 'brown', category: 'hairColor', label: 'Cahaya Emas', price: 0, isFree: true, color: '#D6B66C', highlight: '#F8DF9F' },
    { id: 'black', category: 'hairColor', label: 'Aura Obsidian', price: 0, isFree: true, color: '#4C4266', highlight: '#7D6FA3' },
    { id: 'blonde', category: 'hairColor', label: 'Sinar Surya', price: 0, isFree: true, color: '#E0B563', highlight: '#FFF2C2' },
    { id: 'red', category: 'hairColor', label: 'Bara Api', price: 0, isFree: true, color: '#D86A5B', highlight: '#FFB49A' },
    { id: 'silver', category: 'hairColor', label: 'Perak Arkana', price: 40, isFree: false, color: '#C6D1E4', highlight: '#F2F6FF' },
    { id: 'emerald', category: 'hairColor', label: 'Zamrud Herbal', price: 40, isFree: false, color: '#2C8A6A', highlight: '#6AD0AB' },
    { id: 'lavender', category: 'hairColor', label: 'Lavender Ramuan', price: 40, isFree: false, color: '#946FC7', highlight: '#DBC8F6' },
  ],
  expression: [
    { id: 'smile', category: 'expression', label: 'Senyum Ceria', price: 0, isFree: true },
    { id: 'curious', category: 'expression', label: 'Fokus Meneliti', price: 0, isFree: true },
    { id: 'calm', category: 'expression', label: 'Tenang & Bijak', price: 0, isFree: true },
    { id: 'wink', category: 'expression', label: 'Kedipan Jenaka', price: 30, isFree: false },
    { id: 'determined', category: 'expression', label: 'Tekad Menyala', price: 30, isFree: false },
  ],
  outfit: [
    { id: 'apprentice_robe', category: 'outfit', label: 'Busana Bawaan Kelas', price: 0, isFree: true, primary: '#593477', trim: '#D6B66C', accent: '#9673C8' },
    { id: 'alchemist_tunic', category: 'outfit', label: 'Tunik Alkemis Eupharia', price: 0, isFree: true, primary: '#2F6863', trim: '#C87D55', accent: '#79BEB4' },
    { id: 'scholar_vest', category: 'outfit', label: 'Rompi Cendekia Akademi', price: 0, isFree: true, primary: '#49285F', trim: '#F2E8D5', accent: '#C18EBE' },
    { id: 'royal_coat', category: 'outfit', label: 'Mantel Apoteker Kerajaan', price: 100, isFree: false, primary: '#30265E', trim: '#D6B66C', accent: '#49A9A1' },
  ],
  accessory: [
    { id: 'none', category: 'accessory', label: 'Bawaan Karakter', price: 0, isFree: true },
    { id: 'beret', category: 'accessory', label: 'Baret Apprentice', price: 0, isFree: true },
    { id: 'glasses', category: 'accessory', label: 'Kacamata Bulat', price: 0, isFree: true },
    { id: 'wizard_hat', category: 'accessory', label: 'Topi Penyihir Agung', price: 80, isFree: false },
    { id: 'monocle', category: 'accessory', label: 'Monokel Herbal', price: 75, isFree: false },
    { id: 'mortar_pin', category: 'accessory', label: 'Pin Mortir Melayang', price: 120, isFree: false },
  ],
};

export const DEFAULT_APPEARANCE = {
  gender: 'feminine',
  heroId: 'f_sorceress',
  skinTone: 'light',
  hairStyle: 'long',
  hairColor: 'brown',
  expression: 'smile',
  outfit: 'apprentice_robe',
  accessory: 'none',
};

export function getFreeItemIds() {
  const ids = [];
  for (const list of Object.values(CATALOG_ITEMS)) {
    for (const item of list) {
      if (item.isFree) ids.push(`${item.category}:${item.id}`);
    }
  }
  return ids;
}

export function findCatalogItem(category, id) {
  return (CATALOG_ITEMS[category] || []).find((i) => i.id === id) || null;
}

export const CHARACTER_PORTRAITS = {
  pip: { name: 'Pip', role: 'Sahabat Pengetahuan', img: './assets/images/pip_portrait.jpg', accent: '#9673C8' },
  aurelia: { name: 'Aurelia', role: 'Apoteker Kerajaan', img: './assets/images/aurelia_portrait.jpg', accent: '#49A9A1' },
  alden: { name: 'dr. Alden', role: 'Tabib Kerajaan', img: './assets/images/alden_portrait.jpg', accent: '#A4D9D1' },
  mira: { name: 'Mira', role: 'Warga Apothecaria', img: './assets/images/mira_portrait.jpg', accent: '#C18EBE' },
  elara: { name: 'Elara', role: 'Formulator Kerajaan', img: './assets/images/elara_portrait.jpg', accent: '#2E9E76' },
  finn: { name: 'Finn', role: 'Asisten Laboratorium', img: './assets/images/finn_portrait.jpg', accent: '#C87D55' },
};

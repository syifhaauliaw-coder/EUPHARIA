// Katalog Kustomisasi Karakter & Potret Tokoh (Bagian A & B — Bahasa Indonesia, hanya 2 gender)

export const CUSTOMIZATION_CATEGORIES = [
  { id: 'gender', label: 'Gender', icon: '✦' },
  { id: 'skinTone', label: 'Warna Kulit', icon: '◐' },
  { id: 'hairStyle', label: 'Gaya Rambut', icon: '✂' },
  { id: 'hairColor', label: 'Warna Rambut', icon: '🎨' },
  { id: 'expression', label: 'Ekspresi', icon: '☺' },
  { id: 'outfit', label: 'Busana', icon: '🧥' },
  { id: 'accessory', label: 'Aksesori', icon: '🎩' },
];

export const CATALOG_ITEMS = {
  gender: [
    { id: 'feminine', category: 'gender', label: 'Perempuan', sublabel: 'Feminine', price: 0, isFree: true },
    { id: 'masculine', category: 'gender', label: 'Laki-laki', sublabel: 'Male', price: 0, isFree: true },
  ],
  skinTone: [
    { id: 'light', category: 'skinTone', label: 'Porselen Terang', price: 0, isFree: true, color: '#FCE5D4', shadow: '#E8BEA2' },
    { id: 'ivory', category: 'skinTone', label: 'Gading Hangat', price: 0, isFree: true, color: '#F3CFAF', shadow: '#D8A780' },
    { id: 'medium', category: 'skinTone', label: 'Kuning Langsat', price: 0, isFree: true, color: '#DEAE84', shadow: '#BF885C' },
    { id: 'tan', category: 'skinTone', label: 'Sawo Matang', price: 0, isFree: true, color: '#B97E52', shadow: '#945B35' },
    { id: 'deep', category: 'skinTone', label: 'Cokelat Eksotis', price: 0, isFree: true, color: '#7D4E34', shadow: '#5B341F' },
  ],
  hairStyle: [
    { id: 'bob', category: 'hairStyle', label: 'Bob Rapi Pendek', price: 0, isFree: true },
    { id: 'messy', category: 'hairStyle', label: 'Layer Pendek Kasual', price: 0, isFree: true },
    { id: 'long', category: 'hairStyle', label: 'Panjang Lurus Anggun', price: 0, isFree: true },
    { id: 'wavy', category: 'hairStyle', label: 'Sebahu Bergelombang', price: 0, isFree: true },
    { id: 'braided', category: 'hairStyle', label: 'Mahkota Kepang Cendekia', price: 50, isFree: false },
    { id: 'ponytail', category: 'hairStyle', label: 'Kuncir Tinggi Berpita', price: 60, isFree: false },
  ],
  hairColor: [
    { id: 'black', category: 'hairColor', label: 'Hitam Obsidian', price: 0, isFree: true, color: '#272036', highlight: '#524770' },
    { id: 'brown', category: 'hairColor', label: 'Cokelat Kastanye', price: 0, isFree: true, color: '#6E4534', highlight: '#A16E54' },
    { id: 'blonde', category: 'hairColor', label: 'Pirang Madu', price: 0, isFree: true, color: '#E0B563', highlight: '#F8DF9F' },
    { id: 'red', category: 'hairColor', label: 'Merah Tembaga', price: 0, isFree: true, color: '#A94139', highlight: '#DA6D5D' },
    { id: 'silver', category: 'hairColor', label: 'Perak Arkana', price: 40, isFree: false, color: '#C6D1E4', highlight: '#F2F6FF' },
    { id: 'emerald', category: 'hairColor', label: 'Zamrud Herbal', price: 40, isFree: false, color: '#2C8A6A', highlight: '#6AD0AB' },
    { id: 'lavender', category: 'hairColor', label: 'Lavender Ramuan', price: 40, isFree: false, color: '#946FC7', highlight: '#DBC8F6' },
  ],
  expression: [
    { id: 'smile', category: 'expression', label: 'Senyum Ceria', price: 0, isFree: true },
    { id: 'curious', category: 'expression', label: 'Ingin Tahu & Fokus', price: 0, isFree: true },
    { id: 'calm', category: 'expression', label: 'Tenang & Percaya Diri', price: 0, isFree: true },
    { id: 'wink', category: 'expression', label: 'Kedipan Jenaka', price: 30, isFree: false },
    { id: 'determined', category: 'expression', label: 'Tekad Menyala', price: 30, isFree: false },
  ],
  outfit: [
    { id: 'apprentice_robe', category: 'outfit', label: 'Jubah Apprentice', price: 0, isFree: true, primary: '#593477', trim: '#D6B66C', accent: '#9673C8' },
    { id: 'alchemist_tunic', category: 'outfit', label: 'Tunik Alkemis', price: 0, isFree: true, primary: '#2F6863', trim: '#C87D55', accent: '#79BEB4' },
    { id: 'scholar_vest', category: 'outfit', label: 'Rompi Cendekia', price: 0, isFree: true, primary: '#49285F', trim: '#F2E8D5', accent: '#C18EBE' },
    { id: 'royal_coat', category: 'outfit', label: 'Mantel Apoteker Kerajaan', price: 100, isFree: false, primary: '#30265E', trim: '#D6B66C', accent: '#49A9A1' },
  ],
  accessory: [
    { id: 'none', category: 'accessory', label: 'Tanpa Aksesori', price: 0, isFree: true },
    { id: 'beret', category: 'accessory', label: 'Baret Apprentice', price: 0, isFree: true },
    { id: 'glasses', category: 'accessory', label: 'Kacamata Bulat', price: 0, isFree: true },
    { id: 'wizard_hat', category: 'accessory', label: 'Topi Penyihir Agung', price: 80, isFree: false },
    { id: 'monocle', category: 'accessory', label: 'Monokel & Kantong Herbal', price: 75, isFree: false },
    { id: 'mortar_pin', category: 'accessory', label: 'Pin Mortir & Alu Melayang', price: 120, isFree: false },
  ],
};

export const DEFAULT_APPEARANCE = {
  gender: 'feminine',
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

// Character Customization Catalog (PRD Section 5.1 & 5.4)
// Source of truth: Table 5.1. Clean item IDs stored separately from player.ownedItems.

export const CUSTOMIZATION_CATEGORIES = [
  { id: 'gender', label: 'Gender', icon: '✦' },
  { id: 'skinTone', label: 'Skin Tone', icon: '◐' },
  { id: 'hairStyle', label: 'Hair Style', icon: '✂' },
  { id: 'hairColor', label: 'Hair Color', icon: '🎨' },
  { id: 'expression', label: 'Expression', icon: '☺' },
  { id: 'outfit', label: 'Outfit', icon: '🧥' },
  { id: 'accessory', label: 'Accessories', icon: '🎩' },
];

export const CATALOG_ITEMS = {
  gender: [
    { id: 'feminine', category: 'gender', label: 'Feminine', price: 0, isFree: true, icon: '♀' },
    { id: 'masculine', category: 'gender', label: 'Masculine', price: 0, isFree: true, icon: '♂' },
    { id: 'neutral', category: 'gender', label: 'Neutral', price: 0, isFree: true, icon: '✦' },
  ],
  skinTone: [
    { id: 'light', category: 'skinTone', label: 'Porcelain / Light', price: 0, isFree: true, color: '#FDE7D6', shadow: '#EAC2A8' },
    { id: 'ivory', category: 'skinTone', label: 'Warm Ivory', price: 0, isFree: true, color: '#F5D4B7', shadow: '#DFB18D' },
    { id: 'medium', category: 'skinTone', label: 'Golden Olive / Medium', price: 0, isFree: true, color: '#DFB28B', shadow: '#C28D63' },
    { id: 'tan', category: 'skinTone', label: 'Caramel Tan', price: 0, isFree: true, color: '#BA8156', shadow: '#97603A' },
    { id: 'deep', category: 'skinTone', label: 'Rich Deep / Espresso', price: 0, isFree: true, color: '#7D4F35', shadow: '#5B3520' },
  ],
  hairStyle: [
    { id: 'bob', category: 'hairStyle', label: 'Short Neat Bob', price: 0, isFree: true },
    { id: 'messy', category: 'hairStyle', label: 'Messy Layered Cut', price: 0, isFree: true },
    { id: 'long', category: 'hairStyle', label: 'Long Straight Hair', price: 0, isFree: true },
    { id: 'wavy', category: 'hairStyle', label: 'Wavy Shoulder-Length', price: 0, isFree: true },
    { id: 'braided', category: 'hairStyle', label: 'Braided Scholar Crown', price: 50, isFree: false },
    { id: 'ponytail', category: 'hairStyle', label: 'High Ponytail with Ribbon', price: 60, isFree: false },
  ],
  hairColor: [
    { id: 'black', category: 'hairColor', label: 'Obsidian Black', price: 0, isFree: true, color: '#262033', highlight: '#4C4266' },
    { id: 'brown', category: 'hairColor', label: 'Chestnut Brown', price: 0, isFree: true, color: '#6E4534', highlight: '#9B6850' },
    { id: 'blonde', category: 'hairColor', label: 'Honey Blonde', price: 0, isFree: true, color: '#E3BA6A', highlight: '#F7DD9F' },
    { id: 'red', category: 'hairColor', label: 'Auburn Red', price: 0, isFree: true, color: '#A94139', highlight: '#D86A5B' },
    { id: 'silver', category: 'hairColor', label: 'Arcane Silver', price: 40, isFree: false, color: '#CDD6E6', highlight: '#F1F5FF' },
    { id: 'emerald', category: 'hairColor', label: 'Herbarium Emerald', price: 40, isFree: false, color: '#2D8A6B', highlight: '#65C7A5' },
    { id: 'lavender', category: 'hairColor', label: 'Potion Lavender', price: 40, isFree: false, color: '#9673C8', highlight: '#D6C5F0' },
  ],
  expression: [
    { id: 'smile', category: 'expression', label: 'Cheerful Smile', price: 0, isFree: true },
    { id: 'curious', category: 'expression', label: 'Curious & Focused', price: 0, isFree: true },
    { id: 'calm', category: 'expression', label: 'Calm & Confident', price: 0, isFree: true },
    { id: 'wink', category: 'expression', label: 'Playful Wink', price: 30, isFree: false },
    { id: 'determined', category: 'expression', label: 'Determined Spark', price: 30, isFree: false },
  ],
  outfit: [
    { id: 'apprentice_robe', category: 'outfit', label: 'Apprentice Robe', price: 0, isFree: true, primary: '#593477', trim: '#D6B66C', accent: '#9673C8' },
    { id: 'alchemist_tunic', category: 'outfit', label: 'Alchemist Tunic', price: 0, isFree: true, primary: '#3A6B68', trim: '#C87D55', accent: '#A4D9D1' },
    { id: 'scholar_vest', category: 'outfit', label: 'Scholar Vest', price: 0, isFree: true, primary: '#49285F', trim: '#F2E8D5', accent: '#C18EBE' },
    { id: 'royal_coat', category: 'outfit', label: 'Royal Apothecary Coat', price: 100, isFree: false, primary: '#30265E', trim: '#D6B66C', accent: '#49A9A1' },
  ],
  accessory: [
    { id: 'none', category: 'accessory', label: 'No Accessory', price: 0, isFree: true },
    { id: 'beret', category: 'accessory', label: 'Apprentice Beret', price: 0, isFree: true },
    { id: 'glasses', category: 'accessory', label: 'Round Reading Glasses', price: 0, isFree: true },
    { id: 'wizard_hat', category: 'accessory', label: 'Grand Wizard Hat', price: 80, isFree: false },
    { id: 'monocle', category: 'accessory', label: 'Herb Pouch & Monocle', price: 75, isFree: false },
    { id: 'mortar_pin', category: 'accessory', label: 'Floating Mortar & Pestle Pin', price: 120, isFree: false },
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

export const NPC_PORTRAITS = {
  pip: { name: 'Pip', role: 'Knowledge Companion', img: './assets/images/pip_portrait.jpg', accent: '#9673C8' },
  aurelia: { name: 'Aurelia', role: 'Royal Pharmacist', img: './assets/images/aurelia_portrait.jpg', accent: '#49A9A1' },
  alden: { name: 'Dr. Alden', role: 'Royal Physician', img: './assets/images/alden_portrait.jpg', accent: '#A4D9D1' },
  mira: { name: 'Mira', role: 'Patient NPC', img: './assets/images/mira_portrait.jpg', accent: '#C18EBE' },
  elara: { name: 'Elara', role: 'Royal Formulator', img: './assets/images/elara_portrait.jpg', accent: '#2E9E76' },
  finn: { name: 'Finn', role: 'Laboratory Assistant', img: './assets/images/finn_portrait.jpg', accent: '#C87D55' },
};

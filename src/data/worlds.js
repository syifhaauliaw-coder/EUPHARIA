// Five Kingdoms of Eupharia & Level Metadata (PRD Sections 1.1, 3.2, 7, 8, 9.1)

export const WORLDS = [
  {
    id: 'apothecaria',
    order: 1,
    name: 'Apothecaria',
    domain: 'Therapeutics',
    tagline: 'Where the art of healing restores life.',
    description:
      'Kerajaan pengobatan dan pemulihan kesehatan; pusat penyembuhan, tanaman obat, klinik terapi, dan ramuan klinis.',
    accentLabel: 'Ungu + Teal + Mint',
    colors: ['#593477', '#49A9A1', '#A4D9D1'],
    mvpUnlocked: true,
    mapPos: { x: 47, y: 50 }, // Center island on world_map.jpg
    icon: '🌿',
    npcs: ['Aurelia (Royal Pharmacist)', 'Dr. Alden (Royal Physician)', 'Mira (Patient)'],
    levels: [1],
    locations: [
      {
        id: 'royal_apothecary',
        name: 'Royal Apothecary',
        desc: 'Kantor Aurelia dan pusat penelaahan terapi kerajaan.',
        activeInMvp: true,
        icon: '🏛️',
        pos: { x: 26, y: 34 },
      },
      {
        id: 'healing_clinic',
        name: 'Healing Clinic',
        desc: 'Klinik pemeriksaan pasien bersama Dr. Alden, ruang arsip, dan apotek klinik.',
        activeInMvp: true,
        icon: '🩺',
        pos: { x: 70, y: 38 },
      },
      {
        id: 'knowledge_library',
        name: 'Knowledge Library',
        desc: 'Perpustakaan arsip klinis dan panduan pengobatan kuno.',
        activeInMvp: false,
        icon: '📚',
        pos: { x: 22, y: 72 },
      },
      {
        id: 'herbal_garden',
        name: 'Herbal Garden',
        desc: 'Taman tanaman obat penyembuh yang harum dan menenangkan.',
        activeInMvp: false,
        icon: '🌸',
        pos: { x: 76, y: 74 },
      },
      {
        id: 'central_plaza',
        name: 'Central Plaza',
        desc: 'Alun-alun air mancur kristal di jantung kota Apothecaria.',
        activeInMvp: false,
        icon: '⛲',
        pos: { x: 50, y: 56 },
      },
    ],
  },
  {
    id: 'alchemora',
    order: 2,
    name: 'Alchemora',
    domain: 'Formulation',
    tagline: 'Where science transforms ingredients into medicine.',
    description:
      'Kerajaan para alkemis dan peracik obat; laboratorium megah tempat bahan aktif dan eksipien berpadu menjadi sediaan farmasi.',
    accentLabel: 'Ungu + Emerald + Copper',
    colors: ['#593477', '#2E9E76', '#C87D55'],
    mvpUnlocked: true, // Unlocked specifically for MVP (PRD Section 1.1 & 3.2)
    mapPos: { x: 74, y: 24 }, // Top-right island
    icon: '⚗️',
    npcs: ['Elara (Royal Formulator)', 'Finn (Laboratory Assistant)'],
    levels: [2],
    locations: [
      {
        id: 'grand_laboratory',
        name: 'Alchemora Grand Laboratory',
        desc: 'Laboratorium formulasi utama tempat Elara & Finn meracik sediaan eksperimental.',
        activeInMvp: true,
        icon: '🧪',
        pos: { x: 50, y: 42 },
      },
      {
        id: 'ingredient_vault',
        name: 'Ingredient Storage',
        desc: 'Rak penyimpanan bahan aktif dan eksipien berkilau.',
        activeInMvp: true,
        icon: '🏺',
        pos: { x: 24, y: 66 },
      },
      {
        id: 'alchemist_foundry',
        name: 'Copper Distillery',
        desc: 'Menara destilasi tembaga di sisi timur Alchemora.',
        activeInMvp: false,
        icon: '🔥',
        pos: { x: 76, y: 66 },
      },
    ],
  },
  {
    id: 'biovale',
    order: 3,
    name: 'Biovale',
    domain: 'Life Sciences',
    tagline: 'Where the mysteries of life unfold.',
    description:
      'Hutan ajaib kehidupan tempat rahasia sel, fisiologi, dan mekanisme organ tubuh manusia dipelajari.',
    accentLabel: 'Ungu + Sage Green + Gold',
    colors: ['#593477', '#7BA87E', '#D6B66C'],
    mvpUnlocked: false,
    mapPos: { x: 73, y: 74 }, // Bottom-right island
    icon: '🧬',
    npcs: ['Coming Soon'],
    levels: [],
    locations: [],
  },
  {
    id: 'microterra',
    order: 4,
    name: 'Microterra',
    domain: 'Microorganisms',
    tagline: 'Where invisible life shapes the world.',
    description:
      'Dunia mikroskopis bercahaya tempat berbagai mikroba, flora normal, dan mekanisme antimikroba hidup berdampingan.',
    accentLabel: 'Ungu + Cyan + Electric Blue',
    colors: ['#593477', '#3CB8C8', '#467CE6'],
    mvpUnlocked: false,
    mapPos: { x: 25, y: 74 }, // Bottom-left island
    icon: '🔬',
    npcs: ['Coming Soon'],
    levels: [],
    locations: [],
  },
  {
    id: 'veridica',
    order: 5,
    name: 'Veridica',
    domain: 'Pharmaceutical Quality',
    tagline: 'Where quality and precision protect every remedy.',
    description:
      'Benteng penjaga mutu dan analisis farmasi; laboratorium pengujian instrumen presisi tinggi serta simbol keseimbangan.',
    accentLabel: 'Ungu + Silver + Ice Blue',
    colors: ['#593477', '#C5CEDB', '#DCE6F5'],
    mvpUnlocked: false,
    mapPos: { x: 26, y: 24 }, // Top-left island
    icon: '⚖️',
    npcs: ['Coming Soon'],
    levels: [],
    locations: [],
  },
];

export const LEVELS_META = [
  {
    id: '1',
    number: 1,
    worldId: 'apothecaria',
    title: "The Patient's Puzzle",
    domain: 'Therapeutics',
    difficulty: 'Pemula',
    type: 'Story-driven case & puzzle investigasi',
    xp: 150,
    coins: 20,
    storyItem: {
      id: 'therapeutic_insight',
      name: 'Therapeutic Insight',
      rarity: 'rare',
      icon: '💎',
      desc: 'Kristal pemahaman klinis yang diperoleh setelah menyusun terapi aman bagi Mira di Apothecaria.',
    },
    codexFragment: 1,
    badge: {
      id: 'healer_initiate',
      name: 'Therapeutics Initiate',
      icon: '🌿',
      desc: 'Menyelesaikan Level 1: The Patient’s Puzzle di Apothecaria.',
    },
    mvpActive: true,
    prerequisite: null,
  },
  {
    id: '2',
    number: 2,
    worldId: 'alchemora',
    title: 'The Incomplete Formula',
    domain: 'Formulation',
    difficulty: 'Pemula – Menengah',
    type: 'Escape room & puzzle laboratorium',
    xp: 150,
    coins: 30,
    storyItem: {
      id: 'crystal_of_formulation',
      name: 'Crystal of Formulation',
      rarity: 'rare',
      icon: '🔮',
      desc: 'Kristal harmoni eksipien dan proses sediaan yang memulihkan laboratorium Alchemora.',
    },
    codexFragment: 1,
    badge: {
      id: 'formula_restorer',
      name: 'Formula Restorer',
      icon: '⚗️',
      desc: 'Menyelesaikan Level 2: The Incomplete Formula di Alchemora.',
    },
    mvpActive: true,
    prerequisite: '1',
  },
];

// Generate locked Level 3..100 metadata for Level Selection display (PRD Section 3.2 & 9.1)
export function getAllLevelsPreview() {
  const locked = [];
  const kingdomCycle = ['apothecaria', 'alchemora', 'biovale', 'microterra', 'veridica'];
  for (let i = 3; i <= 100; i++) {
    locked.push({
      id: String(i),
      number: i,
      worldId: kingdomCycle[(i - 1) % kingdomCycle.length],
      title: `Quest ${i} — Coming Soon`,
      domain: 'Upcoming Realm',
      difficulty: i <= 20 ? 'Menengah' : 'Lanjutan',
      mvpActive: false,
      prerequisite: String(i - 1),
    });
  }
  return [...LEVELS_META, ...locked];
}

export function getWorldById(id) {
  return WORLDS.find((w) => w.id === id) || WORLDS[0];
}

export function getLevelMeta(id) {
  return LEVELS_META.find((l) => l.id === String(id)) || null;
}

export const EDUCATIONAL_DISCLAIMER =
  'Skenario ini bersifat edukasi dan fiktif, bukan rekomendasi terapi atau panduan pembuatan obat nyata.';

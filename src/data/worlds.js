// Lima Kerajaan Eupharia & Metadata Level (Bahasa Indonesia, Tagline Inggris, Tanpa Istilah NPC)

export const WORLDS = [
  {
    id: 'apothecaria',
    order: 1,
    name: 'Apothecaria',
    mapDomain: 'Therapeutics',
    domain: 'Terapeutika (Therapeutics)',
    tagline: 'Where the art of healing restores life.',
    description:
      'Kerajaan pengobatan dan pemulihan kesehatan dengan kubah apotek kaca, taman tanaman obat bercahaya, dan klinik pelayanan klinis.',
    accentLabel: 'Ungu · Teal · Mint',
    colors: ['#593477', '#49A9A1', '#A4D9D1'],
    envImg: './assets/images/world_apothecaria.jpg',
    mvpUnlocked: true,
    mapPos: { x: 47, y: 50 },
    icon: '🌿',
    characters: ['Aurelia (Apoteker Kerajaan)', 'dr. Alden (Tabib Kerajaan)', 'Mira (Warga Apothecaria)'],
    levels: [1],
    locations: [
      {
        id: 'royal_apothecary',
        name: 'Apotek Kerajaan',
        desc: 'Ruang kerja Aurelia yang dipenuhi ramuan herbal dan catatan terapi.',
        activeInMvp: true,
        icon: '🏛️',
        pos: { x: 26, y: 34 },
      },
      {
        id: 'healing_clinic',
        name: 'Klinik Penyembuhan',
        desc: 'Klinik pemeriksaan tempat dr. Alden menangani warga dan menyimpan arsip medis.',
        activeInMvp: true,
        icon: '🩺',
        pos: { x: 70, y: 38 },
      },
      {
        id: 'knowledge_library',
        name: 'Perpustakaan Pengetahuan',
        desc: 'Ruang baca tenang dengan gulungan farmakologi klasik.',
        activeInMvp: false,
        icon: '📚',
        pos: { x: 22, y: 72 },
      },
      {
        id: 'herbal_garden',
        name: 'Taman Herbal',
        desc: 'Taman tanaman obat penyembuh yang bermekaran sepanjang musim.',
        activeInMvp: false,
        icon: '🌸',
        pos: { x: 76, y: 74 },
      },
      {
        id: 'central_plaza',
        name: 'Alun-Alun Kristal',
        desc: 'Pusat kota Apothecaria dengan air mancur berkilau.',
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
    mapDomain: 'Formulation',
    domain: 'Formulasi (Formulation)',
    tagline: 'Where science transforms ingredients into medicine.',
    description:
      'Kerajaan menara alkimia dan laboratorium formulasi; tempat bahan aktif dan eksipien dipadukan secara presisi menjadi sediaan obat.',
    accentLabel: 'Ungu · Zamrud · Tembaga',
    colors: ['#593477', '#2E9E76', '#C87D55'],
    envImg: './assets/images/world_alchemora.jpg',
    mvpUnlocked: true,
    mapPos: { x: 74, y: 24 },
    icon: '⚗️',
    characters: ['Elara (Formulator Kerajaan)', 'Finn (Asisten Laboratorium)'],
    levels: [2],
    locations: [
      {
        id: 'grand_laboratory',
        name: 'Laboratorium Agung Alchemora',
        desc: 'Ruang formulasi utama tempat Elara dan Finn meracik sediaan tablet.',
        activeInMvp: true,
        icon: '🧪',
        pos: { x: 50, y: 40 },
      },
      {
        id: 'ingredient_vault',
        name: 'Ruang Penyimpanan Bahan',
        desc: 'Rak kaca berisi koleksi eksipien farmasi dan timbangan analitik.',
        activeInMvp: true,
        icon: '🏺',
        pos: { x: 25, y: 66 },
      },
      {
        id: 'alchemist_foundry',
        name: 'Menara Destilasi Tembaga',
        desc: 'Menara penyulingan dengan pipa tembaga berkilau di sisi timur.',
        activeInMvp: false,
        icon: '🔥',
        pos: { x: 75, y: 66 },
      },
    ],
  },
  {
    id: 'biovale',
    order: 3,
    name: 'Biovale',
    mapDomain: 'Life Sciences',
    domain: 'Ilmu Hayati (Life Sciences)',
    tagline: 'Where the mysteries of life unfold.',
    description:
      'Hutan ajaib berpendar dengan pepohonan raksasa dan jembatan kristal kehidupan tempat rahasia sel serta fisiologi tubuh dipelajari.',
    accentLabel: 'Ungu · Hijau Sage · Emas',
    colors: ['#593477', '#7BA87E', '#D6B66C'],
    envImg: './assets/images/world_biovale.jpg',
    mvpUnlocked: false,
    mapPos: { x: 73, y: 74 },
    icon: '🧬',
    characters: ['Akan Hadir'],
    levels: [],
    locations: [],
  },
  {
    id: 'microterra',
    order: 4,
    name: 'Microterra',
    mapDomain: 'Microorganisms',
    domain: 'Mikroorganisme (Microorganisms)',
    tagline: 'Where invisible life shapes the world.',
    description:
      'Alam kristal mikroskopis bercahaya cyan dan biru elektrik tempat dunia mikroba, flora normal, dan antimikroba hidup berdampingan.',
    accentLabel: 'Ungu · Cyan · Biru Elektrik',
    colors: ['#593477', '#3CB8C8', '#467CE6'],
    envImg: './assets/images/world_microterra.jpg',
    mvpUnlocked: false,
    mapPos: { x: 25, y: 74 },
    icon: '🔬',
    characters: ['Akan Hadir'],
    levels: [],
    locations: [],
  },
  {
    id: 'veridica',
    order: 5,
    name: 'Veridica',
    mapDomain: 'Pharmaceutical Quality',
    domain: 'Mutu Farmasi (Pharmaceutical Quality)',
    tagline: 'Where quality and precision protect every remedy.',
    description:
      'Benteng observatorium kristal perak dan biru es dengan monumen timbangan keseimbangan penjaga mutu serta analisis instrumen farmasi.',
    accentLabel: 'Ungu · Perak · Biru Es',
    colors: ['#593477', '#C5CEDB', '#DCE6F5'],
    envImg: './assets/images/world_veridica.jpg',
    mvpUnlocked: false,
    mapPos: { x: 26, y: 24 },
    icon: '⚖️',
    characters: ['Akan Hadir'],
    levels: [],
    locations: [],
  },
];

export const LEVELS_META = [
  {
    id: '1',
    number: 1,
    worldId: 'apothecaria',
    title: 'Teka-Teki Pasien Mira',
    domain: 'Terapeutika',
    difficulty: 'Pemula',
    type: 'Investigasi Kasus Klinis & Pemilihan Terapi',
    xp: 150,
    coins: 20,
    storyItem: {
      id: 'therapeutic_insight',
      name: 'Kristal Wawasan Terapi',
      rarity: 'rare',
      icon: '💎',
      desc: 'Artefak pemahaman klinis dari Apothecaria atas ketelitian menelaah keamanan terapi pasien.',
    },
    codexFragment: 1,
    badge: {
      id: 'healer_initiate',
      name: 'Perintis Terapeutika',
      icon: '🌿',
      desc: 'Menyelesaikan Level 1: Teka-Teki Pasien Mira di Apothecaria.',
    },
    mvpActive: true,
    prerequisite: null,
  },
  {
    id: '2',
    number: 2,
    worldId: 'alchemora',
    title: 'Formula yang Hilang',
    domain: 'Formulasi',
    difficulty: 'Pemula – Menengah',
    type: 'Eksplorasi Laboratorium & Kuali Formulasi',
    xp: 150,
    coins: 30,
    storyItem: {
      id: 'crystal_of_formulation',
      name: 'Kristal Formulasi',
      rarity: 'rare',
      icon: '🔮',
      desc: 'Kristal harmoni eksipien dan proses pembuatan tablet yang memulihkan Laboratorium Alchemora.',
    },
    codexFragment: 1,
    badge: {
      id: 'formula_restorer',
      name: 'Pemulih Formula',
      icon: '⚗️',
      desc: 'Menyelesaikan Level 2: Formula yang Hilang di Alchemora.',
    },
    mvpActive: true,
    prerequisite: '1',
  },
];

export function getAllLevelsPreview() {
  const locked = [];
  const kingdomCycle = ['apothecaria', 'alchemora', 'biovale', 'microterra', 'veridica'];
  for (let i = 3; i <= 100; i++) {
    locked.push({
      id: String(i),
      number: i,
      worldId: kingdomCycle[(i - 1) % kingdomCycle.length],
      title: `Misi ${i} — Segera Hadir`,
      domain: 'Kerajaan Berikutnya',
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
  'Skenario ini bersifat edukasi farmasi dan tidak menggantikan konsultasi medis nyata. Penggunaan nama merek dagang bertujuan untuk pembelajaran kefarmasian, bukan rekomendasi penggunaan obat bagi pasien nyata.';

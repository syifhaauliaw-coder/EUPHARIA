// Level 2: The Incomplete Formula — World 2: Alchemora (PRD Section 8)
// Data-driven educational content separated from engine logic for easy SME (ahli materi) review.
// NOTE: Simplified fictional formulation scenario — NOT real drug manufacturing instructions.

export const LEVEL_2_CONTENT = {
  id: '2',
  worldId: 'alchemora',
  title: 'The Incomplete Formula',
  domain: 'Formulation',
  difficulty: 'Pemula – Menengah',
  npcList: ['elara', 'finn', 'pip'],
  objectives: [
    'Mengumpulkan catatan bahan, fungsi eksipien, dan alur proses di laboratorium.',
    'Mencocokkan 5 fungsi eksipien (Pengisi, Binder, Penghancur, Lubrikan, Pemanis).',
    'Memilih eksipien sesuai tujuan formulasi fiktif di Alchemy Lab.',
    'Menyusun urutan proses formulasi dan membuka Formula Lock dengan kode gabungan.',
  ],
  initialHint: 'Masuk ke Alchemora Grand Laboratory untuk menemui Elara dan memeriksa 3 stasiun laboratorium.',

  // Transition dialogue from World 1 to World 2 (PRD Section 8.1)
  worldTransitionDialogue: [
    { speaker: 'pip', text: 'Look! The path to another kingdom has appeared!' },
    { speaker: 'apprentice', text: 'Alchemora?' },
    { speaker: 'pip', text: "That's right! It's the kingdom of formulation. I heard something unusual has happened in its laboratory." },
    { speaker: 'apprentice', text: "Then let's find out what happened." },
  ],

  // Scene 1: Arrival at Alchemora
  scene1Dialogue: [
    { speaker: 'pip', text: 'Welcome to Alchemora! Everything here is created through the art and science of formulation.' },
    { speaker: 'apprentice', text: 'This place looks like a huge laboratory!' },
    { speaker: 'pip', text: 'It is! But something seems to be wrong inside. Let’s enter the laboratory!' },
  ],

  // Scene 2: Meeting Elara
  scene2Dialogue: [
    { speaker: 'elara', text: 'Oh! You must be the apprentice from Apothecaria.' },
    { speaker: 'apprentice', text: 'Yes. We heard there was a problem in the laboratory.' },
    {
      speaker: 'elara',
      text: 'Exactly. One of our experimental formulas is incomplete. Some important notes have disappeared, and several ingredient labels have been mixed up.',
    },
    { speaker: 'pip', text: 'A missing formula? That sounds like another mystery!' },
    { speaker: 'elara', text: 'I need your help to recover the missing information and complete this formulation.' },
  ],

  // Scene 3: Exploring the Laboratory (3 Locations)
  scene3IntroDialogue: [
    { speaker: 'finn', text: 'These are the ingredient records. Some labels are missing, but the descriptions are still here.' },
    { speaker: 'pip', text: "Let's collect everything. We might need these clues later!" },
  ],

  notes: [
    {
      id: 'note_storage',
      locationId: 'ingredient_storage',
      locationName: 'Ingredient Storage',
      notebookField: 'Available Ingredients List',
      title: 'Daftar Bahan Laboratorium',
      icon: '🏺',
      summary: '5 kandidat bahan eksipien fiktif tersedia di rak formulasi.',
      detail:
        'Tersedia di rak: (1) Star-Disintegrant [Penghancur], (2) Silk-Lube Powder [Lubrikan], (3) Mint-Sweet Crystal [Pemanis], (4) Heavy Tar-Wax [Pelapis kedap air lambat larut], (5) Bitter Dye-X [Pewarna pahit].',
      systemNotice: 'New Note Collected — "Available Ingredients List"',
      pipComment: 'Menarik! Tidak semua bahan di rak cocok untuk tujuan formula kita nanti.',
    },
    {
      id: 'note_research',
      locationId: 'research_desk',
      locationName: 'Research Desk',
      notebookField: 'Excipient Functions Guide',
      title: 'Catatan Fungsi Eksipien',
      icon: '📖',
      summary: 'Panduan 5 fungsi utama: Pengisi, Binder, Penghancur, Lubrikan, Pemanis.',
      detail:
        'Pengisi menambah massa/volume; Binder menyatukan partikel; Penghancur membantu sediaan hancur cepat; Lubrikan mengurangi gesekan saat pencetakan; Pemanis memberikan rasa manis yang nyaman.',
      systemNotice: 'New Note Collected — "Excipient Functions Guide"',
      pipComment: 'Catatan ini akan membantu kita meluruskan label yang tertukar!',
    },
    {
      id: 'note_workbench',
      locationId: 'formulation_workbench',
      locationName: 'Formulation Workbench',
      notebookField: 'Formulation Process & Lock Clue',
      title: 'Petunjuk Proses & Kunci Lemari',
      icon: '⚗️',
      summary: 'Urutan 4 tahap formulasi fiktif + kunci 3 digit dari Puzzle A, B, C.',
      detail:
        'Alur catatan Elara: (1) Verifikasi & penimbangan bahan -> (2) Pencampuran bahan aktif, pengisi, binder, penghancur & pemanis -> (3) Penambahan lubrikan di tahap akhir agar tidak melapisi partikel terlalu dini -> (4) Pencetakan & inspeksi sediaan fiktif. Kode lemari = [Digit A] - [Digit B] - [Digit C].',
      systemNotice: 'New Note Collected — "Process & Formula Lock Clue"',
      pipComment: 'Semua catatan terkumpul di Laboratory Notebook! Mari mulai Puzzle A!',
    },
  ],

  // Scene 4: Puzzle A — Excipient Identification (Exact 5 rows from PRD Section 8.6)
  scene4Dialogue: [
    { speaker: 'elara', text: 'Before completing the formula, we need to identify the function of each excipient.' },
    { speaker: 'pip', text: 'Can you match each ingredient function to its correct role?' },
  ],
  puzzleA: {
    id: 'puzzleA',
    title: 'Puzzle A — Excipient Identification',
    instruction:
      'Pasangkan setiap fungsi eksipien di sisi kiri dengan deskripsi yang tepat di sisi kanan untuk memperbaiki label yang tertukar.',
    pairs: [
      { id: 'pengisi', func: 'Pengisi (Filler)', desc: 'Menambah massa atau volume sediaan' },
      { id: 'binder', func: 'Binder (Pengikat)', desc: 'Membantu menyatukan partikel' },
      { id: 'penghancur', func: 'Penghancur (Disintegrant)', desc: 'Membantu sediaan hancur' },
      { id: 'lubrikan', func: 'Lubrikan (Pelicin)', desc: 'Mengurangi gesekan dalam proses pembuatan' },
      { id: 'pemanis', func: 'Pemanis (Sweetener)', desc: 'Memberikan rasa manis' },
    ],
    codeDigit: '5',
    codeClueText: 'Potongan Kode #1 ditemukan: [ 5 ] (5 fungsi eksipien teridentifikasi dengan benar!)',
    hint: 'Buka Laboratory Notebook -> "Excipient Functions Guide" untuk melihat definisi setiap eksipien.',
  },

  // Scene 5: Puzzle B — Formula Selection (Alchemy Lab Mini-Game UI!)
  scene5Dialogue: [
    { speaker: 'elara', text: 'Now that we understand the ingredients, we need to select the ones that fit the formulation objective.' },
    { speaker: 'apprentice', text: "So, we shouldn't choose an ingredient just because we recognize its name?" },
    { speaker: 'elara', text: 'Precisely. Every ingredient must have a purpose.' },
  ],
  puzzleB: {
    id: 'puzzleB',
    title: 'Puzzle B — Formula Selection (Alchemy Lab)',
    objectiveTitle: 'Target Sediaan Fiktif: Tablet Cepat Hancur "Lumina-Mint"',
    objectiveDesc:
      'Pilih TEPAT 3 eksipien ke dalam kuali formulasi agar sediaan fiktif: (1) cepat hancur saat digunakan, (2) tidak lengket/bergesekan saat dicetak, dan (3) memiliki rasa manis yang nyaman.',
    requiredCount: 3,
    ingredients: [
      {
        id: 'disintegrant',
        name: 'Star-Disintegrant',
        role: 'Penghancur',
        icon: '🌿',
        color: '#49A9A1',
        needed: true,
        feedback: 'Tepat! Penghancur membantu sediaan cepat terurai sesuai target formulasi.',
      },
      {
        id: 'lubricant',
        name: 'Silk-Lube Powder',
        role: 'Lubrikan',
        icon: '✨',
        color: '#9673C8',
        needed: true,
        feedback: 'Tepat! Lubrikan mengurangi gesekan agar sediaan tidak menempel pada cetakan.',
      },
      {
        id: 'sweetener',
        name: 'Mint-Sweet Crystal',
        role: 'Pemanis',
        icon: '🍯',
        color: '#D6B66C',
        needed: true,
        feedback: 'Tepat! Pemanis memberikan rasa nyaman yang sesuai untuk tablet fiktif Lumina-Mint.',
      },
      {
        id: 'wax',
        name: 'Heavy Tar-Wax',
        role: 'Pelapis Kedap Air',
        icon: '🕯️',
        color: '#C87D55',
        needed: false,
        feedback: 'Heavy Tar-Wax justru memperlambat hancurnya sediaan—bertentangan dengan tujuan "cepat hancur"!',
      },
      {
        id: 'bitter_dye',
        name: 'Bitter Dye-X',
        role: 'Pewarna Pahit',
        icon: '🧪',
        color: '#C95B7A',
        needed: false,
        feedback: 'Bitter Dye-X memberi rasa pahit dan tidak dibutuhkan oleh tujuan formulasi ini.',
      },
    ],
    codeDigit: '3',
    codeClueText: 'Potongan Kode #2 ditemukan: [ 3 ] (3 eksipien utama sesuai tujuan formulasi!)',
    hint: 'Baca kembali 3 syarat target sediaan: cepat hancur (Penghancur), mengurangi gesekan (Lubrikan), dan rasa manis (Pemanis).',
  },

  // Scene 6: Puzzle C — Process Sequence
  scene6Dialogue: [
    { speaker: 'pip', text: 'Wait! These notes look like parts of a sequence.' },
    { speaker: 'elara', text: 'Correct. Arrange the steps according to the instructions in the laboratory notes.' },
  ],
  puzzleC: {
    id: 'puzzleC',
    title: 'Puzzle C — Process Sequence',
    instruction:
      'Susun 4 kartu tahapan proses formulasi fiktif dari Langkah 1 sampai Langkah 4 sesuai catatan di Formulation Workbench.',
    steps: [
      {
        id: 'step_1',
        order: 1,
        title: 'Verifikasi Label & Penimbangan Bahan',
        desc: 'Memastikan identitas dan jumlah bahan aktif serta eksipien sesuai catatan formula fiktif.',
      },
      {
        id: 'step_2',
        order: 2,
        title: 'Pencampuran Bahan Aktif & Eksipien Utama',
        desc: 'Mencampur bahan aktif dengan pengisi, binder, penghancur, dan pemanis hingga homogen.',
      },
      {
        id: 'step_3',
        order: 3,
        title: 'Penambahan Lubrikan pada Tahap Akhir Pencampuran',
        desc: 'Lubrikan ditambahkan paling akhir sebelum pencetakan agar tidak mengganggu ikatan atau waktu hancur.',
      },
      {
        id: 'step_4',
        order: 4,
        title: 'Pencetakan & Pemeriksaan Visual Sediaan Fiktif',
        desc: 'Membentuk sediaan dan memeriksa keseragaman tampilan fisik akhir.',
      },
    ],
    initialShuffledIds: ['step_3', 'step_1', 'step_4', 'step_2'],
    codeDigit: '4',
    codeClueText: 'Potongan Kode #3 ditemukan: [ 4 ] (4 tahap proses tersusun presisi!)',
    hint: 'Ingat catatan Formulation Workbench: selalu mulai dengan verifikasi & penimbangan, lalu pencampuran utama, lubrikan di akhir sebelum pencetakan, dan diakhiri pencetakan & inspeksi.',
  },

  // Scene 7: Puzzle D — Formula Lock
  scene7Dialogue: [
    { speaker: 'finn', text: 'The cabinet is still locked!' },
    { speaker: 'pip', text: 'Maybe the clues we collected are the key.' },
    { speaker: 'apprentice', text: "Let's combine the results from our previous puzzles." },
  ],
  puzzleD: {
    id: 'puzzleD',
    title: 'Puzzle D — Formula Lock',
    instruction:
      'Masukkan kode 3 digit hasil gabungan Puzzle A, Puzzle B, dan Puzzle C untuk membuka Lemari Formula Elara.',
    expectedCode: ['5', '3', '4'],
    digitLabels: ['Digit A (Puzzle A)', 'Digit B (Puzzle B)', 'Digit C (Puzzle C)'],
    hint: 'Cek ringkasan potongan kode yang telah terbuka: Digit A = 5 (jumlah fungsi eksipien), Digit B = 3 (jumlah eksipien terpilih), Digit C = 4 (jumlah tahapan proses).',
  },

  // Scene 8: Completing the Formula
  scene8Dialogue: [
    { speaker: 'elara', text: "Wonderful! We've recovered the missing formula." },
    {
      speaker: 'apprentice',
      text: 'It took more than finding the ingredients. We had to understand their functions and how they fit together.',
    },
    { speaker: 'elara', text: 'Exactly. Formulation is not simply mixing ingredients. Every component has a purpose.' },
    { speaker: 'pip', text: "Another mystery solved! We're getting better at this!" },
  ],

  // Level Result Pembahasan (PRD Section 8.7 & 10.1)
  explanation: {
    summary:
      'Formulasi sediaan farmasi membutuhkan pemilihan eksipien berbasis fungsi (Pengisi, Binder, Penghancur, Lubrikan, Pemanis) serta urutan proses yang logis. Pada skenario fiktif Lumina-Mint, kombinasi Penghancur + Lubrikan + Pemanis memenuhi karakteristik cepat hancur, tidak lengket saat dicetak, dan nyaman di mulut.',
    whyOthersWrong: [
      {
        option: 'Heavy Tar-Wax (Pelapis Kedap Air)',
        reason: 'Lapisan kedap air menghambat penetrasi cairan sehingga memperlambat hancurnya sediaan.',
      },
      {
        option: 'Bitter Dye-X (Pewarna Pahit)',
        reason: 'Tidak mendukung tujuan akseptabilitas rasa dan tidak memiliki fungsi esensial dalam target formula.',
      },
      {
        option: 'Menambahkan Lubrikan terlalu awal',
        reason: 'Pencampuran lubrikan yang terlalu dini atau terlalu lama dapat melapisi partikel sehingga mengganggu ikatan binder dan memperlambat waktu hancur.',
      },
    ],
    codexEntries: [
      {
        id: 'codex_excipient_roles',
        worldId: 'alchemora',
        domain: 'Formulation',
        title: 'Lima Fungsi Dasar Eksipien Sediaan Padat',
        summary: 'Pengisi, Binder, Penghancur, Lubrikan, dan Pemanis masing-masing memiliki peran spesifik.',
        details:
          'Eksipien bukan sekadar bahan tambahan pasif. Pengisi mengatur bobot/volume, Binder menyatukan serbuk, Penghancur membantu sediaan terurai cepat, Lubrikan mencegah gesekan pada cetakan, dan Pemanis meningkatkan penerimaan pasien.',
      },
      {
        id: 'codex_formulation_sequence',
        worldId: 'alchemora',
        domain: 'Formulation',
        title: 'Pentingnya Urutan Proses Formulasi',
        summary: 'Tahapan pencampuran dan waktu penambahan lubrikan memengaruhi kualitas akhir sediaan.',
        details:
          'Setiap tahap—mulai dari verifikasi bahan, pencampuran homogen, penambahan lubrikan di tahap akhir, hingga pencetakan—menentukan keseragaman dan kinerja sediaan.',
      },
    ],
  },
};

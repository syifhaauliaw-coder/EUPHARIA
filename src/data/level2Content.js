// Level 2: Formula yang Hilang — Kerajaan Alchemora (Formulasi)
// Bagian E, F, G, H: Bahasa Indonesia penuh, nama eksipien farmasi resmi (Handbook of Pharmaceutical Excipients),
// pemisahan Pertanyaan & Jawaban, Kuali (Cauldron) asli, salah = ulangi kasus dari awal.

export const LEVEL_2_CONTENT = {
  id: '2',
  worldId: 'alchemora',
  title: 'Formula yang Hilang',
  domain: 'Formulasi',
  difficulty: 'Pemula – Menengah',
  environments: {
    kingdom: './assets/images/world_alchemora.jpg',
    storage: './assets/images/loc_storage.jpg',
    alchemyLab: './assets/images/alchemy_lab_bg.jpg',
  },
  objectives: [
    'Mengumpulkan berkas formulasi dari tiga stasiun di Laboratorium Alchemora.',
    'Mengidentifikasi peran farmasetis lima eksipien tablet resmi.',
    'Meracik kombinasi eksipien sesuai target sediaan di Kuali Formulasi.',
    'Menyusun urutan proses tabletasi yang benar dan membuka Lemari Formula.',
  ],

  worldTransitionDialogue: [
    { speaker: 'pip', text: 'Lihat! Jalur cahaya menuju kerajaan kedua telah menyala di peta!' },
    { speaker: 'apprentice', text: 'Kerajaan Alchemora?' },
    { speaker: 'pip', text: 'Benar! Kerajaan Formulasi. Kabarnya terjadi kekacauan di Laboratorium Agung mereka.' },
    { speaker: 'apprentice', text: 'Kalau begitu, ayo segera kita selidiki ke sana!' },
  ],

  arrivalDialogue: [
    { speaker: 'pip', text: 'Selamat datang di Alchemora! Menara tembaga dan jendela zamrudnya megah sekali!' },
    { speaker: 'apprentice', text: 'Laboratorium Agung ada tepat di depan kita. Mari masuk dan temui Elara.' },
  ],

  elaraDialogue: [
    { speaker: 'elara', text: 'Oh! Kau pasti Apprentice yang baru memulihkan cahaya di Apothecaria.' },
    { speaker: 'apprentice', text: 'Betul, Elara. Kami mendengar ada formula yang tidak lengkap di laboratorium ini.' },
    {
      speaker: 'elara',
      text: 'Benar sekali. Catatan inti formula tablet cepat hancur kami terkunci di lemari, sementara beberapa label wadah eksipien tertukar.',
    },
    { speaker: 'pip', text: 'Tenang, Elara! Kami siap memeriksa laboratorium dan menyusunnya kembali!' },
    { speaker: 'elara', text: 'Bagus! Bekerjasamalah dengan Finn untuk mengumpulkan seluruh berkas yang tersisa terlebih dahulu.' },
  ],

  finnIntroDialogue: [
    { speaker: 'finn', text: 'Halo! Aku Finn. Wadah-wadah bahan di Ruang Penyimpanan masih lengkap, hanya catatan formulanya tersebar di tiga stasiun.' },
    { speaker: 'pip', text: 'Ayo kita periksa Ruang Penyimpanan Bahan, Meja Riset, dan Meja Formulasi!' },
  ],

  // 3 Catatan Laboratorium Realistis (tidak langsung membocorkan kunci jawaban!)
  notes: [
    {
      id: 'note_storage',
      locationId: 'ingredient_storage',
      locationName: 'Ruang Penyimpanan Bahan',
      notebookField: 'Inventaris Eksipien Tersedia',
      title: 'Daftar Wadah Eksipien di Rak',
      icon: '🏺',
      summary: 'Tercatat 7 eksipien farmasi resmi tersedia di lemari penyimpanan.',
      detail:
        'Bahan di rak: Avicel PH 102 (Microcrystalline Cellulose), PVP K-30 (Povidone), Sodium Starch Glycolate (Primojel®), Magnesium Stearate, Sucralose, Ethylcellulose (polimer hidrofobik penyalut lepas lambat), dan Cetyl Alcohol (basis lemak/lilin untuk sediaan semisolid).',
      systemNotice: 'Catatan tersimpan: Inventaris Eksipien',
      pipComment: 'Menarik! Semua nama eksipien resmi ada di rak, termasuk bahan untuk jenis sediaan lain.',
    },
    {
      id: 'note_research',
      locationId: 'research_desk',
      locationName: 'Meja Riset',
      notebookField: 'Ringkasan Monografi Eksipien',
      title: 'Kutipan Handbook of Pharmaceutical Excipients',
      icon: '📖',
      summary: 'Sifat fisika-kimia singkat eksipien tablet konvensional & cepat hancur.',
      detail:
        'Avicel PH 102 dikenal sebagai pengisi-pengikat serbaguna berkompaktibilitas tinggi. PVP K-30 efektif meningkatkan daya ikat granul/serbuk. Sodium Starch Glycolate mampu mengembang sangat cepat saat kontak air. Magnesium Stearate bersifat hidrofobik dan mengurangi friksi dinding die saat kompresi. Sucralose memberikan rasa manis intens tanpa menambah massa berlebih.',
      systemNotice: 'Catatan tersimpan: Ringkasan Monografi Eksipien',
      pipComment: 'Sifat fisika-kimia ini akan sangat berguna saat kita meracik di kuali nanti!',
    },
    {
      id: 'note_workbench',
      locationId: 'formulation_workbench',
      locationName: 'Meja Formulasi',
      notebookField: 'Catatan Proses & Kunci Lemari',
      title: 'Memo Teknik Pencampuran Elara',
      icon: '⚗️',
      summary: 'Catatan singkat efek waktu pencampuran lubrikan + sistem kunci 3 digit.',
      detail:
        'Catatan Elara: "Ingat! Karena sifatnya hidrofobik, lubrikan logam stearat yang dicampur terlalu awal atau terlalu lama akan menyelimuti granul, menurunkan kekuatan ikat, dan memperlambat waktu hancur tablet. Lemari formula memakai kombinasi 3 angka dari hasil Tahap A, Tahap B, dan Tahap C."',
      systemNotice: 'Catatan tersimpan: Memo Teknik Pencampuran',
      pipComment: 'Ketiga berkas laboratorium terkumpul! Saatnya memulai tantangan formulasi.',
    },
  ],

  // Tahap A: Identifikasi Eksipien Farmasi Resmi (Pertanyaan dipisah dari Jawaban)
  puzzleA: {
    badge: 'Tahap 1 · Identifikasi Eksipien Resmi',
    bg: './assets/images/loc_storage.jpg',
    questionTitle: 'Meluruskan Label Wadah Eksipien Farmasi',
    questionContext:
      'Lima wadah eksipien inti tablet di Ruang Penyimpanan kehilangan label fungsinya. Kau dapat membuka Catatan Lab untuk menelaah monografi eksipien.',
    questionPrompt:
      'Tugasmu: pasangkan kelima eksipien farmasi resmi berikut dengan fungsi farmasetis utamanya secara akurat tanpa kesalahan.',
    answerHeader: 'Pasangkan Eksipien Resmi dengan Fungsinya',
    pairs: [
      { id: 'avicel', func: 'Avicel PH 102 (Microcrystalline Cellulose)', desc: 'Pengisi (Diluent) — menambah massa & kompaktibilitas tablet' },
      { id: 'pvp', func: 'PVP K-30 (Povidone)', desc: 'Pengikat (Binder) — menyatukan partikel serbuk agar tablet tidak rapuh' },
      { id: 'ssg', func: 'Sodium Starch Glycolate (Primojel®)', desc: 'Penghancur (Superdisintegrant) — mengembang cepat membantu tablet hancur' },
      { id: 'mgst', func: 'Magnesium Stearate', desc: 'Lubrikan (Pelicin) — mengurangi gesekan antara tablet dan die mesin cetak' },
      { id: 'sucralose', func: 'Sucralose', desc: 'Pemanis (Sweetener) — memperbaiki akseptabilitas rasa sediaan oral' },
    ],
    codeDigit: '5',
    codeClueText: 'Angka Kunci Pertama terungkap: [ 5 ]',
  },

  // Tahap B: Kuali Formulasi (Alchemy Lab dengan KUALI / CAULDRON asli!)
  puzzleB: {
    badge: 'Tahap 2 · Kuali Formulasi Alchemora',
    bg: './assets/images/alchemy_lab_bg.jpg',
    questionTitle: 'Menentukan Eksipien Target Tablet Cepat Hancur',
    questionContext:
      'Elara menguji formula sediaan tablet edukasi yang dituntut memiliki tiga karakteristik khusus: (1) hancur dengan sangat cepat saat kontak cairan, (2) tidak menempel/bergesekan pada cetakan mesin tablet, dan (3) memiliki rasa manis yang nyaman di mulut.',
    questionPrompt:
      'Dari lima kandidat eksipien nyata yang tersedia di meja Kuali Formulasi, pilih TEPAT TIGA eksipien yang memenuhi ketiga target tersebut. Hati-hati terhadap eksipien yang justru menghambat hancurnya tablet atau ditujukan bagi sediaan semisolid!',
    answerHeader: 'Masukkan Tepat 3 Eksipien ke dalam Kuali Formulasi',
    requiredCount: 3,
    ingredients: [
      {
        id: 'ssg',
        name: 'Sodium Starch Glycolate',
        sub: 'Primojel® · Serbuk putih higroskopis',
        icon: '🌿',
        color: '#49A9A1',
        needed: true,
        feedback: 'Tepat — bertindak sebagai superdisintegran agar tablet cepat hancur.',
      },
      {
        id: 'mgst',
        name: 'Magnesium Stearate',
        sub: 'Serbuk halus hidrofobik',
        icon: '✨',
        color: '#9673C8',
        needed: true,
        feedback: 'Tepat — bertindak sebagai lubrikan untuk mencegah gesekan & lengket pada cetakan.',
      },
      {
        id: 'sucralose',
        name: 'Sucralose',
        sub: 'Kristal manis stabil',
        icon: '🍯',
        color: '#D6B66C',
        needed: true,
        feedback: 'Tepat — bertindak sebagai pemanis untuk kenyamanan rasa.',
      },
      {
        id: 'ethylcellulose',
        name: 'Ethylcellulose',
        sub: 'Polimer selulosa tidak larut air',
        icon: '🕯️',
        color: '#C87D55',
        needed: false,
        feedback: 'Ethylcellulose adalah polimer hidrofobik untuk sediaan lepas lambat (sustained release) — justru memperlambat pelepasan dan bertentangan dengan target cepat hancur!',
      },
      {
        id: 'cetyl_alcohol',
        name: 'Cetyl Alcohol',
        sub: 'Padatan lilin berlemak',
        icon: '🧴',
        color: '#C95B7A',
        needed: false,
        feedback: 'Cetyl Alcohol digunakan sebagai pengemulsi/basis lilin pada sediaan semisolid (krim/salep), bukan untuk tujuan tablet cepat hancur!',
      },
    ],
    codeDigit: '3',
    codeClueText: 'Angka Kunci Kedua terungkap: [ 3 ]',
  },

  // Tahap C: Urutan Proses Formulasi Tablet
  puzzleC: {
    badge: 'Tahap 3 · Urutan Proses Formulasi',
    bg: './assets/images/loc_storage.jpg',
    questionTitle: 'Menyusun Alur Pembuatan Tablet yang Benar',
    questionContext:
      'Memo Elara di Meja Formulasi menyinggung sifat hidrofobik lubrikan logam stearat (Magnesium Stearate) yang memengaruhi ikatan dan waktu hancur bila dicampur pada waktu yang keliru.',
    questionPrompt:
      'Susunlah keempat tahapan proses pencampuran dan pencetakan tablet edukasi berikut dari Langkah 1 hingga Langkah 4 secara tepat.',
    answerHeader: 'Susun Urutan Tahapan Proses (Langkah 1 → 4)',
    steps: [
      {
        id: 'step_1',
        order: 1,
        title: 'Penimbangan & Pengayakan Bahan',
        desc: 'Menimbang zat aktif dan seluruh eksipien sesuai formula lalu mengayak agar ukuran partikel seragam.',
      },
      {
        id: 'step_2',
        order: 2,
        title: 'Pencampuran Homogen Zat Aktif & Eksipien Utama',
        desc: 'Mencampur zat aktif dengan Avicel PH 102, PVP K-30, Sodium Starch Glycolate, dan Sucralose hingga homogen.',
      },
      {
        id: 'step_3',
        order: 3,
        title: 'Penambahan Magnesium Stearate pada Tahap Akhir (Singkat)',
        desc: 'Menambahkan lubrikan di tahap akhir dengan waktu pencampuran singkat agar tidak menyelimuti partikel secara berlebihan.',
      },
      {
        id: 'step_4',
        order: 4,
        title: 'Kompresi (Pencetakan Tablet) & Evaluasi Mutu Fisik',
        desc: 'Mencetak massa serbuk menjadi tablet dan mengevaluasi bobot, kekerasan, kerapuhan, serta waktu hancur.',
      },
    ],
    initialShuffledIds: ['step_3', 'step_1', 'step_4', 'step_2'],
    codeDigit: '4',
    codeClueText: 'Angka Kunci Ketiga terungkap: [ 4 ]',
  },

  // Tahap D: Kunci Lemari Formula
  puzzleD: {
    badge: 'Tahap 4 · Kunci Lemari Formula',
    bg: './assets/images/alchemy_lab_bg.jpg',
    questionTitle: 'Membuka Lemari Formula Elara',
    questionContext:
      'Finn menunjuk lemari berkunci di tengah laboratorium. Ketiga angka kunci telah kau kumpulkan dari keberhasilan Tahap 1, Tahap 2, dan Tahap 3.',
    questionPrompt:
      'Apakah kau siap memasukkan kombinasi 3 angka tersebut untuk membuka Lemari Formula dan memulihkan catatan Elara?',
    answerHeader: 'Putar Dial Kunci Lemari Formula',
    expectedCode: ['5', '3', '4'],
    digitLabels: ['Digit 1 (Tahap 1)', 'Digit 2 (Tahap 2)', 'Digit 3 (Tahap 3)'],
  },

  completionDialogue: [
    { speaker: 'elara', text: 'Luar biasa! Lemari terbuka dan seluruh halaman formula telah pulih sempurna!' },
    { speaker: 'apprentice', text: 'Ternyata formulasi bukan sekadar mencampur bahan. Sifat tiap eksipien dan urutan pencampuran menentukan hasil akhirnya.' },
    { speaker: 'elara', text: 'Tepat sekali. Itulah jiwa sejati ilmu formulasi di Alchemora!' },
    { speaker: 'pip', text: 'Cahaya kedua menyala menuju The Pharmacrystal! Kerja sama kita makin hebat!' },
  ],

  explanation: {
    summary:
      'Formulasi sediaan tablet menuntut pemilihan eksipien farmasi yang sesuai tujuan (Avicel PH 102 sebagai pengisi, PVP K-30 sebagai pengikat, Sodium Starch Glycolate sebagai superdisintegran, Magnesium Stearate sebagai lubrikan, dan Sucralose sebagai pemanis) serta penambahan lubrikan pada tahap akhir pencampuran agar tidak mengganggu ikatan granul maupun waktu hancur.',
    whyOthersWrong: [
      {
        option: 'Ethylcellulose (Polimer Selulosa Hidrofobik)',
        reason: 'Digunakan untuk penyalutan atau matriks pelepasan diperlambat (sustained release), sehingga bertentangan dengan target tablet cepat hancur.',
      },
      {
        option: 'Cetyl Alcohol',
        reason: 'Berperan sebagai agen pengeras/emulsifier berbasis lemak untuk sediaan semisolid (krim/salep), bukan untuk formulasi tablet cepat hancur.',
      },
      {
        option: 'Mencampur Magnesium Stearate terlalu awal',
        reason: 'Sifat hidrofobik Magnesium Stearate dapat membentuk lapisan film di permukaan partikel bila dicampur terlalu dini/lama, menurunkan kekerasan tablet dan memperlambat waktu hancur.',
      },
    ],
    codexEntries: [
      {
        id: 'codex_excipient_roles',
        worldId: 'alchemora',
        domain: 'Formulasi',
        title: 'Lima Golongan Eksipien Inti Sediaan Tablet',
        summary: 'Avicel PH 102 (Pengisi), PVP K-30 (Pengikat), Sodium Starch Glycolate (Superdisintegran), Magnesium Stearate (Lubrikan), dan Sucralose (Pemanis).',
        details:
          'Setiap eksipien farmasi memiliki fungsi spesifik yang tercantum dalam monografi resmi. Pemilihan eksipien harus selalu selaras dengan profil pelepasan dan rute sediaan yang ditargetkan.',
      },
      {
        id: 'codex_formulation_sequence',
        worldId: 'alchemora',
        domain: 'Formulasi',
        title: 'Pengaruh Urutan Pencampuran Lubrikan pada Tablet',
        summary: 'Magnesium Stearate ditambahkan di akhir sebelum kompresi dengan durasi pencampuran singkat.',
        details:
          'Penambahan lubrikan pada tahap akhir memastikan gesekan pada cetakan berkurang tanpa mengorbankan kompaktibilitas granul maupun kecepatan hancurnya tablet.',
      },
    ],
  },
};

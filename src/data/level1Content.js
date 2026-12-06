// Level 1: Teka-Teki Pasien Mira — Kerajaan Apothecaria (Terapeutika)
// Bagian C, F, G: 3 ruangan eksplorasi berbeda (Klinik, Ruang Arsip, Apotek Klinik),
// TANPA deskripsi obat / uraian farmakologi tambahan pada pilihan obat (hanya info yang diperlukan kasus).

export const LEVEL_1_CONTENT = {
  id: '1',
  worldId: 'apothecaria',
  title: 'Teka-Teki Pasien Mira',
  domain: 'Terapeutika',
  difficulty: 'Pemula',
  environments: {
    town: './assets/images/world_apothecaria.jpg',
    apothecary: './assets/images/loc_apothecary.jpg',
    clinic: './assets/images/loc_clinic.jpg',
    archive: './assets/images/loc_archive.jpg',
    pharmacy: './assets/images/loc_clinic_pharmacy.jpg',
  },
  objectives: [
    'Jelajahi Ruang Konsultasi, Ruang Arsip Medis, dan Apotek Klinik.',
    'Periksa berkas dan temui tokoh di setiap ruangan.',
    'Tentukan pilihan terapi dan pemantauan yang aman untuk Mira.',
  ],

  arrivalDialogue: [
    { speaker: 'pip', text: 'Selamat datang di Apothecaria! Di sinilah seni penyembuhan dan ilmu terapeutika dijaga.' },
    { speaker: 'apprentice', text: 'Suasana kotanya hidup sekali! Ayo kita melangkah menuju Apotek Kerajaan.' },
  ],

  aureliaDialogue: [
    { speaker: 'aurelia', text: 'Ah, kau pasti Apprentice baru dari Akademi. Aku sudah menantikan kedatanganmu.' },
    { speaker: 'apprentice', text: 'Salam, Aurelia. Ada kasus pasien yang membutuhkan bantuan kami?' },
    { speaker: 'aurelia', text: 'Benar. Seorang warga bernama Mira datang ke Klinik Penyembuhan dengan keluhan demam dan nyeri, tetapi catatan medisnya tersebar di tiga ruangan.' },
    {
      speaker: 'aurelia',
      text: 'Maukah kau memasuki Klinik Penyembuhan, memeriksa berkas di tiap ruangan, lalu membantu menentukan terapi terbaik untuknya?',
      choices: [
        { id: 'help', label: 'Siap, aku akan memeriksanya sekarang.' },
        { id: 'more', label: 'Ruangan mana saja yang harus kutuju?' },
      ],
    },
  ],

  aureliaExtraInfo: [
    {
      speaker: 'aurelia',
      text: 'Masuklah ke Ruang Konsultasi untuk menemui dr. Alden dan Mira, lalu telusuri Ruang Arsip Medis serta Apotek Klinik melalui pintu penghubung.',
    },
  ],

  clinicDialogue: [
    { speaker: 'alden', text: 'Selamat datang di Ruang Konsultasi. Ini Mira — sejak dua hari lalu ia mengeluh demam dan nyeri otot.' },
    { speaker: 'mira', text: 'Badanku pegal dan demam. Aku pernah bermasalah di lambung setelah minum obat tertentu, jadi aku ragu memilih sendiri.' },
    { speaker: 'pip', text: 'Ayo periksa berkas di meja konsultasi, lalu masuk ke Ruang Arsip Medis dan Apotek Klinik!' },
  ],

  // 3 Ruangan Nyata yang Dapat Dimasuki & Dijelajahi Pemain!
  rooms: [
    {
      id: 'consultation_room',
      clueId: 'clue_complaint',
      name: 'Ruang Konsultasi',
      bg: './assets/images/loc_clinic.jpg',
      notebookField: 'Keluhan Utama Pasien',
      title: 'Lembar Pemeriksaan — Mira (28 th)',
      icon: '📋',
      objectPos: { x: 48, y: 58 },
      objectLabel: 'Berkas Meja Konsultasi',
      npcPresent: { id: 'alden', label: 'dr. Alden & Mira', x: 76, y: 56 },
      summary: 'Demam 38,2°C & nyeri otot sejak 2 hari; belum minum obat.',
      detail: 'Pasien Mira (28 tahun). Keluhan: demam 38,2°C dan nyeri otot sejak 2 hari terakhir. Belum mengonsumsi obat pereda demam atau nyeri. Fungsi hati dan ginjal normal.',
      systemNotice: 'Ditemukan: Lembar Pemeriksaan Mira',
      pipComment: 'Keluhan Mira sudah tercatat. Coba lewati pintu menuju Ruang Arsip Medis!',
      doors: [
        { target: 'medical_archive', label: 'Pintu ke Ruang Arsip', x: 14, y: 52 },
        { target: 'clinic_pharmacy', label: 'Pintu ke Apotek Klinik', x: 88, y: 52 },
      ],
    },
    {
      id: 'medical_archive',
      clueId: 'clue_history',
      name: 'Ruang Arsip Medis',
      bg: './assets/images/loc_archive.jpg',
      notebookField: 'Riwayat Penyakit & Alergi',
      title: 'Buku Arsip Medis Mira',
      icon: '🗂️',
      objectPos: { x: 54, y: 60 },
      objectLabel: 'Buku Arsip Terbuka',
      summary: 'Riwayat gastritis erosif; alergi aspirin & kotrimoksazol.',
      detail: 'Riwayat penyakit: gastritis erosif berulang. Riwayat alergi: biduran (urtikaria) terhadap asam asetilsalisilat (aspirin) dan kotrimoksazol.',
      systemNotice: 'Ditemukan: Riwayat Penyakit & Alergi Mira',
      pipComment: 'Catatan riwayat lambung dan alergi ini tersimpan di Catatan Kasus!',
      doors: [
        { target: 'consultation_room', label: 'Kembali ke Konsultasi', x: 86, y: 56 },
        { target: 'clinic_pharmacy', label: 'Pintu ke Apotek Klinik', x: 16, y: 56 },
      ],
    },
    {
      id: 'clinic_pharmacy',
      clueId: 'clue_medication',
      name: 'Apotek Klinik',
      bg: './assets/images/loc_clinic_pharmacy.jpg',
      notebookField: 'Catatan Obat Rutin',
      title: 'Buku Resep Aktif Klinik',
      icon: '💊',
      objectPos: { x: 46, y: 62 },
      objectLabel: 'Buku Resep di Meja Racik',
      summary: 'Terapi rutin: Simarc-2® (Warfarin 2 mg) 1× sehari.',
      detail: 'Obat rutin yang sedang digunakan Mira: Simarc-2® (Warfarin Natrium 2 mg) 1× sehari sesuai jadwal pemantauan dokter.',
      systemNotice: 'Ditemukan: Catatan Obat Rutin Mira',
      pipComment: 'Ketiga ruangan sudah diperiksa! Ayo kembali temui Aurelia untuk menentukan terapi.',
      doors: [
        { target: 'consultation_room', label: 'Kembali ke Konsultasi', x: 16, y: 56 },
        { target: 'medical_archive', label: 'Pintu ke Ruang Arsip', x: 86, y: 56 },
      ],
    },
  ],

  // Tahap Kasus (Bagian F: TANPA deskripsi obat / uraian farmakologi tambahan pada pilihan obat!)
  steps: [
    {
      id: 'stepA',
      badge: 'Tahap 1 · Profil Pasien',
      bg: './assets/images/loc_clinic.jpg',
      questionTitle: 'Menelaah Data Klinis Mira',
      questionContext: 'Seluruh catatan dari Ruang Konsultasi, Ruang Arsip Medis, dan Apotek Klinik sudah tersimpan di Catatan Kasus.',
      questionPrompt: 'Kombinasi data pasien manakah yang wajib menjadi perhatian utama sebelum menentukan terapi Mira?',
      answerHeader: 'Tentukan Fokus Pengkajian Pasien',
      options: [
        {
          id: 'a1',
          label: 'Riwayat gastritis erosif, penggunaan rutin Simarc-2® (Warfarin), dan alergi aspirin.',
          isCorrect: true,
          feedback: 'Tepat! Ketiga data klinis tersebut menentukan batas keamanan pilihan obat Mira.',
        },
        {
          id: 'a2',
          label: 'Keluhan baru berlangsung 2 hari sehingga riwayat pasien belum perlu ditinjau.',
          isCorrect: false,
          feedback: 'Belum tepat. Riwayat alergi, kondisi lambung, dan obat rutin tetap harus ditinjau sebelum memilih terapi.',
        },
        {
          id: 'a3',
          label: 'Usia pasien masih muda sehingga obat rutin dapat diabaikan.',
          isCorrect: false,
          feedback: 'Belum tepat. Obat rutin yang sedang dikonsumsi pasien selalu wajib dipertimbangkan.',
        },
      ],
    },
    {
      id: 'stepB',
      badge: 'Tahap 2 · Pilihan Terapi',
      bg: './assets/images/loc_apothecary.jpg',
      questionTitle: 'Menentukan Produk untuk Mira',
      questionContext: 'Empat produk yang tersedia di Apotek Kerajaan telah disiapkan di meja Aurelia.',
      questionPrompt: 'Berdasarkan Catatan Kasus Mira, produk manakah yang paling tepat dipilih?',
      answerHeader: 'Pilih Satu Produk di Meja Apotek',
      isProductCards: true,
      // BAGIAN F: HANYA Nama Produk & Zat Aktif — TANPA deskripsi fungsi/indikasi/interaksi/farmakologi!
      options: [
        {
          id: 'b_proris',
          name: 'Proris®',
          activeIngredient: 'Ibuprofen 400 mg',
          isCorrect: false,
          feedback: 'Pilihan ini berisiko bagi riwayat lambung dan terapi rutin Mira. Tinjau kembali Catatan Kasus.',
        },
        {
          id: 'b_sanmol',
          name: 'Sanmol®',
          activeIngredient: 'Paracetamol 500 mg',
          isCorrect: true,
          feedback: 'Tepat! Sanmol® (Paracetamol 500 mg) paling sesuai dan aman dengan profil klinis Mira.',
        },
        {
          id: 'b_ponstan',
          name: 'Ponstan®',
          activeIngredient: 'Asam Mefenamat 500 mg',
          isCorrect: false,
          feedback: 'Pilihan ini tidak aman untuk kondisi lambung dan obat rutin Mira. Periksa kembali Catatan Kasus.',
        },
        {
          id: 'b_aspilets',
          name: 'Aspilets®',
          activeIngredient: 'Asam Asetilsalisilat',
          isCorrect: false,
          feedback: 'Pilihan ini bertentangan dengan riwayat alergi dan profil keamanan Mira. Coba periksa kembali.',
        },
      ],
    },
    {
      id: 'stepC',
      badge: 'Tahap 3 · Pemantauan Pasien',
      bg: './assets/images/loc_clinic_pharmacy.jpg',
      questionTitle: 'Rencana Pemantauan & Edukasi',
      questionContext: 'Sanmol® telah dipilih untuk Mira. Sebelum menyerahkan obat, tentukan langkah pemantauan yang tepat.',
      questionPrompt: 'Rencana pemantauan dan edukasi manakah yang paling sesuai disampaikan kepada Mira?',
      answerHeader: 'Pilih Rencana Pemantauan Pasien',
      options: [
        {
          id: 'c1',
          label: 'Gunakan sesuai batas dosis harian aman, pantau perbaikan demam dan nyeri, tetap lanjutkan obat rutin sesuai arahan dokter, serta periksa kembali bila keluhan menetap >3 hari.',
          isCorrect: true,
          feedback: 'Tepat! Pemantauan perbaikan gejala, kepatuhan dosis aman, dan kelanjutan terapi dokter menjaga keselamatan Mira.',
        },
        {
          id: 'c2',
          label: 'Hentikan Simarc-2® sendiri selama demam berlangsung.',
          isCorrect: false,
          feedback: 'Belum tepat. Obat rutin pasien tidak boleh dihentikan sendiri tanpa persetujuan dokter.',
        },
        {
          id: 'c3',
          label: 'Gandakan dosis bila demam belum turun dalam 1 jam.',
          isCorrect: false,
          feedback: 'Belum tepat. Dosis obat tidak boleh digandakan melebihi aturan pakai.',
        },
      ],
    },
  ],

  completionDialogue: [
    { speaker: 'aurelia', text: 'Kerja bagus, Apprentice! Cahaya Apothecaria kembali bersinar karena ketelitianmu memahami pasien.' },
    { speaker: 'mira', text: 'Terima kasih banyak! Sekarang aku merasa jauh lebih tenang.' },
    { speaker: 'pip', text: 'Lihat ke luar jendela! Cahaya emas Apothecaria mulai mengalir menuju kerajaan berikutnya!' },
  ],

  explanation: {
    summary:
      'Berdasarkan profil kasus Mira (demam & nyeri otot, riwayat gastritis erosif, alergi aspirin, serta penggunaan rutin Simarc-2®), Sanmol® (Paracetamol 500 mg) dipilih sebagai opsi paling aman dibanding Proris®, Ponstan®, maupun Aspilets®, disertai edukasi batas dosis harian dan pemantauan keluhan.',
    whyOthersWrong: [
      { option: 'Proris® & Ponstan®', reason: 'Kurang aman bagi riwayat gastritis erosif dan pasien pengguna terapi rutin Warfarin.' },
      { option: 'Aspilets®', reason: 'Kontraindikasi terhadap riwayat alergi aspirin serta profil keamanan pasien.' },
    ],
    codexEntries: [
      {
        id: 'codex_patient_assessment',
        worldId: 'apothecaria',
        domain: 'Terapeutika',
        title: 'Pengkajian Profil Pasien',
        summary: 'Memeriksa keluhan utama, riwayat penyakit, alergi, dan pengobatan rutin sebelum memilih terapi.',
        details: 'Keputusan terapi yang aman selalu mempertimbangkan seluruh catatan klinis pasien secara menyeluruh.',
      },
      {
        id: 'codex_safety_monitoring',
        worldId: 'apothecaria',
        domain: 'Terapeutika',
        title: 'Pemantauan & Edukasi Pasien',
        summary: 'Memastikan dosis aman, perbaikan keluhan, dan kelanjutan obat rutin sesuai dokter.',
        details: 'Edukasi yang jelas membantu pasien menjalani terapi dengan aman dan mengetahui kapan harus kembali ke klinik.',
      },
    ],
  },
};

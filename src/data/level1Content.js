// Level 1: Teka-Teki Pasien Mira — Kerajaan Apothecaria (Terapeutika)
// Bagian E & F: Bahasa Indonesia penuh, produk merek dagang nyata beredar di Indonesia (BPOM),
// catatan realistis tanpa mengarahkan langsung ke jawaban, pemisahan Pertanyaan & Jawaban.
// DISCLAIMER: Merek dagang hanya digunakan dalam konteks edukasi kefarmasian, bukan rekomendasi klinis pasien nyata.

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
  },
  objectives: [
    'Mengumpulkan data klinis Mira dari tiga ruang di Klinik Penyembuhan.',
    'Menelaah keterkaitan keluhan, riwayat penyakit, alergi, dan obat rutin.',
    'Memilih terapi yang tepat dan aman berdasarkan profil klinis pasien.',
    'Menyusun rencana pemantauan dan edukasi pasien pasca-terapi.',
  ],

  arrivalDialogue: [
    { speaker: 'pip', text: 'Selamat datang di Apothecaria! Di sinilah seni penyembuhan dan ilmu terapeutika dijaga.' },
    { speaker: 'apprentice', text: 'Kubah kaca dan taman herbalnya indah sekali! Ke mana kita harus melangkah dulu, Pip?' },
    { speaker: 'pip', text: 'Aurelia menunggu kita di Apotek Kerajaan. Ayo hampiri pintu Apotek Kerajaan!' },
  ],

  aureliaDialogue: [
    { speaker: 'aurelia', text: 'Ah, kau pasti Apprentice baru dari Akademi. Aku sudah menantikan kedatanganmu.' },
    { speaker: 'apprentice', text: 'Salam, Aurelia. Ada kasus yang membutuhkan bantuan kami hari ini?' },
    { speaker: 'aurelia', text: 'Seorang warga bernama Mira datang ke Klinik Penyembuhan dengan keluhan demam dan nyeri, namun berkas medisnya terpisah di beberapa ruangan.' },
    { speaker: 'pip', text: 'Kita tidak boleh langsung memilihkan obat sebelum tahu kondisi lengkap Mira, ya!' },
    {
      speaker: 'aurelia',
      text: 'Tepat sekali. Maukah kau membantu menelusuri rekam medisnya dan menyusun keputusan terapi yang aman?',
      choices: [
        { id: 'help', label: 'Siap, aku akan menyelidikinya.' },
        { id: 'more', label: 'Ceritakan lebih dulu situasi di klinik.' },
      ],
    },
  ],

  aureliaExtraInfo: [
    {
      speaker: 'aurelia',
      text: 'dr. Alden sudah memeriksa Mira di Ruang Konsultasi. Riwayat penyakitnya ada di Ruang Arsip Medis, sedangkan daftar obat rutinnya tercatat di Apotek Klinik.',
    },
    {
      speaker: 'pip',
      text: 'Ayo kita catat setiap fakta dengan teliti. Satu kesalahan analisis bisa membahayakan pasien!',
    },
  ],

  clinicDialogue: [
    { speaker: 'alden', text: 'Selamat datang di Klinik Penyembuhan. Ini Mira — sejak dua hari lalu ia mengeluh demam dan nyeri badan.' },
    { speaker: 'mira', text: 'Badanku terasa pegal sekali dan agak demam. Aku takut sembarangan minum obat karena dulu pernah bermasalah setelah minum pereda nyeri.' },
    { speaker: 'alden', text: 'Periksalah dokumen di tiga ruangan klinik ini dan telaah sendiri data klinisnya sebelum menentukan rekomendasi.' },
    { speaker: 'pip', text: 'Mari kita periksa Ruang Konsultasi, Ruang Arsip Medis, dan Apotek Klinik!' },
  ],

  // Dokumen klinis realistis — menyajikan fakta mentah, TIDAK langsung menyebut obat mana yang benar
  clues: [
    {
      id: 'clue_complaint',
      locationId: 'consultation_room',
      locationName: 'Ruang Konsultasi',
      notebookField: 'Anamnesis & Keluhan Utama',
      title: 'Lembar Pemeriksaan Awal — Mira (28 th)',
      icon: '📋',
      summary: 'Demam 38,2°C & mialgia (nyeri otot) sejak 2 hari; belum minum obat pereda nyeri.',
      detail:
        'Keluhan utama: Demam ringan-sedang (suhu aksila 38,2°C), pegal pada sendi dan otot tubuh selama 2 hari terakhir. Tanda vital lain stabil. Belum mengonsumsi antipiretik/analgesik apa pun di rumah. Target terapi: meredakan demam dan nyeri agar dapat beristirahat.',
      systemNotice: 'Berkas tersimpan: Anamnesis & Keluhan Utama',
      pipComment: 'Keluhan utamanya sudah tercatat. Mari periksa ruangan berikutnya.',
    },
    {
      id: 'clue_history',
      locationId: 'medical_archive',
      locationName: 'Ruang Arsip Medis',
      notebookField: 'Riwayat Penyakit & Alergi',
      title: 'Arsip Rekam Medis Pasien',
      icon: '🗂️',
      summary: 'Riwayat gastritis erosif berulang; fungsi hati & ginjal normal; alergi aspirin & kotrimoksazol.',
      detail:
        'Riwayat penyakit: Pernah mengalami gastritis erosif (nyeri ulu hati berat dan iritasi mukosa lambung) dua tahun lalu. Pemeriksaan laboratorium terbaru menunjukkan fungsi hati (SGOT/SGPT) dan ginjal dalam batas normal. Riwayat alergi: Urtikaria (biduran) terhadap asam asetilsalisilat (aspirin) dan kotrimoksazol.',
      systemNotice: 'Berkas tersimpan: Riwayat Penyakit & Alergi',
      pipComment: 'Catatan riwayat lambung dan alergi ini sangat penting untuk disimpan.',
    },
    {
      id: 'clue_medication',
      locationId: 'clinic_pharmacy',
      locationName: 'Apotek Klinik',
      notebookField: 'Profil Penggunaan Obat Rutin',
      title: 'Catatan Resep Aktif Pasien',
      icon: '💊',
      summary: 'Terapi rutin: Simarc-2® (Warfarin Natrium 2 mg) 1× sehari sesuai pemantauan INR.',
      detail:
        'Obat rutin yang sedang dikonsumsi: Simarc-2® (Warfarin Natrium 2 mg, antikoagulan oral terdaftar BPOM) 1 tablet sehari pada malam hari untuk pencegahan tromboemboli pasca-DVT, dengan kontrol INR berkala oleh dokter. Pasien tidak mengonsumsi obat bebas atau suplemen herbal lain.',
      systemNotice: 'Berkas tersimpan: Profil Penggunaan Obat Rutin',
      pipComment: 'Ketiga berkas sudah lengkap di Catatan Kasus! Saatnya masuk ke tahap analisis.',
    },
  ],

  // 4 Tahap Kasus Saling Berkaitan — Setiap tahap DIPISAH antara Layar Pertanyaan dan Layar Jawaban!
  // Jika salah di tahap mana pun, pemain melihat alasan ilmiah singkat lalu HARUS mengulangi kasus dari awal.
  steps: [
    {
      id: 'stepA',
      badge: 'Tahap 1 · Pengkajian Profil Pasien',
      bg: './assets/images/loc_clinic.jpg',
      questionTitle: 'Analisis Faktor Risiko Sebelum Memilih Terapi',
      questionContext:
        'Kau telah mengumpulkan seluruh catatan klinis Mira di Catatan Kasus (klik tombol Catatan Kasus di kanan atas bila ingin menelaahnya kembali).',
      questionPrompt:
        'Sebelum memilih produk obat pereda demam dan nyeri, kombinasi faktor klinis manakah yang PALING menentukan keamanan terapi bagi Mira?',
      answerHeader: 'Pilih Analisis Profil Pasien yang Tepat',
      options: [
        {
          id: 'a1',
          label: 'Riwayat gastritis erosif, penggunaan rutin Warfarin (Simarc-2®), serta riwayat alergi aspirin.',
          isCorrect: true,
          feedback:
            'Analisis tepat! Ketiga faktor tersebut secara langsung membatasi pilihan analgesik-antipiretik yang aman bagi saluran cerna, hemostasis, dan sistem imun Mira.',
        },
        {
          id: 'a2',
          label: 'Lama keluhan baru 2 hari sehingga semua pereda nyeri bebas boleh digunakan tanpa pengecekan riwayat.',
          isCorrect: false,
          feedback:
            'Kurang tepat. Durasi gejala yang singkat tidak menghilangkan risiko reaksi alergi obat, iritasi lambung, maupun interaksi dengan antikoagulan oral.',
        },
        {
          id: 'a3',
          label: 'Usia pasien yang masih muda (28 tahun) sehingga interaksi obat tidak perlu dipertimbangkan.',
          isCorrect: false,
          feedback:
            'Kurang tepat. Interaksi obat seperti antikoagulan oral dan riwayat gastritis erosif tetap berisiko tinggi pada usia berapa pun.',
        },
      ],
    },
    {
      id: 'stepB',
      badge: 'Tahap 2 · Pemilihan Produk Terapi',
      bg: './assets/images/loc_apothecary.jpg',
      questionTitle: 'Menentukan Produk Analgesik-Antipiretik yang Rasional',
      questionContext:
        'Aurelia meletakkan empat sediaan obat yang beredar resmi di Indonesia (terdaftar BPOM) di meja Apotek Kerajaan. Masing-masing memiliki zat aktif dan profil keamanan berbeda.',
      questionPrompt:
        'Berdasarkan keseluruhan profil klinis Mira (demam 38,2°C & mialgia, riwayat gastritis erosif, alergi aspirin, serta penggunaan rutin Warfarin), produk manakah yang PALING TEPAT dipilih?',
      answerHeader: 'Pilih Satu Produk Terapi untuk Mira',
      isProductCards: true,
      options: [
        {
          id: 'b_proris',
          name: 'Proris® Kaplet / Tablet',
          activeIngredient: 'Ibuprofen 400 mg (OAINS / NSAID)',
          meta: 'Terdaftar BPOM · Golongan Asam Propionat',
          desc: 'Analgesik, antipiretik, dan antiinflamasi nonsteroid penghambat COX-1 & COX-2 nonselektif.',
          isCorrect: false,
          feedback:
            'Berisiko tinggi! Ibuprofen adalah OAINS yang menghambat prostaglandin pelindung mukosa lambung (memicu kambuhnya gastritis erosif) dan meningkatkan risiko perdarahan saluran cerna bersama Warfarin.',
        },
        {
          id: 'b_sanmol',
          name: 'Sanmol® Tablet 500 mg',
          activeIngredient: 'Paracetamol (Acetaminophen) 500 mg',
          meta: 'Terdaftar BPOM · PT Sanbe Farma',
          desc: 'Analgesik-antipiretik bekerja sentral dengan efek iritasi lambung minimal dan bukan golongan OAINS maupun salisilat.',
          isCorrect: true,
          feedback:
            'Pilihan paling rasional! Paracetamol (Sanmol®) efektif meredakan demam & mialgia Mira dengan risiko iritasi lambung minimal, bebas reaksi silang aspirin/sulfonamida, serta pilihan analgesik awal yang lebih aman pada pasien dengan riwayat gastritis dan terapi Warfarin.',
        },
        {
          id: 'b_ponstan',
          name: 'Ponstan® FCT 500 mg',
          activeIngredient: 'Asam Mefenamat 500 mg (OAINS / NSAID)',
          meta: 'Terdaftar BPOM · Golongan Fenamat',
          desc: 'Antiinflamasi nonsteroid yang umum dipakai untuk nyeri akut ringan hingga sedang.',
          isCorrect: false,
          feedback:
            'Tidak aman untuk Mira! Asam mefenamat berisiko kuat mengiritasi mukosa lambung dan berinteraksi signifikan dengan Warfarin (meningkatkan efek antikoagulan & risiko perdarahan).',
        },
        {
          id: 'b_aspilets',
          name: 'Aspilets® / Sediaan Asam Asetilsalisilat',
          activeIngredient: 'Asam Asetilsalisilat (Aspirin)',
          meta: 'Terdaftar BPOM · Golongan Salisilat',
          desc: 'Salisilat dengan efek antiplatelet, analgesik, dan antipiretik.',
          isCorrect: false,
          feedback:
            'Kontraindikasi jelas! Mira memiliki riwayat alergi urtikaria terhadap aspirin, riwayat gastritis erosif, serta penggunaan Warfarin yang bersama aspirin sangat meningkatkan risiko perdarahan.',
        },
      ],
    },
    {
      id: 'stepC',
      badge: 'Tahap 3 · Verifikasi Mekanisme Keamanan',
      bg: './assets/images/loc_apothecary.jpg',
      questionTitle: 'Memahami Alasan Ilmiah di Balik Keputusan Keamanan',
      questionContext:
        'Aurelia menguji pemahaman ilmiahmu sebelum resep dan edukasi diserahkan kepada Mira.',
      questionPrompt:
        'Mengapa pemberian OAINS seperti Ibuprofen (Proris®) atau Asam Mefenamat (Ponstan®) harus dihindari pada pasien yang mengonsumsi Warfarin (Simarc-2®) dan memiliki riwayat gastritis erosif?',
      answerHeader: 'Pilih Penjelasan Farmakologis yang Benar',
      options: [
        {
          id: 'c1',
          label: 'OAINS menghambat sintesis prostaglandin pelindung mukosa lambung (COX-1) dan mengganggu agregasi trombosit sehingga meningkatkan risiko tukak serta perdarahan saluran cerna bersama Warfarin.',
          isCorrect: true,
          feedback:
            'Tepat secara farmakologis! Kombinasi kerusakan sawar mukosa lambung akibat inhibisi COX-1 dan efek antikoagulan Warfarin memperbesar bahaya perdarahan gastrointestinal.',
        },
        {
          id: 'c2',
          label: 'OAINS menonaktifkan kerja Warfarin sepenuhnya sehingga obat pengencer darah tidak berfungsi sama sekali.',
          isCorrect: false,
          feedback:
            'Sebaliknya! Interaksi OAINS dengan Warfarin justru meningkatkan risiko perdarahan, bukan meniadakan efek pengencer darah.',
        },
        {
          id: 'c3',
          label: 'OAINS tidak memiliki efek menurunkan demam maupun meredakan nyeri otot.',
          isCorrect: false,
          feedback:
            'Kurang tepat. OAINS memang memiliki efek analgesik-antipiretik, tetapi tidak dipilih karena profil keamanannya berbahaya bagi kondisi Mira.',
        },
      ],
    },
    {
      id: 'stepD',
      badge: 'Tahap 4 · Rencana Pemantauan & Konseling',
      bg: './assets/images/loc_clinic.jpg',
      questionTitle: 'Edukasi Pasien & Monitoring Pasca-Terapi',
      questionContext:
        'Terapi Sanmol® (Paracetamol 500 mg) telah ditetapkan. Sebagai calon apoteker, kau harus menyampaikan edukasi yang aman dan akurat kepada Mira.',
      questionPrompt:
        'Rencana pemantauan dan edukasi manakah yang PALING TEPAT diberikan kepada Mira saat menggunakan Paracetamol bersamaan dengan terapi rutin Warfarin?',
      answerHeader: 'Pilih Rencana Monitoring & Konseling Terbaik',
      options: [
        {
          id: 'd1',
          label: 'Gunakan dosis efektif terendah jangka pendek (tidak melebihi batas harian maksimum), pantau penurunan demam/nyeri, tetap lanjutkan Warfarin sesuai anjuran dokter, dan lapor bila gejala >3 hari atau muncul tanda perdarahan.',
          isCorrect: true,
          feedback:
            'Sempurna! Edukasi ini menjaga keamanan hati (batas dosis harian), memastikan kepatuhan terapi Warfarin, serta mewaspadai interaksi Warfarin-Paracetamol bila dipakai berulang dalam dosis tinggi.',
        },
        {
          id: 'd2',
          label: 'Hentikan konsumsi Simarc-2® (Warfarin) sendiri selama seminggu selama minum Sanmol® agar tidak berinteraksi.',
          isCorrect: false,
          feedback:
            'Berbahaya! Penghentian antikoagulan rutin secara sepihak tanpa arahan dokter berisiko memicu kekambuhan trombosis.',
        },
        {
          id: 'd3',
          label: 'Gandakan dosis Sanmol® tiap 2 jam bila demam belum turun agar penyembuhan lebih cepat.',
          isCorrect: false,
          feedback:
            'Tidak aman! Dosis Paracetamol berlebihan berisiko menyebabkan hepatotoksisitas (kerusakan hati) dan dapat meningkatkan nilai INR pada pengguna Warfarin.',
        },
      ],
    },
  ],

  completionDialogue: [
    { speaker: 'aurelia', text: 'Luar biasa, Apprentice! Kau membuktikan bahwa setiap keputusan terapi berawal dari pemahaman mendalam terhadap pasien.' },
    { speaker: 'mira', text: 'Terima kasih banyak! Penjelasan tentang dosis aman dan obat rutinku membuatku merasa jauh lebih tenang.' },
    { speaker: 'pip', text: 'Cahaya pertama dari Apothecaria menyala kembali! Petualangan kita baru saja dimulai!' },
  ],

  explanation: {
    summary:
      'Pada kasus edukasi Mira (demam 38,2°C & mialgia, riwayat gastritis erosif, alergi aspirin/kotrimoksazol, serta terapi rutin Warfarin / Simarc-2®), Sanmol® Tablet 500 mg (Paracetamol) adalah pilihan analgesik-antipiretik paling rasional. Paracetamol bekerja sentral dengan risiko iritasi mukosa lambung sangat minimal dan tidak memicu reaksi silang alergi aspirin, dengan tetap mematuhi batas dosis harian aman dan pemantauan klinis.',
    whyOthersWrong: [
      {
        option: 'Proris® (Ibuprofen 400 mg — OAINS)',
        reason: 'Menghambat COX-1 pelindung lambung sehingga berisiko memicu gastritis erosif dan meningkatkan bahaya perdarahan saluran cerna bila digunakan bersama Warfarin.',
      },
      {
        option: 'Ponstan® (Asam Mefenamat 500 mg — OAINS)',
        reason: 'Memiliki risiko iritasi gastrointestinal tinggi serta interaksi klinis bermakna dengan Warfarin yang meningkatkan risiko perdarahan.',
      },
      {
        option: 'Aspilets® (Asam Asetilsalisilat / Aspirin)',
        reason: 'Kontraindikasi mutlak karena riwayat alergi aspirin pasien, efek antiplatelet yang menggandakan risiko perdarahan bersama Warfarin, serta iritasi lambung.',
      },
    ],
    codexEntries: [
      {
        id: 'codex_patient_assessment',
        worldId: 'apothecaria',
        domain: 'Terapeutika',
        title: 'Pengkajian Profil Pasien & Keamanan Analgesik',
        summary: 'Empat data kunci: keluhan utama, riwayat penyakit (lambung/hati/ginjal), alergi obat, dan profil pengobatan rutin.',
        details:
          'Pemilihan analgesik-antipiretik pada pasien dengan riwayat gastritis dan terapi antikoagulan (Warfarin) mengutamakan Paracetamol jangka pendek dengan dosis efektif terendah dibanding OAINS (Ibuprofen, Asam Mefenamat, Aspirin) yang berisiko merusak mukosa lambung dan memicu perdarahan.',
      },
      {
        id: 'codex_safety_monitoring',
        worldId: 'apothecaria',
        domain: 'Terapeutika',
        title: 'Konseling Dosis Aman & Pemantauan Terapi',
        summary: 'Memantau efektivitas klinis, batas dosis maksimum Paracetamol, kepatuhan terapi kronis, dan tanda bahaya.',
        details:
          'Pasien pengguna Warfarin tidak boleh menghentikan antikoagulan tanpa instruksi dokter. Penggunaan Paracetamol berulang atau dosis tinggi tetap memerlukan kewaspadaan terhadap fungsi hati dan nilai INR.',
      },
    ],
  },
};

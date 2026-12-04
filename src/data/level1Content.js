// Level 1: The Patient's Puzzle — World 1: Apothecaria (PRD Section 7)
// Data-driven educational content separated from engine logic for easy SME (ahli materi) review.
// NOTE: Fictional educational scenario — NOT real medical advice.

export const LEVEL_1_CONTENT = {
  id: '1',
  worldId: 'apothecaria',
  title: "The Patient's Puzzle",
  domain: 'Therapeutics',
  difficulty: 'Pemula',
  npcList: ['aurelia', 'alden', 'mira', 'pip'],
  objectives: [
    'Mengidentifikasi informasi pasien yang relevan dari 3 ruangan klinik.',
    'Menghubungkan keluhan, riwayat penyakit, alergi, dan obat yang sedang digunakan.',
    'Memilih opsi terapi paling sesuai & aman berdasarkan Case Notebook.',
    'Menentukan parameter monitoring dan edukasi pasien pasca-terapi.',
  ],
  initialHint: 'Kunjungi Royal Apothecary untuk menemui Aurelia, lalu periksa Mira di Healing Clinic.',

  // Scene 1: Arrival at Apothecaria
  scene1Dialogue: [
    { speaker: 'pip', text: 'Welcome to Apothecaria! This is the kingdom where the art of healing comes to life.' },
    { speaker: 'apprentice', text: 'So, this is where the knowledge of therapeutics is preserved?' },
    { speaker: 'pip', text: "Exactly! But there's something we need to take care of first. Let's head to the Royal Apothecary!" },
  ],

  // Scene 2: Meeting Aurelia (Royal Apothecary)
  scene2Dialogue: [
    { speaker: 'aurelia', text: "Ah, you must be the new apprentice. I've been expecting you." },
    { speaker: 'apprentice', text: 'Is there something I can help with?' },
    { speaker: 'aurelia', text: "A patient came to our clinic seeking treatment, but we don't have all the information we need." },
    { speaker: 'pip', text: 'Sounds like a mystery! What are we waiting for?' },
    {
      speaker: 'aurelia',
      text: 'Before choosing any therapy, we must understand the patient first. Will you help me investigate?',
      choices: [
        { id: 'help', label: "I'll help you." },
        { id: 'more', label: 'Tell me more about the case.' },
      ],
    },
  ],
  scene2ExtraInfo: [
    {
      speaker: 'aurelia',
      text: 'Pasien kita bernama Mira. Catatan riwayatnya tersebar di Consultation Room, Medical Archive, dan Clinic Pharmacy. Kumpulkan semuanya di Case Notebook sebelum menentukan terapi.',
    },
    {
      speaker: 'pip',
      text: 'Siap! Mari kita terima misi ini dan berangkat ke Healing Clinic.',
    },
  ],

  // Scene 3: Meeting Dr. Alden & Mira (Healing Clinic)
  scene3Dialogue: [
    { speaker: 'alden', text: 'Welcome, apprentice. This is Mira. She came here with a health complaint and needs an appropriate therapeutic assessment.' },
    { speaker: 'mira', text: "I've been feeling unwell, but I'm not sure which treatment is suitable for me." },
    { speaker: 'alden', text: 'We need to review her information before considering any therapy.' },
    { speaker: 'pip', text: "Let's look for the missing pieces across the clinic rooms!" },
  ],

  // Scene 4: Patient Investigation Clues (3 Locations)
  clues: [
    {
      id: 'clue_complaint',
      locationId: 'consultation_room',
      locationName: 'Consultation Room',
      notebookField: 'Main Complaint & Therapy Goal',
      title: 'Catatan Konsultasi Mira',
      icon: '📋',
      summary: 'Nyeri sendi & demam ringan (38.0°C) sejak 2 hari lalu.',
      detail:
        'Keluhan utama: Mira mengalami nyeri tubuh dan demam ringan yang mengganggu istirahat. Tujuan terapi: meredakan nyeri serta menurunkan demam dengan profil keamanan yang baik.',
      systemNotice: 'New Clue Collected — "Main Complaint & Therapy Goal"',
      pipComment: 'Great find! Every detail matters when assessing a patient’s therapy.',
    },
    {
      id: 'clue_allergy',
      locationId: 'medical_archive',
      locationName: 'Medical Archive',
      notebookField: 'Medical & Allergy History',
      title: 'Arsip Riwayat Penyakit & Alergi',
      icon: '🗂️',
      summary: 'Riwayat gastritis sensitif; alergi sulfonamida & sensitif aspirin.',
      detail:
        'Riwayat penyakit: Gastritis kronis (lambung sensitif terhadap obat pengiritasi mukosa lambung seperti NSAID). Riwayat alergi: Ruam kulit terhadap golongan sulfonamida dan sensitivitas aspirin.',
      systemNotice: 'New Clue Collected — "Patient Allergy History"',
      pipComment: 'Whoa! Catatan alergi dan riwayat lambung ini sangat krusial untuk keamanan Mira!',
    },
    {
      id: 'clue_medication',
      locationId: 'clinic_pharmacy',
      locationName: 'Clinic Pharmacy',
      notebookField: 'Current Medication',
      title: 'Catatan Obat yang Sedang Digunakan',
      icon: '💊',
      summary: 'Sedang menggunakan pengencer darah (antikoagulan oral) rutin.',
      detail:
        'Produk yang sedang digunakan: Antikoagulan oral harian (skenario fiktif). Kombinasi dengan analgesik golongan NSAID tertentu dapat meningkatkan risiko iritasi saluran cerna dan perdarahan.',
      systemNotice: 'New Clue Collected — "Current Medication Record"',
      pipComment: 'Semua potongan Case Notebook Mira sudah lengkap! Sekarang kita siap menganalisis profil pasien.',
    },
  ],

  // Scene 5: Puzzle A — Patient Profile
  puzzleA: {
    id: 'puzzleA',
    title: 'Puzzle A — Patient Profile Assessment',
    instruction:
      'Semua data Mira telah terkumpul di Case Notebook. Evaluasi aspek utama yang wajib ditinjau sebelum memilih terapi.',
    question: 'Which information should be reviewed before selecting a therapy for Mira?',
    options: [
      {
        id: 'a1',
        label: 'Patient allergy history, medical history, & current medication',
        isCorrect: true,
        feedback:
          'Tepat! Meninjau alergi (sulfonamida/aspirin), riwayat gastritis, serta antikoagulan yang sedang dikonsumsi mencegah reaksi merugikan dan interaksi obat.',
      },
      {
        id: 'a2',
        label: 'Color of the medicine packaging',
        isCorrect: false,
        feedback: 'Warna kemasan tidak menentukan kecocokan atau keamanan terapi bagi pasien.',
      },
      {
        id: 'a3',
        label: 'Brand popularity in Apothecaria',
        isCorrect: false,
        feedback: 'Popularitas merek tidak menjamin terapi aman terhadap alergi dan obat lain yang dikonsumsi pasien.',
      },
    ],
    hint: 'Remember, an important detail about the patient can change how we assess a therapy. Cek kembali Case Notebook Mira!',
  },

  // Scene 6: Puzzle B — Therapy Match
  scene6IntroDialogue: [
    { speaker: 'aurelia', text: "Now that we understand the patient's profile, let's review the available therapy options." },
    { speaker: 'apprentice', text: 'We should consider both the therapeutic goal and the patient’s safety.' },
    { speaker: 'aurelia', text: 'Precisely. Choose the option that best fits the information in this case.' },
  ],

  puzzleB: {
    id: 'puzzleB',
    title: 'Puzzle B — Therapy Match',
    instruction:
      'Bandingkan 4 kartu pilihan terapi fiktif berikut dengan Case Notebook Mira. Pilih SATU terapi yang paling efektif sekaligus aman.',
    cards: [
      {
        id: 'therapy_a',
        name: 'Solace-P (Analgesik-Antipiretik Non-NSAID)',
        tag: 'Non-NSAID · Ramah Lambung',
        indication: 'Meredakan nyeri ringan–sedang dan menurunkan demam.',
        safetyNote: 'Tidak mengiritasi mukosa lambung dan tidak mengandung sulfonamida/salisilat.',
        isCorrect: true,
        feedback:
          'Benar! Solace-P sesuai dengan tujuan terapi Mira (nyeri & demam) tanpa memicu iritasi gastritis, alergi sulfonamida/aspirin, maupun risiko perdarahan saluran cerna akibat NSAID.',
      },
      {
        id: 'therapy_b',
        name: 'PyroCalm-NSAID (Antiinflamasi NSAID Poten)',
        tag: 'NSAID Sistemik',
        indication: 'Meredakan nyeri dan inflamasi.',
        safetyNote: 'Menghambat prostaglandin pelindung lambung; berinteraksi dengan antikoagulan oral.',
        isCorrect: false,
        feedback:
          'Kurang aman! Mira memiliki riwayat gastritis kronis DAN sedang mengonsumsi antikoagulan oral. NSAID poten meningkatkan risiko iritasi lambung serta perdarahan.',
      },
      {
        id: 'therapy_c',
        name: 'Salicyl-Sulfa Complex (Kombinasi Aspirin-Sulfa)',
        tag: 'Salisilat + Sulfonamida',
        indication: 'Kombinasi penurun panas dan agen antibakteri.',
        safetyNote: 'Mengandung turunan salisilat (aspirin) dan sulfonamida.',
        isCorrect: false,
        feedback:
          'Bahaya kontraindikasi! Case Notebook mencatat Mira alergi sulfonamida dan sensitif terhadap aspirin.',
      },
      {
        id: 'therapy_d',
        name: 'Blossom Honey Tonic (Suplemen Vitamin Umum)',
        tag: 'Tonik Ringan',
        indication: 'Membantu menjaga kebugaran umum tanpa efek analgesik/antipiretik.',
        safetyNote: 'Profil aman, namun tidak menargetkan nyeri maupun demam.',
        isCorrect: false,
        feedback:
          'Belum menjawab masalah klinis! Meskipun aman, tonik ini tidak mengatasi keluhan utama Mira yaitu nyeri dan demam.',
      },
    ],
    hint: 'Periksa kembali 3 hal di Case Notebook Mira: (1) tujuan nyeri & demam, (2) riwayat gastritis & alergi sulfa/aspirin, (3) obat antikoagulan rutin.',
  },

  // Puzzle C — Safety Check
  puzzleC: {
    id: 'puzzleC',
    title: 'Puzzle C — Safety Check Verification',
    instruction:
      'Sebagai verifikasi keamanan, identifikasi ALASAN UTAMA mengapa PyroCalm-NSAID dan Salicyl-Sulfa Complex harus dihindari pada kasus Mira.',
    options: [
      {
        id: 'c1',
        label: 'Risiko iritasi gastritis + interaksi perdarahan dengan antikoagulan (NSAID), serta alergi sulfonamida/aspirin.',
        isCorrect: true,
        feedback:
          'Tepat sekali! Pemeriksaan keamanan mencakup riwayat penyakit (gastritis), interaksi obat (antikoagulan), dan riwayat alergi pasien.',
      },
      {
        id: 'c2',
        label: 'Karena kedua obat tersebut berbentuk tablet besar yang sulit ditelan.',
        isCorrect: false,
        feedback: 'Bukan ukuran tablet yang menjadi isu utama pada arsip Mira. Cek catatan Medical Archive dan Clinic Pharmacy.',
      },
      {
        id: 'c3',
        label: 'Karena keduanya hanya boleh diminum di malam hari.',
        isCorrect: false,
        feedback: 'Waktu minum bukan alasan kontraindikasi utamanya. Tinjau ulang alergi dan obat rutin Mira.',
      },
    ],
    hint: 'Hubungkan dua catatan dari Medical Archive (alergi & lambung) dan Clinic Pharmacy (obat antikoagulan).',
  },

  // Scene 7: Puzzle D — Monitoring Plan
  scene7IntroDialogue: [
    { speaker: 'aurelia', text: 'Choosing a therapy is only one part of the process. What should we monitor afterward?' },
    { speaker: 'pip', text: "Let's make sure we don't miss anything important!" },
  ],

  puzzleD: {
    id: 'puzzleD',
    title: 'Puzzle D — Monitoring & Patient Education Plan',
    instruction: 'Pilih rencana pemantauan dan edukasi pasien yang paling tepat setelah Solace-P dipilih untuk Mira.',
    options: [
      {
        id: 'd1',
        label:
          'Pantau penurunan demam & perbaikan nyeri, edukasi batas dosis harian aman, serta anjurkan kontrol bila keluhan >3 hari atau muncul gejala tak biasa.',
        isCorrect: true,
        feedback:
          'Sempurna! Monitoring efektivitas (nyeri/demam), kepatuhan dosis aman (mencegah toksisitas), dan tanda bahaya adalah pilar pelayanan kefarmasian.',
      },
      {
        id: 'd2',
        label: 'Sarankan Mira menggandakan dosis bila demam belum turun dalam 1 jam agar cepat sembuh.',
        isCorrect: false,
        feedback:
          'Tidak aman! Menggandakan dosis analgesik non-NSAID berisiko menimbulkan toksisitas hati dan melanggar prinsip dosis aman.',
      },
      {
        id: 'd3',
        label: 'Hentikan obat antikoagulan rutin Mira sendiri tanpa berkonsultasi dengan Dr. Alden.',
        isCorrect: false,
        feedback:
          'Berbahaya! Penghentian terapi kronis rutin tidak boleh dilakukan sepihak tanpa evaluasi dokter penanggung jawab.',
      },
    ],
    hint: 'Rencana monitoring harus menjaga efektivitas terapi, keamanan dosis, dan kolaborasi klinis bila gejala menetap.',
  },

  // Scene 8: Completion Dialogue
  scene8Dialogue: [
    { speaker: 'aurelia', text: "Well done, apprentice! You've learned that every therapeutic decision begins with understanding the patient." },
    { speaker: 'pip', text: "One mystery solved! And I think we're just getting started." },
  ],

  // Level Result Pembahasan (PRD Section 9.3 & 10.1)
  explanation: {
    summary:
      'Keputusan terapi yang tepat dimulai dari pengumpulan profil pasien menyeluruh (keluhan utama, riwayat penyakit, riwayat alergi, dan obat yang sedang digunakan). Pada skenario fiktif Mira, Solace-P (Non-NSAID) dipilih karena meredakan nyeri & demam tanpa mengiritasi lambung atau berinteraksi perdarahan dengan antikoagulan oral.',
    whyOthersWrong: [
      {
        option: 'PyroCalm-NSAID',
        reason: 'Berisiko memperparah gastritis kronis dan meningkatkan risiko perdarahan saat dikombinasikan dengan antikoagulan oral.',
      },
      {
        option: 'Salicyl-Sulfa Complex',
        reason: 'Kontraindikasi langsung karena riwayat alergi sulfonamida dan sensitivitas aspirin pada arsip Mira.',
      },
      {
        option: 'Blossom Honey Tonic',
        reason: 'Tidak memiliki efek analgesik maupun antipiretik sehingga tidak menyelesaikan keluhan utama pasien.',
      },
    ],
    codexEntries: [
      {
        id: 'codex_patient_assessment',
        worldId: 'apothecaria',
        domain: 'Therapeutics',
        title: 'Pengkajian Profil Pasien (Patient Assessment)',
        summary: 'Empat informasi wajib sebelum memilih terapi: keluhan utama, riwayat penyakit, alergi obat, dan pengobatan saat ini.',
        details:
          'Dalam farmasi klinis, pemilihan obat tidak boleh didasarkan pada nama obat semata. Apoteker mengidentifikasi kontraindikasi (alergi, kondisi organ/lambung) dan potensi interaksi obat sebelum menetapkan terapi serta rencana pemantauan.',
      },
      {
        id: 'codex_safety_monitoring',
        worldId: 'apothecaria',
        domain: 'Therapeutics',
        title: 'Keamanan Terapi & Rencana Monitoring',
        summary: 'Memantau efektivitas klinis, batas dosis aman, dan tanda bahaya setelah terapi diberikan.',
        details:
          'Pemantauan pasca-terapi memastikan keluhan pasien membaik sesuai target, mencegah overdosis atau efek samping, dan menentukan kapan pasien perlu dirujuk kembali ke dokter.',
      },
    ],
  },
};

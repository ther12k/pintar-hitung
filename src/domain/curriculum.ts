import type { BadgeDefinition, LessonDefinition, SubjectInfo } from './types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'matematika',
    name: 'Matematika',
    gradeLabel: 'SD Kelas 3',
    description: 'Bab 1: Membaca, menulis, dan mengurai bilangan cacah sampai dengan 1.000.',
    available: true,
    chapterTitle: 'Bilangan Cacah Sampai dengan 1.000',
    lessonCount: 4,
  },
  {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    gradeLabel: 'SD Kelas 3',
    description: 'Membaca cerita, kosakata baku, dan menyusun kalimat efektif.',
    available: false,
    chapterTitle: 'Segera Hadir',
    lessonCount: 0,
  },
  {
    id: 'ipas',
    name: 'IPAS',
    gradeLabel: 'SD Kelas 3',
    description: 'Mengenal makhluk hidup, energi, dan lingkungan sekitar kita.',
    available: false,
    chapterTitle: 'Segera Hadir',
    lessonCount: 0,
  },
  {
    id: 'seni-budaya',
    name: 'Seni Budaya',
    gradeLabel: 'SD Kelas 3',
    description: 'Pola warna, irama musik daerah, dan karya kreatif.',
    available: false,
    chapterTitle: 'Segera Hadir',
    lessonCount: 0,
  },
];

export const TEXTBOOK_PAGES = {
  page4: {
    pageNumber: 4,
    title: 'Hal. 4 — Jembatan Ilmu & Perpustakaan Dayu',
    sectionLabel: 'Pengantar Nilai Tempat & Cerita Rak Buku',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.34_PM_38ca0c5d.jpeg',
    explanation:
      'Halaman 4 mengajak siswa mengenal bilangan cacah di kehidupan sehari-hari lewat rambu jarak lalu lintas (75 m dan 150 m) serta cerita Dayu yang menghitung buku di 4 susunan rak perpustakaan.',
    keyPoints: [
      'Rambu lalu lintas 75 m (dua angka: 7 puluhan, 5 satuan) dan 150 m (tiga angka: 1 ratusan, 5 puluhan, 0 satuan).',
      'Angka 0 pada bilangan 150 menempati nilai tempat satuan.',
      'Cerita lemari buku perpustakaan Dayu: Rak 1 = 125 buku, Rak 2 = 249 buku, Rak 3 = 358 buku, dan Rak 4 = 470 buku.',
    ],
    demoNumbers: [75, 150, 125, 249, 358, 470],
    relatedLessonId: 'kubus-nilai-tempat' as const,
  },
  page5: {
    pageNumber: 5,
    title: 'Hal. 5 — Uraian Bilangan & Kubus Satuan (Aktivitas 1.1)',
    sectionLabel: 'Mengurai Bilangan Tiga Angka dengan Kubus',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.33_PM__1__b749398e.jpeg',
    explanation:
      'Halaman 5 menjelaskan cara mengurai bilangan tiga angka menjadi ratusan, puluhan, dan satuan, lalu membacanya bersama-sama serta menghitung susunan kubus satuan pada Aktivitas Kelompok 1.1.',
    keyPoints: [
      '125 satuan = 100 satuan + 20 satuan + 5 satuan = 1 ratusan + 2 puluhan + 5 satuan, dibaca "seratus dua puluh lima".',
      'Cara membaca bilangan dari rak buku: 249 (dua ratus empat puluh sembilan), 358 (tiga ratus lima puluh delapan), 470 (empat ratus tujuh puluh).',
      'Aktivitas Kelompok 1.1: 5 papan ratusan (500) + 2 batang puluhan (20) + 2 kubus satuan (2) = 522 (lima ratus dua puluh dua).',
    ],
    demoNumbers: [125, 249, 358, 470, 522, 500],
    relatedLessonId: 'kubus-nilai-tempat' as const,
  },
  page6: {
    pageNumber: 6,
    title: 'Hal. 6 — Mengenal Bilangan 1.000 dengan Kubus',
    sectionLabel: '10 Ratusan Menjadi 1 Ribuan (Seribu)',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.33_PM_42c3739b.jpeg',
    explanation:
      'Halaman 6 melanjutkan Aktivitas Kelompok 1.1 dengan 10 papan kubus ratusan untuk menunjukkan bagaimana bilangan 1.000 terbentuk dan mengapa kubus membantu memahami bilangan besar.',
    keyPoints: [
      '10 papan kubus masing-masing berisi 100 satuan menghasilkan jumlah 1.000 satuan.',
      'Kesetaraan nilai tempat: 1.000 satuan = 100 puluhan = 10 ratusan = 1 ribuan.',
      '10 puluhan sama dengan 1 ratusan karena 10 kelompok berisi 10 kubus jumlahnya 100; bilangan 1.000 dibaca "seribu".',
    ],
    demoNumbers: [100, 500, 1000],
    relatedLessonId: 'kubus-nilai-tempat' as const,
  },
  page7: {
    pageNumber: 7,
    title: 'Hal. 7 — Tabel 1.1 Lambang dan Nama Bilangannya',
    sectionLabel: 'Aturan Khusus Membaca 125 hingga 1.000',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.32_PM__2__67a1231d.jpeg',
    explanation:
      'Halaman 7 menegaskan bahwa 1.000 terdiri atas empat angka (dibaca satu ribu atau seribu) dan menyajikan Tabel 1.1 berisi 19 contoh lambang beserta nama bilangannya.',
    keyPoints: [
      'Angka 1 di ratusan dibaca "seratus" (misal 125, 151), bukan "satu ratus".',
      'Perhatikan bilangan belasan: 411 dibaca "empat ratus sebelas" dan 513 dibaca "lima ratus tiga belas".',
      'Angka 0 tidak disebut "nol": 780 dibaca "tujuh ratus delapan puluh", 801 dibaca "delapan ratus satu", dan 900 dibaca "sembilan ratus".',
    ],
    demoNumbers: [125, 411, 513, 780, 801, 900, 995, 1000],
    relatedLessonId: 'membaca-bilangan' as const,
  },
  page8: {
    pageNumber: 8,
    title: 'Hal. 8 — Latihan 1.1 & Pengantar Menulis Bilangan',
    sectionLabel: 'Latihan Membaca Kubus & Cerita Peternakan Bebek',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.32_PM__1__d0ca21ba.jpeg',
    explanation:
      'Halaman 8 berisi Latihan 1.1 untuk menguji kemampuan menghitung kubus dan menulis nama bilangan, lalu membuka subbab 2 (Menulis Lambang Bilangan) lewat cerita liburan Amir di rumah kakeknya.',
    keyPoints: [
      'Latihan 1.1 Soal 1: 1 ratusan + 7 puluhan + 8 satuan = 178 (seratus tujuh puluh delapan).',
      'Latihan 1.1 Soal 2: 3 ratusan + 2 puluhan + 3 satuan = 323 (tiga ratus dua puluh tiga).',
      'Latihan 1.1 Soal 3 melatih membaca 114, 372, 667, 738, dan 989; dilanjutkan pengantar peternakan bebek 4 kandang milik kakek Amir.',
    ],
    demoNumbers: [178, 323, 114, 372, 667, 738, 989],
    relatedLessonId: 'membaca-bilangan' as const,
  },
  page9: {
    pageNumber: 9,
    title: 'Hal. 9 — Peternakan Bebek Kakek Amir (Aktivitas 1.2)',
    sectionLabel: 'Menulis Angka Lewat Tabel Nilai Tempat',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.32_PM_276a22e9.jpeg',
    explanation:
      'Halaman 9 melanjutkan cerita 4 kandang bebek Kakek Amir dan melatih siswa mengisi tabel Angka Ratusan, Angka Puluhan, serta Angka Satuan pada Aktivitas Kelompok 1.2.',
    keyPoints: [
      'Kandang 1: seratus tujuh puluh -> Ratusan 1, Puluhan 7, Satuan 0 -> ditulis 170.',
      'Kandang 2: dua ratus lima puluh -> 250; Kandang 3: tiga ratus dua puluh lima -> 325; Kandang 4: empat ratus tiga puluh satu -> 431.',
      'Mengubah salah satu angka pada nilai tempat akan mengubah besar bilangan dan nama bilangannya.',
    ],
    demoNumbers: [170, 250, 325, 431],
    relatedLessonId: 'menulis-bilangan' as const,
  },
  page10: {
    pageNumber: 10,
    title: 'Hal. 10 — Langkah Menulis & Tabel 1.2',
    sectionLabel: '3 Langkah Menulis Lambang Bilangan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.31_PM_a4a24839.jpeg',
    explanation:
      'Halaman 10 merangkum 3 langkah pasti untuk menulis lambang bilangan dari nama bilangannya, diikuti Tabel 1.2 berisi 17 contoh termasuk bilangan dengan angka 0 di tengah.',
    keyPoints: [
      'Langkah menulis: (a) tentukan angka ratusan, (b) tentukan angka puluhan, (c) tentukan angka satuan (jika tidak ada, tulis 0).',
      'Hati-hati angka 0 di tempat puluhan: "seratus sembilan" ditulis 109 (bukan 19), dan "tujuh ratus tujuh" ditulis 707.',
      'Tabel 1.2 juga melatih bilangan belasan seperti "tiga ratus empat belas" (314) sampai "seribu" (1.000).',
    ],
    demoNumbers: [170, 109, 194, 314, 707, 825, 939, 1000],
    relatedLessonId: 'menulis-bilangan' as const,
  },
  page11: {
    pageNumber: 11,
    title: 'Hal. 11 — Smart MATIKA: 3 Cara Menulis & Aktivitas Mandiri 1.1',
    sectionLabel: 'Bentuk Pendek, Bentuk Panjang & Berpikir Kritis',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.57.30_PM_ea322145.jpeg',
    explanation:
      'Halaman 11 memperkenalkan Smart MATIKA (3 cara menuliskan lambang bilangan) serta Aktivitas Mandiri 1.1 untuk melatih penguraian bentuk panjang dan pertanyaan berpikir kritis tentang posisi angka.',
    keyPoints: [
      '3 cara menulis 265: Bentuk pendek (265), Bentuk panjang (200 + 60 + 5), dan Bentuk tulisan (dua ratus enam puluh lima).',
      'Jika ada angka 0, tetap ditulis 0 pada bentuk panjang: 309 = 300 + 0 + 9, 803 = 800 + 0 + 3, dan 690 = 600 + 90 + 0.',
      'Berpikir kritis: mengubah 738 menjadi 873 mengubah nilai tempatnya, sedangkan 300 + 300 + 70 + 5 bernilai sama dengan 600 + 70 + 5 = 675.',
    ],
    demoNumbers: [265, 738, 873, 309, 803, 675, 690, 1000],
    relatedLessonId: 'bentuk-panjang' as const,
  },
};

export const ORDERED_TEXTBOOK_PAGES = [
  TEXTBOOK_PAGES.page4,
  TEXTBOOK_PAGES.page5,
  TEXTBOOK_PAGES.page6,
  TEXTBOOK_PAGES.page7,
  TEXTBOOK_PAGES.page8,
  TEXTBOOK_PAGES.page9,
  TEXTBOOK_PAGES.page10,
  TEXTBOOK_PAGES.page11,
];

export const LESSONS: LessonDefinition[] = [
  {
    id: 'kubus-nilai-tempat',
    order: 1,
    code: 'Pelajaran 01',
    title: 'Kubus Satuan & Nilai Tempat',
    shortTitle: 'Kubus & Nilai Tempat',
    summary:
      'Mengenal ratusan, puluhan, dan satuan menggunakan kubus satuan dari rambu jalan, perpustakaan Dayu, hingga 1.000.',
    estimatedMinutes: 6,
    textbookPages: [TEXTBOOK_PAGES.page4, TEXTBOOK_PAGES.page5, TEXTBOOK_PAGES.page6],
    slides: [
      {
        id: 'jembatan-ilmu',
        title: 'Jembatan Ilmu: Rambu Lalu Lintas',
        storyTitle: 'Pernah melihat rambu jarak di jalan?',
        storyBody:
          'Di jalan raya terdapat rambu jarak 75 m dan 150 m. Pada bilangan 150, angka 1 menempati ratusan, angka 5 menempati puluhan, dan angka 0 menempati satuan.',
        highlightNumbers: [75, 150],
        keyTakeaway: 'Setiap posisi angka punya nilai tempat: Ratusan (kiri), Puluhan (tengah), dan Satuan (kanan).',
        interactiveDemoNumber: 150,
      },
      {
        id: 'perpustakaan-dayu',
        title: 'Lemari Buku Perpustakaan Dayu',
        storyTitle: 'Cerita dari Hal. 4 – 5',
        storyBody:
          'Dayu dan teman-teman menghitung buku di 4 rak lemari perpustakaan: Rak pertama 125 buku, rak kedua 249 buku, rak ketiga 358 buku, dan rak keempat 470 buku. Bilangan 125 tersusun dari 1 ratusan (100) + 2 puluhan (20) + 5 satuan (5).',
        highlightNumbers: [125, 249, 358, 470],
        keyTakeaway: '10 kubus satuan = 1 batang puluhan (10). 10 batang puluhan = 1 papan ratusan (100).',
        interactiveDemoNumber: 125,
      },
      {
        id: 'kubus-seribu',
        title: 'Aktivitas Kubus 522 hingga 1.000',
        storyTitle: 'Eksplorasi Kubus Hal. 5 – 6',
        storyBody:
          'Jika kamu menyusun 5 papan ratusan (500), 2 batang puluhan (20), dan 2 kubus satuan (2), jumlahnya 522. Dan jika kamu mengumpulkan 10 papan ratusan, kamu mendapatkan 1.000 satuan = 100 puluhan = 10 ratusan = 1 ribuan (seribu)!',
        highlightNumbers: [522, 1000],
        keyTakeaway: '10 ratusan bernilai sama dengan 1 ribuan, ditulis 1.000 dan dibaca seribu.',
        interactiveDemoNumber: 522,
      },
    ],
    parentHomeTip:
      'Ajak anak mengelompokkan benda kecil (kancing, kelereng, atau sedotan) per 10 buah agar konsep 10 satuan = 1 puluhan terasa nyata.',
  },
  {
    id: 'membaca-bilangan',
    order: 2,
    code: 'Pelajaran 02',
    title: 'Membaca Bilangan Cacah',
    shortTitle: 'Membaca Bilangan',
    summary:
      'Membaca lambang bilangan tiga angka dan 1.000 dengan tepat, termasuk aturan khusus seratus, belasan, dan angka nol.',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page5, TEXTBOOK_PAGES.page7, TEXTBOOK_PAGES.page8],
    slides: [
      {
        id: 'cara-membaca',
        title: 'Langkah Membaca Bilangan 3 Angka',
        storyTitle: 'Dari Kiri ke Kanan',
        storyBody:
          'Untuk membaca 249, baca ratusannya dulu ("dua ratus"), lalu puluhannya ("empat puluh"), lalu satuannya ("sembilan"). Jadi 249 dibaca dua ratus empat puluh sembilan.',
        highlightNumbers: [249, 358, 470],
        keyTakeaway: 'Selalu mulai dari nilai tempat terbesar: Ratusan -> Puluhan -> Satuan.',
        interactiveDemoNumber: 249,
      },
      {
        id: 'aturan-khusus',
        title: 'Perhatikan Aturan Khusus di Tabel 1.1',
        storyTitle: 'Seratus, Sebelas, Belasan, dan Nol',
        storyBody:
          'Angka 1 di ratusan dibaca "seratus" (bukan satu ratus). Angka 11 dibaca "sebelas", 12–19 memakai "belas" (misal 513 = lima ratus tiga belas). Jika puluhan adalah 0 seperti 801, cukup baca "delapan ratus satu".',
        highlightNumbers: [125, 411, 513, 801, 900, 1000],
        keyTakeaway: 'Angka 0 tidak dibaca sebagai "nol" di tengah atau belakang (801 = delapan ratus satu, 780 = tujuh ratus delapan puluh).',
        interactiveDemoNumber: 801,
      },
    ],
    parentHomeTip:
      'Saat bepergian, minta anak membacakan nomor rumah, harga barang bulat, atau rambu jarak 3 angka secara lantang untuk melatih refleks membaca.',
  },
  {
    id: 'menulis-bilangan',
    order: 3,
    code: 'Pelajaran 03',
    title: 'Menulis Lambang Bilangan',
    shortTitle: 'Menulis Bilangan',
    summary:
      'Mengubah nama bilangan menjadi lambang angka menggunakan tabel Ratusan, Puluhan, dan Satuan dari cerita peternakan bebek Kakek Amir.',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page8, TEXTBOOK_PAGES.page9, TEXTBOOK_PAGES.page10],
    slides: [
      {
        id: 'peternakan-amir',
        title: 'Peternakan Bebek Kakek Amir',
        storyTitle: 'Cerita dari Hal. 8 – 9',
        storyBody:
          'Amir berlibur di rumah kakeknya yang punya 4 kandang bebek: Kandang 1 ada seratus tujuh puluh ekor (170), Kandang 2 dua ratus lima puluh ekor (250), Kandang 3 tiga ratus dua puluh lima ekor (325), dan Kandang 4 empat ratus tiga puluh satu ekor (431).',
        highlightNumbers: [170, 250, 325, 431],
        keyTakeaway: 'Pisahkan kata-kata ke dalam 3 kotak: Angka Ratusan, Angka Puluhan, dan Angka Satuan.',
        interactiveDemoNumber: 170,
      },
      {
        id: 'hati-hati-nol',
        title: 'Jangan Lupa Menulis Angka 0!',
        storyTitle: 'Langkah Cermat Hal. 10',
        storyBody:
          'Ketika menulis "seratus sembilan", ratusannya 1, puluhannya tidak disebut berarti 0, dan satuannya 9 -> ditulis 109 (bukan 19!). Begitu juga "tujuh ratus tujuh" ditulis 707.',
        highlightNumbers: [109, 314, 707, 1000],
        keyTakeaway: 'Jika puluhan atau satuan tidak disebut dalam kalimat, isi kotaknya dengan angka 0.',
        interactiveDemoNumber: 707,
      },
    ],
    parentHomeTip:
      'Latih dikte 5 bilangan per hari, terutama bilangan yang punya angka 0 di tengah seperti 109, 305, dan 707 karena sering tertukar menjadi dua angka.',
  },
  {
    id: 'bentuk-panjang',
    order: 4,
    code: 'Pelajaran 04',
    title: 'Bentuk Pendek, Panjang & Tulisan',
    shortTitle: 'Bentuk Panjang',
    summary:
      'Smart MATIKA: Menuliskan bilangan dalam 3 cara (pendek, panjang, tulisan) dan berpikir kritis tentang perubahan posisi angka.',
    estimatedMinutes: 8,
    textbookPages: [TEXTBOOK_PAGES.page11],
    slides: [
      {
        id: 'tiga-cara',
        title: 'Smart MATIKA: 3 Cara Menulis Bilangan',
        storyTitle: 'Contoh Bilangan 265 (Hal. 11)',
        storyBody:
          'Satu bilangan bisa ditulis dengan 3 cara: (1) Bentuk pendek: 265, (2) Bentuk panjang: 200 + 60 + 5, dan (3) Bentuk tulisan: dua ratus enam puluh lima. Jika ada 0 seperti 309, bentuk panjangnya 300 + 0 + 9.',
        highlightNumbers: [265, 309, 690, 738],
        keyTakeaway: 'Bentuk panjang menunjukkan nilai sebenarnya dari setiap angka: ratusan (+00), puluhan (+0), dan satuan.',
        interactiveDemoNumber: 265,
      },
      {
        id: 'berpikir-kritis',
        title: 'Tantangan Berpikir Kritis',
        storyTitle: 'Posisi Mengubah Nilai!',
        storyBody:
          'Coba bandingkan 738 dengan 873. Angkanya sama (7, 3, 8), tetapi posisinya pindah sehingga bentuk panjangnya berubah dari 700 + 30 + 8 menjadi 800 + 70 + 3! Sebaliknya, 300 + 300 + 70 + 5 tetap bernilai sama dengan 600 + 70 + 5 yaitu 675.',
        highlightNumbers: [738, 873, 675],
        keyTakeaway: 'Urutan angka menentukan besar bilangan, tetapi cara memecah jumlah yang setara (300 + 300 = 600) menghasilkan bilangan yang sama.',
        interactiveDemoNumber: 738,
      },
    ],
    parentHomeTip:
      'Tanyakan pertanyaan balik seperti "Jika angka 3 dan 7 pada 738 ditukar, mana yang lebih besar?" untuk melatih pemahaman konsep, bukan hafalan.',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'penghitung-kubus',
    title: 'Penghitung Kubus',
    description: 'Menyelesaikan latihan Kubus Satuan & Nilai Tempat.',
    iconName: 'cube',
    accent: 'sky',
  },
  {
    id: 'pembaca-hebat',
    title: 'Pembaca Hebat',
    description: 'Menyelesaikan latihan Membaca Bilangan sampai 1.000.',
    iconName: 'book',
    accent: 'emerald',
  },
  {
    id: 'penulis-cermat',
    title: 'Penulis Cermat',
    description: 'Menyelesaikan latihan Menulis Lambang Bilangan.',
    iconName: 'pencil',
    accent: 'amber',
  },
  {
    id: 'ahli-bentuk-panjang',
    title: 'Ahli Bentuk Panjang',
    description: 'Menyelesaikan latihan Smart MATIKA 3 Bentuk Bilangan.',
    iconName: 'layers',
    accent: 'indigo',
  },
  {
    id: 'runtunan-api',
    title: 'Runtunan 5 Benar',
    description: 'Menjawab 5 soal berturut-turut dengan tepat.',
    iconName: 'flame',
    accent: 'rose',
  },
  {
    id: 'juara-kuis',
    title: 'Bintang Kuis 80%+',
    description: 'Meraih nilai minimal 80% pada kuis pelajaran atau kuis bab.',
    iconName: 'trophy',
    accent: 'amber',
  },
  {
    id: 'master-seribu',
    title: 'Master Bilangan 1.000',
    description: 'Mencapai tingkat kesulitan Tantangan di minimal satu materi.',
    iconName: 'star',
    accent: 'indigo',
  },
];

export function getLessonById(id: string): LessonDefinition {
  return LESSONS.find((l) => l.id === id) ?? LESSONS[0];
}

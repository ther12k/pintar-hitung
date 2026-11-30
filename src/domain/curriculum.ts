import type { BadgeDefinition, LessonDefinition, SubjectInfo } from './types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'matematika',
    name: 'Matematika',
    gradeLabel: 'SD Kelas 3',
    description:
      'Bab 1: Membaca, menulis, mengurai nilai tempat, membandingkan, dan mengurutkan bilangan cacah sampai dengan 1.000.',
    available: true,
    chapterTitle: 'Bilangan Cacah Sampai dengan 1.000',
    lessonCount: 7,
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
  page12: {
    pageNumber: 12,
    title: 'Hal. 12 — Latihan 1.2: Stoples Permen & Kardus Air',
    sectionLabel: 'Latihan Menulis Lambang Bilangan Ratusan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.26_PM_a9084593.jpeg',
    explanation:
      'Halaman 12 menyajikan Latihan 1.2 bagian pertama. Siswa berlatih menghitung kelompok ratusan dari gambar stoples permen berisi 100 buah dan awal soal kardus botol air mineral.',
    keyPoints: [
      'Soal 1: 2 stoples = 200 permen, 4 stoples = 400, 5 stoples = 500, 6 stoples = 600, dan 7 stoples = 700 permen.',
      'Setiap 1 kelompok bernilai 100, sehingga menghitung banyaknya stoples sama dengan menentukan angka ratusannya.',
      'Soal 2 membuka latihan menghitung banyak botol air mineral dalam susunan kardus ratusan (3 kardus = 300 botol).',
    ],
    demoNumbers: [200, 400, 500, 600, 700, 300],
    relatedLessonId: 'menulis-bilangan' as const,
  },
  page13: {
    pageNumber: 13,
    title: 'Hal. 13 — Lanjutan Latihan 1.2 & Tabel Nama Bilangan',
    sectionLabel: 'Kardus Air Mineral & Menulis 112 hingga 999',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.25_PM_02eb8027.jpeg',
    explanation:
      'Halaman 13 melanjutkan Latihan 1.2 soal kardus air mineral (5, 6, dan 9 kardus) serta tabel soal 3 untuk menuliskan lambang bilangan dari nama bilangannya.',
    keyPoints: [
      'Menghitung kardus ratusan: 5 kardus = 500, 6 kardus = 600, dan 9 kardus = 900 botol air mineral.',
      'Tabel Soal 3: "Seratus dua belas" = 112, "Tiga ratus delapan puluh dua" = 382, "Tujuh ratus empat puluh lima" = 745.',
      'Melatih bilangan besar mendekati 1.000: "Delapan ratus sembilan puluh satu" = 891 dan "Sembilan ratus sembilan puluh sembilan" = 999.',
    ],
    demoNumbers: [500, 600, 900, 112, 382, 745, 891, 999],
    relatedLessonId: 'menulis-bilangan' as const,
  },
  page14: {
    pageNumber: 14,
    title: 'Hal. 14 — Asesmen 1.1: Keranjang Jeruk Fatma',
    sectionLabel: 'Evaluasi Konsep Ratusan, Puluhan & Satuan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.25_PM__1__66c02af9.jpeg',
    explanation:
      'Halaman 14 berisi Asesmen 1.1 dengan cerita Fatma yang mengelompokkan 1 keranjang jeruk menjadi 3 kelompok (dua kelompok isi 100 dan satu kelompok isi 40) serta pernyataan Benar/Salah.',
    keyPoints: [
      'Kelompok 1 berisi 10 × 10 = 100 satuan jeruk, dan Kelompok 3 berisi 4 baris puluhan (40 satuan jeruk).',
      '100 satuan bernilai sama dengan 1 ratusan; total seluruh jeruk Fatma adalah 100 + 100 + 40 = 240 jeruk.',
      'Hati-hati pada pernyataan jebakan: 2 ratusan sama dengan 20 puluhan (bukan 200 puluhan!).',
    ],
    demoNumbers: [100, 40, 240],
    relatedLessonId: 'kubus-nilai-tempat' as const,
  },
  page15: {
    pageNumber: 15,
    title: 'Hal. 15 — Lanjutan Asesmen 1.1: Permen, Pulpen & Pensil',
    sectionLabel: 'Menjodohkan Benda & Uraian Bilangan 647',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.25_PM__2__53ff4a78.jpeg',
    explanation:
      'Halaman 15 melanjutkan Asesmen 1.1 nomor 4 dan 5. Siswa menjodohkan banyaknya permen, pulpen, dan pensil sesuai satuannya lalu menguraikan bilangan 647 ke dalam berbagai bentuk.',
    keyPoints: [
      'Terdapat 6 stoples permen (600 satuan), 4 ikat pulpen isi 10 (40 satuan), dan 7 batang pensil (7 satuan).',
      '647 satuan = 600 satuan + 40 satuan + 7 satuan = 60 puluhan + 4 puluhan + 7 satuan.',
      'Dalam bentuk nilai tempat ringkas: 647 = 6 ratusan + 4 puluhan + 7 satuan, dibaca "enam ratus empat puluh tujuh".',
    ],
    demoNumbers: [600, 40, 7, 647],
    relatedLessonId: 'kubus-nilai-tempat' as const,
  },
  page16: {
    pageNumber: 16,
    title: 'Hal. 16 — Subbab B: Menentukan Nilai Tempat (Tabel 1.3)',
    sectionLabel: 'Langkah Fatma ke Sekolah (265 Langkah)',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.24_PM__1__0600addd.jpeg',
    explanation:
      'Halaman 16 membuka Subbab B tentang Menentukan Nilai Tempat Bilangan Cacah. Mengingat kembali bilangan 76, lalu mempelajari bilangan 265 dari jarak langkah rumah Fatma ke sekolah.',
    keyPoints: [
      'Pada bilangan dua angka 76, angka 7 menempati puluhan dan angka 6 menempati satuan.',
      'Jarak rumah Fatma ke sekolah adalah 265 langkah: angka 2 menempati ratusan (bernilai 200).',
      'Angka 6 pada 265 menempati puluhan (bernilai 60), sedangkan angka 5 menempati satuan (bernilai 5).',
    ],
    demoNumbers: [76, 265],
    relatedLessonId: 'nilai-tempat-angka' as const,
  },
  page17: {
    pageNumber: 17,
    title: 'Hal. 17 — Aktivitas Mandiri 1.2: Nilai Tempat 1.000',
    sectionLabel: 'Uang Pecahan Rp1.000 & Tabel 1.4 Empat Angka',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.23_PM_1a8dee94.jpeg',
    explanation:
      'Halaman 17 mengajak siswa mengamati uang pecahan seribu (1.000) sebagai bilangan empat angka, merefleksikan apa yang terjadi jika satu angka 0 dihapus, serta mempelajari Tabel 1.4.',
    keyPoints: [
      'Bilangan 1.000 terdiri atas 4 angka dengan nilai tempat: Ribuan (1 = 1.000), Ratusan (0), Puluhan (0), Satuan (0).',
      'Posisi setiap angka sangat penting karena menentukan besar kecilnya suatu bilangan.',
      'Refleksi: jika satu angka 0 dihilangkan dari 1.000, terbentuk bilangan 100 sehingga angka 1 berubah menjadi nilai tempat ratusan.',
    ],
    demoNumbers: [1000, 100],
    relatedLessonId: 'nilai-tempat-angka' as const,
  },
  page18: {
    pageNumber: 18,
    title: 'Hal. 18 — Latihan 1.3: Kubus & Tabel Nilai Tempat',
    sectionLabel: 'Menentukan Ratusan, Puluhan & Satuan dari Kubus',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.24_PM_4adb1b6e.jpeg',
    explanation:
      'Halaman 18 berisi Latihan 1.3 nomor 1–3. Siswa menghitung jumlah papan ratusan, batang puluhan, dan kubus satuan lalu menuliskan angkanya ke dalam tabel Ratusan, Puluhan, dan Satuan.',
    keyPoints: [
      'Soal 1: 4 papan ratusan + 3 batang puluhan + 7 kubus satuan = 437 kotak kubus (Ratusan 4, Puluhan 3, Satuan 7).',
      'Soal 2: 6 papan ratusan + 1 batang puluhan + 3 kubus satuan = 613 kotak kubus (Ratusan 6, Puluhan 1, Satuan 3).',
      'Soal 3: 9 papan ratusan + 3 batang puluhan + 5 kubus satuan = 935 kotak kubus (Ratusan 9, Puluhan 3, Satuan 5).',
    ],
    demoNumbers: [437, 613, 935],
    relatedLessonId: 'nilai-tempat-angka' as const,
  },
  page19: {
    pageNumber: 19,
    title: 'Hal. 19 — Tabel Nilai Tempat & Asesmen 1.2 Mendaki Bukit',
    sectionLabel: 'Lanjutan Latihan 1.3 & Cerita Mendaki Bukit',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.22_PM_5f00d3f0.jpeg',
    explanation:
      'Halaman 19 melengkapi Latihan 1.3 dengan tabel angka 378, 909, 876, 701, dan 483, lalu memulai Asesmen 1.2 tentang 5 kelompok Amir yang mendaki bukit.',
    keyPoints: [
      'Melengkapi tabel nilai tempat dua arah: dari bilangan (909 -> 9, 0, 9) maupun dari digit (7, 0, 1 -> 701; 4, 8, 3 -> 483).',
      'Waktu tempuh 5 kelompok mendaki bukit: 120 menit, 105 menit, 136 menit, 140 menit, dan 162 menit.',
      'Asesmen 1.2 Soal 1: Pada bilangan 105, angka 0 menempati nilai tempat puluhan.',
    ],
    demoNumbers: [378, 909, 876, 701, 483, 105, 120],
    relatedLessonId: 'nilai-tempat-angka' as const,
  },
  page20: {
    pageNumber: 20,
    title: 'Hal. 20 — Lanjutan Asesmen 1.2: 140, 136 & 162',
    sectionLabel: 'Analisis Posisi Angka & Nilai Tempat',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.21_PM__1__e1d049a4.jpeg',
    explanation:
      'Halaman 20 menuntaskan Asesmen 1.2 nomor 2–5 dengan menguraikan bilangan 140, menilai pernyataan Benar/Salah antara 120 dan 140, menjodohkan digit 136, serta mengisi pohon nilai tempat 162.',
    keyPoints: [
      'Uraian 140: 1 ratusan (100) + 4 puluhan (40) + 0 satuan (0); pada 120 dan 140, angka 0 sama-sama di satuan dan angka 1 di ratusan.',
      'Menjodohkan 136: angka 1 -> Ratusan, angka 3 -> Puluhan, angka 6 -> Satuan.',
      'Pohon nilai tempat 162: 1 ratusan bernilai 100, 6 puluhan bernilai 60, dan 2 satuan bernilai 2.',
    ],
    demoNumbers: [140, 120, 136, 162],
    relatedLessonId: 'nilai-tempat-angka' as const,
  },
  page21: {
    pageNumber: 21,
    title: 'Hal. 21 — Subbab C: Membandingkan Tomat & Wortel',
    sectionLabel: 'Pengantar Perbandingan Menggunakan Nilai Tempat',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.21_PM_e79c4558.jpeg',
    explanation:
      'Halaman 21 memulai Subbab C tentang Membandingkan dan Mengurutkan Bilangan Cacah lewat Gambar 1.3 kardus berisi 175 tomat dan 112 wortel.',
    keyPoints: [
      'Membandingkan bilangan berguna untuk mengetahui mana jumlah yang lebih besar, lebih kecil, atau sama banyak.',
      'Langkah pertama membandingkan 175 dan 112: cek nilai tempat ratusannya terlebih dahulu.',
      'Karena ratusan keduanya sama-sama 1 (1 = 1), kita harus melanjutkannya ke nilai tempat puluhan.',
    ],
    demoNumbers: [175, 112],
    relatedLessonId: 'membandingkan-bilangan' as const,
  },
  page22: {
    pageNumber: 22,
    title: 'Hal. 22 — Aturan Tanda <, >, = & Contoh Soal 1.1',
    sectionLabel: 'Membandingkan Ratusan, Puluhan hingga Satuan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.21_PM__2__9f7829d8.jpeg',
    explanation:
      'Halaman 22 menuntaskan perbandingan 175 > 112 lewat angka puluhan (7 > 1), lalu menyajikan Contoh Soal 1.1 untuk membandingkan lima pasang bilangan yang ratusan dan puluhannya sama.',
    keyPoints: [
      'Pada 175 dan 112, ratusannya sama (1 = 1) tetapi puluhannya 7 > 1, sehingga 175 > 112 (tomat lebih banyak daripada wortel).',
      'Jika ratusan dan puluhan sama, bandingkan angka satuannya: 244 > 241 (4 > 1), 245 < 249 (5 < 9), dan 249 > 246 (9 > 6).',
      'Jika semua nilai tempat sama persis, gunakan tanda sama dengan (=), seperti 243 = 243.',
    ],
    demoNumbers: [175, 112, 244, 241, 245, 249, 243],
    relatedLessonId: 'membandingkan-bilangan' as const,
  },
  page23: {
    pageNumber: 23,
    title: 'Hal. 23 — Latihan 1.4 & Mengurutkan Bilangan (Aktivitas 1.3)',
    sectionLabel: 'Latihan Perbandingan & Mengurutkan Isi Botol',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.02.20_PM_2fee2470.jpeg',
    explanation:
      'Halaman 23 memuat Latihan 1.4 (perbandingan simbol dan soal cerita kelereng Anto/Amir serta jarak rumah Fatma/Kevin), lalu membuka bagian C.2 Mengurutkan Bilangan Cacah dengan Aktivitas Kelompok 1.3.',
    keyPoints: [
      'Latihan 1.4: 297 > 221, 683 < 784, 763 = 763, 876 < 902, 672 < 789, 442 = 442; kelereng Anto (243) > Amir (233); jarak Fatma (265) < Kevin (465).',
      'Aktivitas Kelompok 1.3: botol 1 berisi 125 kacang, botol 2 berisi 105 kerikil, botol 3 berisi 113 kelereng.',
      'Urutan paling sedikit: 105, 113, 125 (kerikil, kelereng, kacang); urutan paling banyak: 125, 113, 105.',
    ],
    demoNumbers: [297, 221, 243, 233, 265, 465, 105, 113, 125],
    relatedLessonId: 'mengurutkan-bilangan' as const,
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
  TEXTBOOK_PAGES.page12,
  TEXTBOOK_PAGES.page13,
  TEXTBOOK_PAGES.page14,
  TEXTBOOK_PAGES.page15,
  TEXTBOOK_PAGES.page16,
  TEXTBOOK_PAGES.page17,
  TEXTBOOK_PAGES.page18,
  TEXTBOOK_PAGES.page19,
  TEXTBOOK_PAGES.page20,
  TEXTBOOK_PAGES.page21,
  TEXTBOOK_PAGES.page22,
  TEXTBOOK_PAGES.page23,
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
    textbookPages: [
      TEXTBOOK_PAGES.page4,
      TEXTBOOK_PAGES.page5,
      TEXTBOOK_PAGES.page6,
      TEXTBOOK_PAGES.page14,
      TEXTBOOK_PAGES.page15,
    ],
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
    textbookPages: [
      TEXTBOOK_PAGES.page8,
      TEXTBOOK_PAGES.page9,
      TEXTBOOK_PAGES.page10,
      TEXTBOOK_PAGES.page12,
      TEXTBOOK_PAGES.page13,
    ],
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
  {
    id: 'nilai-tempat-angka',
    order: 5,
    code: 'Pelajaran 05',
    title: 'Menentukan Nilai Tempat & Nilai Angka',
    shortTitle: 'Nilai Tempat',
    summary:
      'Membedakan nilai tempat (Ribuan, Ratusan, Puluhan, Satuan) dan nilai angkanya dari langkah Fatma (265), uang Rp1.000, hingga mendaki bukit.',
    estimatedMinutes: 7,
    textbookPages: [
      TEXTBOOK_PAGES.page16,
      TEXTBOOK_PAGES.page17,
      TEXTBOOK_PAGES.page18,
      TEXTBOOK_PAGES.page19,
      TEXTBOOK_PAGES.page20,
    ],
    slides: [
      {
        id: 'langkah-fatma-265',
        title: 'Tabel 1.3: Jarak Rumah Fatma 265 Langkah',
        storyTitle: 'Subbab B (Hal. 16)',
        storyBody:
          'Setiap pagi Fatma berjalan 265 langkah ke sekolah. Pada 265, angka 2 menempati Ratusan (bernilai 200), angka 6 menempati Puluhan (bernilai 60), dan angka 5 menempati Satuan (bernilai 5).',
        highlightNumbers: [76, 265, 437, 613],
        keyTakeaway: 'Nilai tempat adalah nama posisinya (Ratusan/Puluhan/Satuan), sedangkan nilai angka adalah besar nilainya (200/60/5).',
        interactiveDemoNumber: 265,
      },
      {
        id: 'nilai-tempat-seribu',
        title: 'Uang Pecahan 1.000 & Angka Nol di Tengah',
        storyTitle: 'Hal. 17 – 20 (Tabel 1.4 & Asesmen 1.2)',
        storyBody:
          'Pada uang Rp1.000, angka 1 menempati Ribuan (bernilai 1.000) dan tiga angka 0 menempati Ratusan, Puluhan, serta Satuan. Jika satu angka 0 dihilangkan, bilangan berubah menjadi 100! Pada waktu mendaki bukit 105 menit, angka 0 menempati Puluhan.',
        highlightNumbers: [1000, 100, 105, 909, 162],
        keyTakeaway: 'Menghilangkan atau menggeser posisi angka 0 langsung mengubah nilai tempat angka lainnya.',
        interactiveDemoNumber: 105,
      },
    ],
    parentHomeTip:
      'Gunakan uang pecahan Rp1.000 atau nomor halaman buku, lalu tanyakan "Angka ini di tempat apa dan berapa nilainya?" untuk membedakan nilai tempat dan nilai angka.',
  },
  {
    id: 'membandingkan-bilangan',
    order: 6,
    code: 'Pelajaran 06',
    title: 'Membandingkan Bilangan (<, >, =)',
    shortTitle: 'Membandingkan',
    summary:
      'Membandingkan dua bilangan cacah dari kiri ke kanan menggunakan tanda < (kurang dari), > (lebih dari), dan = (sama dengan).',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page21, TEXTBOOK_PAGES.page22, TEXTBOOK_PAGES.page23],
    slides: [
      {
        id: 'tomat-dan-wortel',
        title: 'Gambar 1.3: Kardus Tomat (175) vs Wortel (112)',
        storyTitle: 'Subbab C.1 (Hal. 21 – 22)',
        storyBody:
          'Untuk membandingkan 175 tomat dan 112 wortel, cek ratusannya dulu: sama-sama 1 (1 = 1). Karena sama, lanjut cek puluhannya: 7 lebih besar dari 1 (7 > 1). Jadi 175 > 112!',
        highlightNumbers: [175, 112, 297, 221],
        keyTakeaway: 'Selalu bandingkan dari nilai tempat paling kiri: Ratusan dulu, lalu Puluhan, terakhir Satuan.',
        interactiveDemoNumber: 175,
      },
      {
        id: 'contoh-soal-banding',
        title: 'Contoh Soal 1.1 & Latihan 1.4',
        storyTitle: 'Tanda <, >, atau = (Hal. 22 – 23)',
        storyBody:
          'Jika ratusan dan puluhan sama seperti 244 dan 241, lihat satuannya: 4 > 1 maka 244 > 241. Pada 245 dan 249, 5 < 9 maka 245 < 249. Jika semuanya sama seperti 763 dan 763, gunakan tanda =.',
        highlightNumbers: [244, 241, 245, 249, 243],
        keyTakeaway: 'Mulut tanda > atau < selalu terbuka ke arah bilangan yang lebih besar.',
        interactiveDemoNumber: 249,
      },
    ],
    parentHomeTip:
      'Ingatkan trik visual "mulut buaya lapar selalu memakan bilangan yang lebih besar" agar anak tidak tertukar antara tanda < dan >.',
  },
  {
    id: 'mengurutkan-bilangan',
    order: 7,
    code: 'Pelajaran 07',
    title: 'Mengurutkan Bilangan Cacah',
    shortTitle: 'Mengurutkan',
    summary:
      'Mengurutkan beberapa bilangan dari yang paling sedikit hingga paling banyak atau sebaliknya lewat Aktivitas 1.3 dan cerita buku.',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page23, TEXTBOOK_PAGES.page19],
    slides: [
      {
        id: 'aktivitas-tiga-botol',
        title: 'Aktivitas Kelompok 1.3: Isi 3 Botol',
        storyTitle: 'Subbab C.2 (Hal. 23)',
        storyBody:
          'Ada 3 botol berisi 125 biji kacang, 105 kerikil, dan 113 kelereng. Ratusannya sama-sama 1, jadi lihat puluhannya: 0, 1, dan 2. Urutan paling sedikit adalah 105, 113, 125; urutan paling banyak adalah 125, 113, 105.',
        highlightNumbers: [105, 113, 125],
        keyTakeaway: 'Kelompokkan bilangan dari ratusannya dulu; jika sama, urutkan berdasarkan puluhan lalu satuannya.',
        interactiveDemoNumber: 113,
      },
      {
        id: 'mengurutkan-empat-bilangan',
        title: 'Mengurutkan Kelompok Mendaki & Rak Buku',
        storyTitle: 'Aplikasi Cerita Bab 1',
        storyBody:
          'Waktu tempuh 5 kelompok mendaki bukit adalah 120, 105, 136, 140, dan 162 menit. Kelompok tercepat (paling sedikit) adalah 105 menit, diikuti 120, 136, 140, hingga 162 menit.',
        highlightNumbers: [105, 120, 136, 140, 162],
        keyTakeaway: 'Periksa kembali apakah soal meminta urutan "paling sedikit" (naik) atau "paling banyak" (turun).',
        interactiveDemoNumber: 140,
      },
    ],
    parentHomeTip:
      'Minta anak mengurutkan 3 atau 4 label harga/nomor rumah di sekitar rumah dari yang terkecil ke terbesar, lalu dibalik dari yang terbesar.',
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
    id: 'ahli-nilai-tempat',
    title: 'Detektif Nilai Tempat',
    description: 'Menyelesaikan latihan Menentukan Nilai Tempat & Nilai Angka.',
    iconName: 'target',
    accent: 'sky',
  },
  {
    id: 'jago-bandingkan',
    title: 'Jago Bandingkan < > =',
    description: 'Menyelesaikan latihan Membandingkan Bilangan Cacah.',
    iconName: 'scale',
    accent: 'emerald',
  },
  {
    id: 'pengurut-andal',
    title: 'Pengurut Andal',
    description: 'Menyelesaikan latihan Mengurutkan Bilangan Cacah.',
    iconName: 'list',
    accent: 'amber',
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

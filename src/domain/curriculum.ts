import type { BadgeDefinition, LessonDefinition, SubjectInfo, TextbookPageRef } from './types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'matematika',
    name: 'Matematika',
    gradeLabel: 'SD Kelas 3',
    description:
      'Bab 1: Membaca, menulis, mengurai nilai tempat, membandingkan, mengurutkan, penjumlahan, dan pengurangan bilangan cacah sampai 1.000.',
    available: true,
    chapterTitle: 'Bilangan Cacah Sampai dengan 1.000',
    lessonCount: 12,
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
  page40: {
    pageNumber: 40,
    title: 'Hal. 40 — Latihan 1.8 & Penjumlahan dengan Menyimpan',
    sectionLabel: 'Latihan Bersusun Tanpa Menyimpan & Taman Bermain',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.42_PM_a811f3d6.jpeg',
    explanation:
      'Halaman 40 menyajikan Latihan 1.8 untuk penjumlahan bersusun panjang dan pendek tanpa menyimpan, lalu membuka bagian 2 Penjumlahan dengan Menyimpan melalui cerita Gambar 1.7 taman bermain (34 anak ditambah 18 anak).',
    keyPoints: [
      'Latihan 1.8 Susun Panjang: 24 + 13 = 37, 31 + 21 = 52, 35 + 14 = 49, dan 36 + 12 = 48.',
      'Latihan 1.8 Susun Pendek & Cerita: 22 + 15 = 37, 55 + 24 = 79, 78 + 11 = 89; gambar karakter Fatma (45) + Maria (44) = 89.',
      'Cerita Gambar 1.7: Di taman bermain terdapat 34 anak lalu datang lagi 18 anak untuk bermain bersama.',
    ],
    demoNumbers: [24, 13, 37, 45, 44, 89, 34, 18],
    relatedLessonId: 'penjumlahan-tanpa-menyimpan' as const,
  },
  page41: {
    pageNumber: 41,
    title: 'Hal. 41 — Tabel 1.6 Penjumlahan dengan Menyimpan',
    sectionLabel: 'Memindahkan 1 Puluhan ke Kelompok Puluhan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.41_PM__1__222e6a25.jpeg',
    explanation:
      'Halaman 41 memvisualisasikan penjumlahan 34 + 18 pada Tabel 1.6 dengan mengelompokkan puluhan dan satuan anak sehingga terlihat jelas bagaimana 12 satuan berubah menjadi 1 puluhan dan 2 satuan.',
    keyPoints: [
      '34 anak = 3 puluhan + 4 satuan; 18 anak = 1 puluhan + 8 satuan.',
      'Ketika satuan dijumlahkan: 4 satuan + 8 satuan = 12 satuan. Sepuluh anak (1 puluhan) dipindahkan ke kolom puluhan, menyisakan 2 satuan.',
      'Total kelompok puluhan menjadi 3 + 1 + 1 = 5 puluhan dan 2 satuan, ditulis kalimat matematikanya 34 + 18 = 52.',
    ],
    demoNumbers: [34, 18, 12, 52],
    relatedLessonId: 'penjumlahan-menyimpan' as const,
  },
  page42: {
    pageNumber: 42,
    title: 'Hal. 42 — Cara Susun Panjang & Pendek dengan Menyimpan',
    sectionLabel: 'Langkah Menyimpan 1 Puluhan (34 + 18 = 52)',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.41_PM_5e9b251f.jpeg',
    explanation:
      'Halaman 42 menjelaskan langkah demi langkah menyelesaikan 34 + 18 menggunakan cara bersusun panjang (mengurai 12 menjadi 10 + 2) dan cara bersusun pendek (menyimpan angka 1 kecil di atas puluhan).',
    keyPoints: [
      'Susun panjang: (30 + 10) + (4 + 8) = 40 + 12 = 40 + (10 + 2) = (40 + 10) + 2 = 50 + 2 = 52.',
      'Susun pendek: jumlahkan satuan 4 + 8 = 12 -> tulis 2 di bawah satuan, simpan 1 puluhan di atas angka 3.',
      'Jumlahkan seluruh angka di kolom puluhan: 1 (simpanan) + 3 + 1 = 5 -> hasil akhir 52.',
    ],
    demoNumbers: [34, 18, 40, 12, 52],
    relatedLessonId: 'penjumlahan-menyimpan' as const,
  },
  page43: {
    pageNumber: 43,
    title: 'Hal. 43 — Contoh Soal 1.6 & Berpikir Kritis',
    sectionLabel: 'Penjumlahan Menyimpan 37 + 15 dan 42 + 19',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.40_PM__1__f59bed45.jpeg',
    explanation:
      'Halaman 43 mengajak siswa berpikir kritis tentang penjumlahan ke samping serta menampilkan Contoh Soal 1.6 untuk menghitung 37 + 15 = 52 dan 42 + 19 = 61 dengan cara susun panjang dan susun pendek.',
    keyPoints: [
      'Berpikir kritis: penjumlahan menyimpan juga bisa dilakukan ke samping dengan menjumlahkan satuan lalu puluhannya secara bertahap.',
      'Contoh 1.6a: 37 + 15 = (30 + 10) + (7 + 5) = 40 + 12 = 52.',
      'Contoh 1.6b: 42 + 19 = (40 + 10) + (2 + 9) = 50 + 11 = 61.',
    ],
    demoNumbers: [37, 15, 52, 42, 19, 61],
    relatedLessonId: 'penjumlahan-menyimpan' as const,
  },
  page44: {
    pageNumber: 44,
    title: 'Hal. 44 — Aktivitas Mandiri 1.3 & Latihan 1.9',
    sectionLabel: 'Kelereng Amir (29 + 15) & Latihan Menyimpan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.40_PM_d518e0c2.jpeg',
    explanation:
      'Halaman 44 menyajikan cerita Aktivitas Mandiri 1.3 tentang kelereng Amir (29 kelereng ditambah 15 kelereng dari ibu) dan latihan soal Latihan 1.9 nomor 1 dan 2 dengan cara susun panjang maupun susun pendek.',
    keyPoints: [
      'Kelereng Amir: 29 + 15 -> satuan 9 + 5 = 14 (tulis 4, simpan 1) -> puluhan 1 + 2 + 1 = 4 -> 44 kelereng.',
      'Latihan 1.9 Susun Panjang: 23 + 28 = 51, 67 + 27 = 94, 78 + 13 = 91, dan 35 + 47 = 82.',
      'Latihan 1.9 Susun Pendek: 28 + 79 = 107, 57 + 38 = 95, 66 + 26 = 92, dan 71 + 29 = 100.',
    ],
    demoNumbers: [29, 15, 44, 51, 94, 95, 100, 107],
    relatedLessonId: 'penjumlahan-menyimpan' as const,
  },
  page45: {
    pageNumber: 45,
    title: 'Hal. 45 — Soal Cerita Latihan 1.9 & Sifat Penjumlahan',
    sectionLabel: 'Donat Fatma, Bingkisan Anto & Aktivitas Mandiri 1.4',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.39_PM__1__e634a9bb.jpeg',
    explanation:
      'Halaman 45 menuntaskan soal cerita Latihan 1.9 (Dayu & Kevin, donat Fatma, bingkisan Anto), lalu membuka Subbab 3 Sifat-Sifat Operasi Hitung Penjumlahan melalui cerita jepit rambut Dayu.',
    keyPoints: [
      'Soal cerita Latihan 1.9: kertas Dayu & Kevin = 14 + 28 = 42; donat Fatma = 34 + 29 = 63; bingkisan Anto = 24 + 37 = 61.',
      'Aktivitas Mandiri 1.4: Dayu memiliki 8 jepit merah, 5 jepit biru, dan 2 jepit hijau.',
      'Penjumlahan 8 + 5 + 2 dan 5 + 8 + 2 sama-sama menghasilkan 15 walaupun urutan bilangannya ditukar.',
    ],
    demoNumbers: [42, 63, 61, 8, 5, 2, 15],
    relatedLessonId: 'sifat-penjumlahan' as const,
  },
  page46: {
    pageNumber: 46,
    title: 'Hal. 46 — Sifat Komutatif (Pertukaran) & Asosiatif',
    sectionLabel: 'Pertukaran, Pengelompokkan, Identitas & Tertutup',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.39_PM_938ee772.jpeg',
    explanation:
      'Halaman 46 merangkum sifat operasi hitung penjumlahan: Sifat Pertukaran (komutatif), Sifat Pengelompokkan (asosiatif), serta pengantar Sifat Identitas (unsur nol) dan Sifat Tertutup.',
    keyPoints: [
      'Sifat Pertukaran (Komutatif): hasil penjumlahan tetap sama walau urutan bilangannya ditukar (7 + 2 = 9 dan 2 + 7 = 9).',
      'Sifat Pengelompokkan (Asosiatif): hasil penjumlahan 3 bilangan tetap sama walau dikelompokkan berbeda ((3 + 5) + 4 = 12 dan 3 + (5 + 4) = 12).',
      'Dari Aktivitas 1.4: (8 + 5) + 2 = 15 dan 8 + (5 + 2) = 15 menunjukkan pengelompokan mempermudah hitung cepat.',
    ],
    demoNumbers: [7, 2, 9, 3, 5, 4, 12, 15],
    relatedLessonId: 'sifat-penjumlahan' as const,
  },
  page47: {
    pageNumber: 47,
    title: 'Hal. 47 — Sifat Identitas, Tertutup & Contoh Soal 1.7',
    sectionLabel: 'Karet Gelang Anto (15 + 30 + 25 = 70) & Latihan 1.10',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.38_PM_ffa54ae5.jpeg',
    explanation:
      'Halaman 47 menjelaskan Sifat Identitas (ditambah nol tetap bilangan itu sendiri) dan Sifat Tertutup (jumlah dua bilangan cacah selalu bilangan cacah), disertai Contoh Soal 1.7 dan awal Latihan 1.10.',
    keyPoints: [
      'Sifat Identitas (unsur nol): 8 + 0 = 8 dan 0 + 8 = 8. Sifat Tertutup: 15 + 13 = 28 tetap merupakan bilangan cacah.',
      'Contoh Soal 1.7: karet gelang Anto 15 + 30 + 25 = 30 + 15 + 25 = 70 (komutatif) dan (15 + 30) + 25 = 15 + (30 + 25) = 70 (asosiatif).',
      'Latihan 1.10 Soal 1 (komutatif): 17 + 23 = 40, 33 + 45 = 78, 12 + 18 + 26 = 56, dan 21 + 32 + 27 = 80.',
    ],
    demoNumbers: [8, 15, 13, 28, 30, 25, 70, 56, 80],
    relatedLessonId: 'sifat-penjumlahan' as const,
  },
  page48: {
    pageNumber: 48,
    title: 'Hal. 48 — Latihan 1.10 & Asesmen 1.5 Telur Pak Rudi',
    sectionLabel: 'Sifat Asosiatif Panen Buah & Tabel Telur 5 Hari',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.37_PM__1__5eeb0d46.jpeg',
    explanation:
      'Halaman 48 menyelesaikan Latihan 1.10 (sifat asosiatif & soal cerita pensil Fatma serta panen buah ayah) dan memulai Asesmen 1.5 menggunakan tabel hasil telur peternakan Pak Rudi selama 5 hari.',
    keyPoints: [
      'Latihan 1.10: (13 + 23) + 33 = 69, 28 + (16 + 37) = 81; pensil Fatma 20 + 19 = 39; panen ayah 23 + 27 + 30 = 80.',
      'Data Asesmen 1.5 telur Pak Rudi: Senin 45, Selasa 44, Rabu 32, Kamis 39, dan Jumat 34 butir.',
      'Jumlah telur Senin + Selasa = 45 + 44 = 89 butir (benar baik cara susun panjang maupun bersusun pendek).',
    ],
    demoNumbers: [69, 81, 39, 80, 45, 44, 32, 89],
    relatedLessonId: 'penjumlahan-tanpa-menyimpan' as const,
  },
  page49: {
    pageNumber: 49,
    title: 'Hal. 49 — Lanjutan Asesmen 1.5: Menjodohkan Telur Harian',
    sectionLabel: 'Susun Pendek 44 + 39 & Komutatif 45 + 34',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.07.37_PM_20a5581e.jpeg',
    explanation:
      'Halaman 49 menuntaskan Asesmen 1.5 nomor 2–4: mengenali cara bersusun pendek pada 44 + 39 = 83, menjodohkan penjumlahan dua hari, dan menghitung Senin + Jumat dengan sifat komutatif.',
    keyPoints: [
      'Soal 2: 44 + 39 = 83 dihitung menggunakan cara bersusun pendek (dengan menyimpan 1 puluhan dari 4 + 9 = 13).',
      'Soal 3 menjodohkan hari: Selasa + Rabu = 76, Senin + Rabu = 77, Rabu + Kamis = 71, dan Rabu + Jumat = 66.',
      'Soal 4 sifat komutatif: Senin (45) + Jumat (34) = 34 + 45 = 79 butir telur.',
    ],
    demoNumbers: [44, 39, 83, 76, 77, 71, 66, 79],
    relatedLessonId: 'sifat-penjumlahan' as const,
  },
  page50: {
    pageNumber: 50,
    title: 'Hal. 50 — Subbab F: Pengurangan Bilangan Cacah (Naik Bus)',
    sectionLabel: '1. Pengurangan Tanpa Meminjam · Gambar 1.8',
    explanation:
      'Halaman 50 membuka Subbab F tentang Pengurangan Bilangan Cacah Sampai dengan 100. Siswa diajak menghitung sisa murid yang belum naik bus karya wisata dari 48 murid jika 15 murid sudah masuk ke dalam bus.',
    keyPoints: [
      'Ada dua cara pengurangan bilangan cacah: pengurangan tanpa meminjam dan pengurangan dengan meminjam.',
      'Cerita Gambar 1.8: Total murid Kelas III adalah 48 orang, dan 15 murid sudah berada di dalam bus.',
      'Untuk mencari banyak murid yang belum naik bus digunakan operasi pengurangan: 48 − 15.',
    ],
    demoNumbers: [48, 15, 33],
    relatedLessonId: 'pengurangan-tanpa-meminjam' as const,
  },
  page51: {
    pageNumber: 51,
    title: 'Hal. 51 — Tabel 1.7 Pengurangan Tanpa Meminjam (48 − 15 = 33)',
    sectionLabel: 'Mengurai Puluhan & Satuan pada Pengurangan',
    explanation:
      'Halaman 51 menjelaskan pengurangan 48 − 15 lewat Tabel 1.7. Kelompok puluhan dan satuan dikurangi masing-masing secara terpisah sehingga langsung terlihat hasilnya 33 murid.',
    keyPoints: [
      '48 murid = 4 puluhan murid + 8 satuan murid; 15 murid = 1 puluhan murid + 5 satuan murid.',
      'Kurangi puluhan: 4 puluhan − 1 puluhan = 3 puluhan murid (30). Kurangi satuan: 8 satuan − 5 satuan = 3 satuan murid (3).',
      'Penulisan kalimat matematikanya adalah 48 − 15 = 33, jadi ada 33 murid yang belum naik bus.',
    ],
    demoNumbers: [48, 15, 33],
    relatedLessonId: 'pengurangan-tanpa-meminjam' as const,
  },
  page52: {
    pageNumber: 52,
    title: 'Hal. 52 — Aktivitas Kelompok 1.5: Tiga Cara Pengurangan',
    sectionLabel: 'Susun Panjang, Susun Pendek & Cara Samping',
    explanation:
      'Halaman 52 membimbing siswa mengerjakan 48 − 15 menggunakan tiga cara berbeda: Cara Pertama (bersusun panjang), Cara Kedua (bersusun pendek), dan Cara Ketiga (cara samping).',
    keyPoints: [
      'Cara Pertama (Susun Panjang): uraikan 48 = 40 + 8 dan 15 = 10 + 5, lalu hitung (40 − 10) + (8 − 5) = 30 + 3 = 33.',
      'Cara Kedua (Susun Pendek): kurangi satuannya terlebih dahulu (8 − 5 = 3), lalu kurangi puluhannya (4 − 1 = 3) -> 33.',
      'Cara Ketiga (Cara Samping): langsung kurangkan satuan (8 − 5 = 3) dan puluhan (4 − 1 = 3) pada baris mendatar.',
    ],
    demoNumbers: [48, 15, 33],
    relatedLessonId: 'pengurangan-tanpa-meminjam' as const,
  },
  page53: {
    pageNumber: 53,
    title: 'Hal. 53 — Berpikir Kritis & Contoh Soal 1.8 (56 − 44 = 12)',
    sectionLabel: 'Cara Bersusun Panjang 56 − 44',
    explanation:
      'Halaman 53 melanjutkan diskusi Aktivitas Kelompok 1.5 (Refleksi Kelompok & Ayo, Berpikir Kritis tentang cara pengurangan yang paling mudah menurut siswa), lalu menyajikan Contoh Soal 1.8 menghitung 56 − 44 = 12 dengan cara susun panjang.',
    keyPoints: [
      'Ayo, Berpikir Kritis: "Cara operasi pengurangan apa yang menurutmu paling mudah? Mengapa demikian?" — siswa bebas memilih susun panjang, susun pendek, atau cara samping karena ketiganya menghasilkan nilai sama.',
      'Contoh Soal 1.8 (Susun Panjang): 56 = 50 + 6 dan 44 = 40 + 4.',
      'Hasilnya (50 − 40) + (6 − 4) = 10 + 2 = 12.',
    ],
    demoNumbers: [56, 44, 12],
    relatedLessonId: 'pengurangan-tanpa-meminjam' as const,
  },
  page54: {
    pageNumber: 54,
    title: 'Hal. 54 — Susun Pendek 56 − 44 & Latihan 1.11',
    sectionLabel: 'Latihan Susun Panjang, Pendek & Soal Cerita',
    explanation:
      'Halaman 54 menuntaskan Contoh 1.8 dengan cara susun pendek dan cara samping, diikuti Latihan 1.11 nomor 1–5 yang berisi latihan berhitung serta soal cerita pensil koperasi, komik Fatma, dan porsi bakso.',
    keyPoints: [
      'Latihan 1.11 Susun Panjang: 39 − 22 = 17, 65 − 35 = 30, 78 − 60 = 18, dan 87 − 56 = 31.',
      'Latihan 1.11 Susun Pendek: 47 − 15 = 32, 52 − 21 = 31, 83 − 42 = 41, dan 98 − 55 = 43.',
      'Soal cerita: sisa pensil koperasi = 43 − 22 = 21; sisa komik Fatma = 96 − 74 = 22; sisa porsi bakso = 85 − 63 = 22.',
    ],
    demoNumbers: [39, 22, 17, 43, 21, 96, 74, 85, 63],
    relatedLessonId: 'pengurangan-tanpa-meminjam' as const,
  },
  page55: {
    pageNumber: 55,
    title: 'Hal. 55 — 2. Pengurangan dengan Meminjam (Tabel 1.8)',
    sectionLabel: 'Hana Membantu Ibu Berjualan Lontong (56 − 38 = 18)',
    explanation:
      'Halaman 55 memperkenalkan teknik Pengurangan dengan Meminjam melalui cerita Gambar 1.9 saat ibu menyediakan 56 lontong dan 38 lontong telah terjual, divisualisasikan langkah demi langkah dalam Tabel 1.8.',
    keyPoints: [
      'Karena 6 satuan lebih kecil dari 8 satuan pada 56 − 38, angka satuan 6 belum cukup dikurangi 8.',
      'Pinjam 1 puluhan (10 satuan) dari 5 puluhan: 5 puluhan menjadi 4 puluhan, sedangkan 6 satuan menjadi 10 + 6 = 16 satuan.',
      'Kurangi satuan (16 − 8 = 8) lalu kurangi puluhan yang tersisa (4 − 3 = 1), sehingga tersisa 18 lontong.',
    ],
    demoNumbers: [56, 38, 18, 16],
    relatedLessonId: 'pengurangan-meminjam' as const,
  },
};

export const ORDERED_TEXTBOOK_PAGES: TextbookPageRef[] = [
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
  TEXTBOOK_PAGES.page40,
  TEXTBOOK_PAGES.page41,
  TEXTBOOK_PAGES.page42,
  TEXTBOOK_PAGES.page43,
  TEXTBOOK_PAGES.page44,
  TEXTBOOK_PAGES.page45,
  TEXTBOOK_PAGES.page46,
  TEXTBOOK_PAGES.page47,
  TEXTBOOK_PAGES.page48,
  TEXTBOOK_PAGES.page49,
  TEXTBOOK_PAGES.page50,
  TEXTBOOK_PAGES.page51,
  TEXTBOOK_PAGES.page52,
  TEXTBOOK_PAGES.page53,
  TEXTBOOK_PAGES.page54,
  TEXTBOOK_PAGES.page55,
];

export const LESSONS: LessonDefinition[] = [
  {
    id: 'kubus-nilai-tempat',
    order: 1,
    code: 'Pelajaran 01',
    pageRangeLabel: 'Hal. 4–6, 14–15',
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
    pageRangeLabel: 'Hal. 5, 7–8',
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
    pageRangeLabel: 'Hal. 8–10, 12–13',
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
    pageRangeLabel: 'Hal. 11',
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
    pageRangeLabel: 'Hal. 16–20',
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
    pageRangeLabel: 'Hal. 21–23',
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
    pageRangeLabel: 'Hal. 19, 23',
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
  {
    id: 'penjumlahan-tanpa-menyimpan',
    order: 8,
    code: 'Pelajaran 08',
    pageRangeLabel: 'Hal. 40, 48–49',
    updateStatus: {
      label: 'Diperbarui',
      note: 'Materi & foto buku Hal. 40, 48–49 telah terverifikasi',
    },
    title: 'Penjumlahan Bersusun Tanpa Menyimpan',
    shortTitle: 'Tambah Tanpa Simpan',
    summary:
      'Menghitung penjumlahan dengan cara bersusun panjang dan bersusun pendek tanpa menyimpan dari Latihan 1.8 serta telur Pak Rudi.',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page40, TEXTBOOK_PAGES.page48, TEXTBOOK_PAGES.page49],
    slides: [
      {
        id: 'susun-panjang-pendek-tanpa-simpan',
        title: 'Cara Susun Panjang & Susun Pendek (Hal. 40)',
        storyTitle: 'Latihan 1.8 & Gambar Karakter Fatma–Maria',
        storyBody:
          'Untuk menjumlahkan 24 + 13, uraikan menjadi (20 + 10) + (4 + 3) = 30 + 7 = 37. Dengan cara susun pendek, jumlahkan kolom satuan dari kanan (4 + 3 = 7), lalu puluhan di kiri (2 + 1 = 3).',
        highlightNumbers: [24, 13, 37, 45, 44, 89],
        keyTakeaway: 'Selalu sejajarkan Satuan dengan Satuan, Puluhan dengan Puluhan, dan hitung dari kolom kanan dulu.',
        interactiveDemoNumber: 89,
      },
      {
        id: 'telur-pak-rudi',
        title: 'Asesmen 1.5: Peternakan Telur Pak Rudi (Hal. 48)',
        storyTitle: 'Menghitung Hasil Telur Harian',
        storyBody:
          'Pada hari Senin ayam Pak Rudi menghasilkan 45 butir telur dan Selasa 44 butir. Karena 5 + 4 = 9 (kurang dari 10) dan 40 + 40 = 80, hasilnya langsung 89 butir tanpa perlu menyimpan!',
        highlightNumbers: [45, 44, 89, 32, 77],
        keyTakeaway: 'Jika jumlah kolom satuan kurang dari 10, langsung tulis hasilnya tanpa menyimpan.',
        interactiveDemoNumber: 77,
      },
    ],
    parentHomeTip:
      'Gunakan kertas berpetak atau buat garis pemisah kolom Puluhan dan Satuan saat anak berlatih menjumlahkan 2 bilangan agar posisi angka tidak miring.',
  },
  {
    id: 'penjumlahan-menyimpan',
    order: 9,
    code: 'Pelajaran 09',
    pageRangeLabel: 'Hal. 40–45',
    updateStatus: {
      label: 'Diperbarui',
      note: 'Foto Hal. 41 & tampilan susun pendek hasil ≥ 100 diperbaiki',
    },
    title: 'Penjumlahan dengan Menyimpan',
    shortTitle: 'Tambah Menyimpan',
    summary:
      'Menguasai teknik menyimpan 1 puluhan saat jumlah satuan mencapai 10 atau lebih lewat cerita taman bermain (34 + 18), Contoh 1.6, dan Latihan 1.9.',
    estimatedMinutes: 8,
    textbookPages: [
      TEXTBOOK_PAGES.page40,
      TEXTBOOK_PAGES.page41,
      TEXTBOOK_PAGES.page42,
      TEXTBOOK_PAGES.page43,
      TEXTBOOK_PAGES.page44,
      TEXTBOOK_PAGES.page45,
    ],
    slides: [
      {
        id: 'taman-bermain-34-18',
        title: 'Tabel 1.6: 34 Anak + 18 Anak di Taman Bermain',
        storyTitle: 'Mengapa Harus Menyimpan 1 Puluhan? (Hal. 41 – 42)',
        storyBody:
          'Saat menjumlahkan 34 + 18, satuannya 4 + 8 = 12. Karena 12 = 10 + 2, 1 puluhan dipindahkan (disimpan) ke atas kolom puluhan dan 2 satuan ditulis di bawah satuan. Lalu 1 + 3 + 1 = 5 puluhan, jadi hasilnya 52!',
        highlightNumbers: [34, 18, 12, 52],
        keyTakeaway: 'Saat satuan berjumlah 10 atau lebih, tulis angka satuannya saja di bawah dan simpan 1 puluhan di atas puluhan.',
        interactiveDemoNumber: 52,
      },
      {
        id: 'kelereng-amir-dan-donat',
        title: 'Contoh Soal 1.6 & Kelereng Amir (Hal. 43 – 45)',
        storyTitle: 'Berlatih 37 + 15, 42 + 19, dan 29 + 15',
        storyBody:
          'Pada 37 + 15: 7 + 5 = 12 (tulis 2, simpan 1), lalu 1 + 3 + 1 = 5 -> 52. Pada kelereng Amir 29 + 15: 9 + 5 = 14 (tulis 4, simpan 1), lalu 1 + 2 + 1 = 4 -> 44 kelereng.',
        highlightNumbers: [37, 15, 42, 19, 61, 29, 44],
        keyTakeaway: 'Jangan lupa ikut menjumlahkan angka 1 simpanan di kolom puluhan!',
        interactiveDemoNumber: 61,
      },
    ],
    parentHomeTip:
      'Minta anak menuliskan angka "1" kecil dengan warna berbeda di atas kolom puluhan sebagai pengingat agar angka simpanan tidak terlupa.',
  },
  {
    id: 'sifat-penjumlahan',
    order: 10,
    code: 'Pelajaran 10',
    pageRangeLabel: 'Hal. 45–49',
    updateStatus: {
      label: 'Diperbarui',
      note: 'Foto Hal. 47 & 49 (Contoh 1.7 & Asesmen 1.5) telah diselaraskan',
    },
    title: 'Sifat Operasi Hitung Penjumlahan',
    shortTitle: 'Sifat Penjumlahan',
    summary:
      'Mengenal sifat komutatif (pertukaran), asosiatif (pengelompokan), identitas nol, dan tertutup dari jepit Dayu serta karet gelang Anto.',
    estimatedMinutes: 7,
    textbookPages: [
      TEXTBOOK_PAGES.page45,
      TEXTBOOK_PAGES.page46,
      TEXTBOOK_PAGES.page47,
      TEXTBOOK_PAGES.page48,
      TEXTBOOK_PAGES.page49,
    ],
    slides: [
      {
        id: 'komutatif-asosiatif',
        title: 'Sifat Pertukaran (Komutatif) & Pengelompokan (Asosiatif)',
        storyTitle: 'Jepit Rambut Dayu (Hal. 45 – 46)',
        storyBody:
          'Dayu punya 8 jepit merah, 5 biru, dan 2 hijau. Mau dihitung 8 + 5 + 2 atau 5 + 8 + 2 hasilnya tetap 15 (Komutatif). Mau dikelompokkan (8 + 5) + 2 atau 8 + (5 + 2) hasilnya juga tetap 15 (Asosiatif)!',
        highlightNumbers: [8, 5, 2, 15, 7, 9, 12],
        keyTakeaway: 'Komutatif = menukar urutan; Asosiatif = mengubah tanda kurung pengelompokan tanpa mengubah hasil.',
        interactiveDemoNumber: 15,
      },
      {
        id: 'identitas-tertutup-anto',
        title: 'Sifat Identitas, Tertutup & Karet Gelang Anto (Hal. 47)',
        storyTitle: 'Hitung Cepat 15 + 30 + 25 = 70',
        storyBody:
          'Bilangan berapa pun ditambah 0 hasilnya tetap bilangan itu sendiri (Sifat Identitas, misal 8 + 0 = 8). Jumlah dua bilangan cacah selalu bilangan cacah (Sifat Tertutup). Anto menghitung 15 + 30 + 25 = (15 + 25) + 30 = 40 + 30 = 70.',
        highlightNumbers: [8, 15, 30, 25, 70, 80],
        keyTakeaway: 'Kelompokkan dua bilangan yang satuannya berjumlah 10 terlebih dahulu agar penjumlahan 3 angka jauh lebih cepat.',
        interactiveDemoNumber: 70,
      },
    ],
    parentHomeTip:
      'Tantang anak mencari pasangan angka sahabat 10 (seperti 23 + 27 = 50 lalu + 30 = 80) saat menjumlahkan tiga bilangan sekaligus.',
  },
  {
    id: 'pengurangan-tanpa-meminjam',
    order: 11,
    code: 'Pelajaran 11',
    pageRangeLabel: 'Hal. 50–54',
    updateStatus: {
      label: 'Diperbarui',
      note: 'Diselaraskan penuh dengan Hal. 50–54 (Aktivitas 1.5, Berpikir Kritis & Latihan 1.11)',
    },
    title: 'Pengurangan Bersusun Tanpa Meminjam',
    shortTitle: 'Kurang Tanpa Pinjam',
    summary:
      'Menghitung pengurangan bilangan dengan cara susun panjang, susun pendek, dan cara samping tanpa meminjam dari cerita naik bus 48 − 15 serta Latihan 1.11.',
    estimatedMinutes: 7,
    textbookPages: [
      TEXTBOOK_PAGES.page50,
      TEXTBOOK_PAGES.page51,
      TEXTBOOK_PAGES.page52,
      TEXTBOOK_PAGES.page53,
      TEXTBOOK_PAGES.page54,
    ],
    slides: [
      {
        id: 'bus-karya-wisata-48-15',
        title: 'Gambar 1.8 & Tabel 1.7: 48 Murid Naik Bus (Hal. 50 – 52)',
        storyTitle: 'Susun Panjang, Susun Pendek & Cara Samping',
        storyBody:
          'Dari 48 murid Kelas III, sudah 15 murid naik ke bus. Kita uraikan 48 = 40 + 8 dan 15 = 10 + 5. Kurangkan satuan dulu (8 − 5 = 3), lalu puluhannya (40 − 10 = 30), sehingga tersisa 33 murid.',
        highlightNumbers: [48, 15, 33, 56, 44, 12],
        keyTakeaway: 'Selalu kurangkan kolom Satuan (kanan) lebih dulu, baru kolom Puluhan (kiri).',
        interactiveDemoNumber: 33,
      },
      {
        id: 'latihan-1-11-cerita',
        title: 'Contoh Soal 1.8 & Soal Cerita Latihan 1.11 (Hal. 53 – 54)',
        storyTitle: 'Pensil Koperasi, Komik Fatma & Bakso',
        storyBody:
          'Di koperasi ada 43 pensil dan terjual 22 pensil, sisanya 43 − 22 = 21 pensil. Fatma membaca 74 dari 96 halaman komik, tersisa 96 − 74 = 22 halaman yang belum dibaca!',
        highlightNumbers: [43, 22, 21, 96, 74, 85, 63],
        keyTakeaway: 'Jika angka satuan di atas sama atau lebih besar dari di bawah, langsung kurangkan tanpa meminjam.',
        interactiveDemoNumber: 22,
      },
    ],
    parentHomeTip:
      'Ingatkan anak bahwa pengurangan selalu dimulai dari kanan (satuan), lalu cek kembali hasilnya dengan penjumlahan balik (misal 33 + 15 = 48).',
  },
  {
    id: 'pengurangan-meminjam',
    order: 12,
    code: 'Pelajaran 12',
    pageRangeLabel: 'Hal. 55',
    updateStatus: {
      label: 'Diperbarui',
      note: 'Diselaraskan dengan Hal. 55 (Gambar 1.9 & Tabel 1.8 Lontong Ibu Hana)',
    },
    title: 'Pengurangan dengan Meminjam',
    shortTitle: 'Kurang Meminjam',
    summary:
      'Menguasai teknik meminjam 1 puluhan (= 10 satuan) saat angka satuan tidak cukup dikurangi, lewat cerita lontong ibu Hana 56 − 38 (Tabel 1.8).',
    estimatedMinutes: 8,
    textbookPages: [TEXTBOOK_PAGES.page55],
    slides: [
      {
        id: 'lontong-hana-56-38',
        title: 'Gambar 1.9 & Tabel 1.8: Lontong Ibu Hana (Hal. 55)',
        storyTitle: 'Mengapa Harus Meminjam 1 Puluhan?',
        storyBody:
          'Ibu menyediakan 56 lontong dan 38 lontong telah terjual. Pada satuan, 6 tidak bisa langsung dikurangi 8! Jadi kita pinjam 1 puluhan (10 satuan) dari 5 puluhan: 5 puluhan menjadi 4 puluhan dan 6 satuan menjadi 16 satuan.',
        highlightNumbers: [56, 38, 16, 18],
        keyTakeaway: 'Saat satuan atas < satuan bawah, pinjam 1 puluhan agar satuan bertambah 10 dan puluhan atas berkurang 1.',
        interactiveDemoNumber: 18,
      },
      {
        id: 'langkah-kurang-meminjam',
        title: 'Hitung Cepat Pengurangan Meminjam',
        storyTitle: '16 − 8 = 8 dan 4 − 3 = 1',
        storyBody:
          'Setelah meminjam pada 56 − 38, kurangi satuannya: 16 − 8 = 8. Lalu kurangi puluhan yang tersisa (ingat bukan 5 lagi, tetapi 4!): 4 − 3 = 1. Hasilnya adalah 18 lontong.',
        highlightNumbers: [56, 38, 18, 42, 17, 25],
        keyTakeaway: 'Selalu kurangi angka puluhan atas sebanyak 1 setelah dipinjam oleh kolom satuan!',
        interactiveDemoNumber: 25,
      },
    ],
    parentHomeTip:
      'Latih anak mencoret angka puluhan atas dan menuliskan angka baru (dikurangi 1) setiap kali meminjam ke satuan agar tidak lupa saat menghitung.',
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
    id: 'penjumlah-rapi',
    title: 'Penjumlah Rapi',
    description: 'Menyelesaikan latihan Penjumlahan Bersusun Tanpa Menyimpan.',
    iconName: 'plus',
    accent: 'sky',
  },
  {
    id: 'ahli-menyimpan',
    title: 'Ahli Menyimpan',
    description: 'Menyelesaikan latihan Penjumlahan dengan Menyimpan.',
    iconName: 'sparkles',
    accent: 'emerald',
  },
  {
    id: 'master-sifat-hitung',
    title: 'Master Sifat Hitung',
    description: 'Menyelesaikan latihan Sifat Operasi Hitung Penjumlahan.',
    iconName: 'puzzle',
    accent: 'indigo',
  },
  {
    id: 'pengurang-cermat',
    title: 'Pengurang Cermat',
    description: 'Menyelesaikan latihan Pengurangan Bersusun Tanpa Meminjam.',
    iconName: 'minus',
    accent: 'sky',
  },
  {
    id: 'ahli-meminjam',
    title: 'Ahli Meminjam',
    description: 'Menyelesaikan latihan Pengurangan dengan Meminjam.',
    iconName: 'shield',
    accent: 'emerald',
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

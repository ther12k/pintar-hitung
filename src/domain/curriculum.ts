import { ENGLISH_LESSONS } from './english/curriculum';
import { IPAS_LESSONS } from './ipas/curriculum';
import type { BadgeDefinition, ChapterId, LessonDefinition, SubjectInfo, TextbookPageRef } from './types';

export interface ChapterInfo {
  id: ChapterId;
  code: string;
  title: string;
  pageRange: string;
  description: string;
}

export const CHAPTERS: ChapterInfo[] = [
  {
    id: 'bab-1',
    code: 'Bab 1',
    title: 'Bilangan Cacah Sampai dengan 1.000',
    pageRange: 'Hal. 4–59',
    description:
      'Membaca, menulis, nilai tempat, membandingkan, mengurutkan, penjumlahan, pengurangan, hingga mengisi nilai yang belum diketahui.',
  },
  {
    id: 'bab-2',
    code: 'Bab 2',
    title: 'Pola Gambar dan Bilangan',
    pageRange: 'Hal. 75–88',
    description:
      'Mengenali pola warna & bentuk, pola gambar membesar/mengecil, pola gambar bertambah/berkurang, hingga pola bilangan membesar, mengecil, genap & ganjil.',
  },
  {
    id: 'bab-3',
    code: 'Bab 3',
    title: 'Operasi Hitung pada Bilangan Cacah',
    pageRange: 'Hal. 101–109',
    description:
      'Penjumlahan dan pengurangan bilangan 3 angka sampai 1.000 (termasuk menyimpan & meminjam dua kali) serta menentukan nilai yang belum diketahui.',
  },
];

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'matematika',
    name: 'Matematika',
    gradeLabel: 'SD Kelas 3',
    description:
      'Bab 1: Bilangan cacah sampai 1.000. Bab 2: Pola gambar & pola bilangan (Hal. 75–88). Bab 3: Penjumlahan, pengurangan 3 angka & nilai belum diketahui (Hal. 101–109).',
    available: true,
    chapterTitle: 'Bab 1: Bilangan Cacah · Bab 2: Pola · Bab 3: Operasi Ratusan',
    lessonCount: 21,
  },
  {
    id: 'ipas',
    name: 'IPAS',
    gradeLabel: 'SD Kelas 3',
    description: 'Mengenal makhluk hidup, energi, dan lingkungan sekitar kita.',
    available: true,
    chapterTitle: 'IPAS Kelas 3',
    lessonCount: IPAS_LESSONS.length,
  },
  {
    id: 'bahasa-inggris',
    name: 'Bahasa Inggris',
    gradeLabel: 'SD Kelas 3',
    description: 'Berlatih menyapa, berkenalan, dan bertanya tentang umur.',
    available: true,
    chapterTitle: ENGLISH_LESSONS[0].title,
    lessonCount: ENGLISH_LESSONS.length,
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
    id: 'seni-budaya',
    name: 'Seni Budaya',
    gradeLabel: 'SD Kelas 3',
    description: 'Pola warna, irama musik daerah, dan karya kreatif.',
    available: false,
    chapterTitle: 'Segera Hadir',
    lessonCount: 0,
  },
];

function tagChapterPages<T extends Record<string, Omit<TextbookPageRef, 'chapter'>>>(
  chapter: ChapterId,
  pages: T,
): { [K in keyof T]: T[K] & { chapter: ChapterId } } {
  const out = {} as { [K in keyof T]: T[K] & { chapter: ChapterId } };
  for (const key of Object.keys(pages) as Array<keyof T>) {
    out[key] = { ...pages[key], chapter };
  }
  return out;
}

const BAB1_EXISTING_PAGES = tagChapterPages('bab-1', {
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
});

const NEW_TEXTBOOK_PAGES = {
  page58: {
    pageNumber: 58,
    chapter: 'bab-1' as const,
    title: 'Hal. 58 — Mengisi Nilai yang Belum Diketahui',
    sectionLabel: 'Subbab 3 · Pengantar Kalimat Matematika Hilang',
    imagePath: '/assets/aistudio/1000542654_0609b08b.jpg',
    imageRotation: -90 as const,
    explanation:
      'Halaman 58 membuka bagian 3 tentang Mengisi Nilai yang Belum Diketahui dalam Kalimat Matematika yang berkaitan dengan penjumlahan dan pengurangan bilangan cacah.',
    keyPoints: [
      'Kalimat matematika bisa memiliki bagian angka yang belum diketahui dan ditulis dengan tanda titik-titik (...).',
      'Untuk menemukan nilai yang hilang, kita memanfaatkan hubungan kebalikan antara penjumlahan dan pengurangan.',
      'Jika penjumlahan A + ... = C, maka angka yang hilang dapat ditemukan dengan menghitung C − A.',
    ],
    demoNumbers: [28, 11, 39],
    relatedLessonId: 'kalimat-matematika-hilang' as const,
  },
  page59: {
    pageNumber: 59,
    chapter: 'bab-1' as const,
    title: 'Hal. 59 — Cerita Pensil Warna Kakak & Amir (28 + ... = 39)',
    sectionLabel: 'Gambar 1.10 & Ayo Berpikir Kritis',
    imagePath: '/assets/aistudio/1000542655_1a149663.jpg',
    explanation:
      'Halaman 59 menampilkan cerita Gambar 1.10: di dalam loker sudah ada 28 pensil warna, lalu Amir menambahkan 1 kotak pensil warna sehingga seluruhnya menjadi 39. Banyak pensil di kotak Amir dicari melalui 39 − 28 = 11.',
    keyPoints: [
      'Kalimat matematika cerita Kakak & Amir: 28 + ... = 39.',
      'Cara menemukan bilangan yang belum diketahui: 39 − 28 = 11, sehingga 28 + 11 = 39.',
      'Ayo, Berpikir Kritis: buktikan 28 + 11 = 39 menggunakan cara bersusun panjang (20 + 10) + (8 + 1) = 39 atau susun pendek.',
    ],
    demoNumbers: [28, 39, 11],
    relatedLessonId: 'kalimat-matematika-hilang' as const,
  },
  page75: {
    pageNumber: 75,
    chapter: 'bab-2' as const,
    title: 'Hal. 75 — Bab 2: Jembatan Ilmu Krayon & A. Pola Gambar',
    sectionLabel: 'Pengantar Pola Warna & Pola Bentuk (Gambar 2.1)',
    imagePath: '/assets/aistudio/1000542656_c4c5e009.jpg',
    explanation:
      'Halaman 75 membuka Bab 2 tentang Pola Gambar dan Bilangan. Jembatan Ilmu mengajak mengamati 3 kelompok krayon (1, 2, 3 krayon dengan selisih +1), diikuti definisi Pola Gambar serta contoh Pola Warna dan Pola Bentuk pada Gambar 2.1.',
    keyPoints: [
      'Jembatan Ilmu: Kelompok 1 (1 merah), Kelompok 2 (2 krayon: merah, hijau), Kelompok 3 (3 krayon: merah, hijau, biru). Selisihnya +1; jika ditambah kuning, kelompok 4 berisi 4 krayon.',
      'Gambar 2.1a Pola Warna: lingkaran Biru, Merah, Kuning berulang terus dengan aturan 3 warna.',
      'Gambar 2.1b Pola Bentuk: Bintang segi-6 oranye, Bintang segi-6 oranye, Bintang segi-5 merah muda berulang teratur.',
    ],
    demoNumbers: [1, 2, 3, 4],
    relatedLessonId: 'pola-warna-bentuk' as const,
  },
  page76: {
    pageNumber: 76,
    chapter: 'bab-2' as const,
    title: 'Hal. 76 — Pembahasan Pola Warna & Aktivitas Kelompok 2.1',
    sectionLabel: 'Menentukan Gambar Berikutnya pada Pola Berulang',
    imagePath: '/assets/aistudio/1000542657_acba6663.jpg',
    explanation:
      'Halaman 76 membahas cara membaca aturan perulangan pada Gambar 2.1a (setelah kuning kembali ke biru), lalu melatih siswa menemukan pola gabungan bentuk dan warna pada Aktivitas Kelompok 2.1.',
    keyPoints: [
      'Pada Gambar 2.1a, urutan Biru – Merah – Kuning selalu berulang, sehingga setelah lingkaran kuning adalah lingkaran biru.',
      'Aktivitas Kelompok 2.1: pola berulang tiap 3 gambar yaitu Segitiga biru, Segitiga merah muda, Lingkaran kuning.',
      'Mengenali inti perulangan (unit pola) membuat kita bisa menebak gambar ke-7, ke-8, atau selanjutnya dengan cepat.',
    ],
    demoNumbers: [3, 6, 7],
    relatedLessonId: 'pola-warna-bentuk' as const,
  },
  page77: {
    pageNumber: 77,
    chapter: 'bab-2' as const,
    title: 'Hal. 77 — 1. Pola Gambar Membesar & Mengecil (Aktivitas 2.1)',
    sectionLabel: 'Mengamati Perubahan Ukuran Kubus & Segitiga',
    imagePath: '/assets/aistudio/1000542658_f0fbf897.jpg',
    explanation:
      'Halaman 77 memperkenalkan Pola Gambar Membesar dan Mengecil melalui Aktivitas Mandiri 2.1: deretan 5 kubus hijau yang semakin besar serta deretan 5 segitiga oranye yang semakin kecil.',
    keyPoints: [
      'Pola pertama (kubus hijau): tersusun dari ukuran paling kecil hingga paling besar -> disebut pola gambar membesar.',
      'Pola kedua (segitiga oranye): tersusun dari ukuran paling besar hingga paling kecil -> disebut pola gambar mengecil.',
      'Perubahan ukuran yang teratur dari kiri ke kanan menjadi aturan utama pola ukuran.',
    ],
    demoNumbers: [3, 4, 5],
    relatedLessonId: 'pola-membesar-mengecil' as const,
  },
  page78: {
    pageNumber: 78,
    chapter: 'bab-2' as const,
    title: 'Hal. 78 — Contoh Soal 2.1: Menyusun Tabung Membesar',
    sectionLabel: 'Definisi Pola Ukuran & Susunan Tabung Ungu',
    imagePath: '/assets/aistudio/1000542659_0c6b58d9.jpg',
    explanation:
      'Halaman 78 merangkum pengertian pola gambar membesar dan mengecil, lalu menyajikan Contoh Soal 2.1 untuk mengurutkan 5 gambar tabung ungu acak menjadi pola susunan membesar.',
    keyPoints: [
      'Pola gambar membesar menyusun gambar dari ukuran paling kecil menuju ukuran paling besar secara bertahap.',
      'Pola gambar mengecil menyusun gambar dari ukuran paling besar menuju ukuran paling kecil secara bertahap.',
      'Contoh Soal 2.1: 5 tabung ungu acak diurutkan dari tabung paling ramping/kecil di kiri sampai tabung paling besar di kanan.',
    ],
    demoNumbers: [1, 2, 3, 4, 5],
    relatedLessonId: 'pola-membesar-mengecil' as const,
  },
  page79: {
    pageNumber: 79,
    chapter: 'bab-2' as const,
    title: 'Hal. 79 — Susunan Mengecil & 2. Pola Bertambah/Berkurang',
    sectionLabel: 'Lanjutan Contoh 2.1 & Aktivitas Mandiri 2.2',
    imagePath: '/assets/aistudio/1000542660_a77ffdb0.jpg',
    explanation:
      'Halaman 79 menuntaskan Contoh Soal 2.1 (pola tabung mengecil), lalu membuka bagian 2 Pola Gambar Bertambah dan Berkurang melalui Aktivitas Mandiri 2.2 dengan gambar skuter, kereta, mobil, dan bus.',
    keyPoints: [
      'Aktivitas 2.2 No. 1: Pola A skuter hijau (1, 2, 3, 4) bertambah +1 setiap langkah; Pola B kereta merah (4, 3, 2, 1) berkurang −1.',
      'Aktivitas 2.2 No. 2 Pola A mobil oranye: 2, 4, ... -> bertambah +2 sehingga kelompok berikutnya berisi 6 mobil.',
      'Aktivitas 2.2 No. 2 Pola B bus biru: 3, 6, ... -> bertambah +3 sehingga kelompok berikutnya berisi 9 bus.',
    ],
    demoNumbers: [1, 2, 3, 4, 6, 9],
    relatedLessonId: 'pola-bertambah-berkurang' as const,
  },
  page80: {
    pageNumber: 80,
    chapter: 'bab-2' as const,
    title: 'Hal. 80 — Contoh Soal 2.2: Pola Topi (+3) & Telur (−3)',
    sectionLabel: 'Menghitung Selisih Tetap pada Pola Jumlah Gambar',
    imagePath: '/assets/aistudio/1000542661_5e28d0b4.jpg',
    explanation:
      'Halaman 80 menyimpulkan cara mengenali pola bertambah dan berkurang lalu memberi Contoh Soal 2.2: pola topi bertambah 3 (2, 5, 8, 11, ...) dan pola telur berkurang 3 (15, 12, 9, 6, ...).',
    keyPoints: [
      'Pola bertambah memiliki selisih penambahan tetap; pola berkurang memiliki selisih pengurangan tetap.',
      'Contoh 2.2 No. 1 (Topi): 2, 5, 8, 11 -> selalu bertambah 3, sehingga kelompok ke-5 berisi 11 + 3 = 14 topi.',
      'Contoh 2.2 No. 2 (Telur): 15, 12, 9, 6 -> selalu berkurang 3 di setiap kelompok berikutnya.',
    ],
    demoNumbers: [2, 5, 8, 11, 14, 15, 12, 9, 6],
    relatedLessonId: 'pola-bertambah-berkurang' as const,
  },
  page81: {
    pageNumber: 81,
    chapter: 'bab-2' as const,
    title: 'Hal. 81 — Penyelesaian Telur & Berpikir Kritis Kotak Oranye-Hijau',
    sectionLabel: 'Penalaran Kritis Pola Grid Persegi (1×1 hingga 4×4)',
    imagePath: '/assets/aistudio/1000542664_4a1f42a0.jpg',
    explanation:
      'Halaman 81 menuntaskan Contoh Soal 2.2 No. 2 (6 − 3 = 3 telur) serta menyajikan tantangan Ayo, Berpikir Kritis tentang pola susunan kotak oranye dan kotak hijau pada persegi 1×1, 2×2, dan 3×3.',
    keyPoints: [
      'Lanjutan Contoh 2.2 No. 2: Karena berkurang 3 dari 6 telur, kelompok kelima berisi 6 − 3 = 3 telur.',
      'Ayo, Berpikir Kritis: Gambar 1 (1 oranye, 0 hijau), Gambar 2 (1 oranye, 3 hijau), Gambar 3 (4 oranye, 5 hijau).',
      'Aturan persegi n×n: kotak hijau di pinggir selalu bertambah +2 (0, 3, 5, 7) dan kotak oranye di dalam mengikuti (n−1)² -> Gambar 4 (4×4) punya 9 kotak oranye dan 7 kotak hijau!',
    ],
    demoNumbers: [3, 4, 5, 7, 9, 16],
    relatedLessonId: 'pola-bertambah-berkurang' as const,
  },
  page82: {
    pageNumber: 82,
    chapter: 'bab-2' as const,
    title: 'Hal. 82 — Latihan 2.1: Pola Bentuk, Warna, Jeruk, Bola & Mangga',
    sectionLabel: 'Latihan Lengkap Pola Gambar Berulang & Bertambah/Berkurang',
    imagePath: '/assets/aistudio/1000542665_3b08420a.jpg',
    explanation:
      'Halaman 82 memuat Latihan 2.1 nomor 1–3: melanjutkan pola trapesium-segilima dan warna jajargenjang, menentukan banyak jeruk (+3) dan bola (+4), serta melengkapi kotak kosong pada pola mangga (−1).',
    keyPoints: [
      'No. 1a: Trapesium hijau, Segilima oranye, Segilima oranye (berulang) -> selanjutnya Trapesium hijau. No. 1b: Merah, Ungu, Biru, Merah, Ungu -> selanjutnya Biru.',
      'No. 2a (Jeruk): 1, 4, 7, 10 (+3) -> kumpulan ke-5 = 13 jeruk. No. 2b (Bola): 3, ..., 11, 15 (+4) -> kotak kosong = 7 bola.',
      'No. 3 (Mangga): ..., 9, 8, ... (berkurang −1) -> kotak pertama berisi 10 mangga dan kotak keempat berisi 7 mangga.',
    ],
    demoNumbers: [1, 4, 7, 10, 13, 3, 11, 15, 9, 8],
    relatedLessonId: 'pola-bertambah-berkurang' as const,
  },
  page83: {
    pageNumber: 83,
    chapter: 'bab-2' as const,
    title: 'Hal. 83 — Soal Semangka (−2) & Asesmen 2.1 Kotak Warna Biru',
    sectionLabel: 'Latihan 2.1 No. 4 & Evaluasi Asesmen 2.1',
    imagePath: '/assets/aistudio/photo_448180ac.jpg',
    explanation:
      'Halaman 83 menutup Latihan 2.1 dengan pola semangka berkurang 2 (18, 16, 14, ... -> ke-5 adalah 10) serta menyajikan Asesmen 2.1 tentang pola kotak 2×2 berwarna biru yang berkurang 1 bagian tiap langkah.',
    keyPoints: [
      'Latihan 2.1 No. 4 (Semangka): 18, 16, 14 (selisih −2) -> kumpulan ke-4 = 12, kumpulan ke-5 = 10 semangka.',
      'Asesmen 2.1: Kotak a = 4 bagian biru (paling banyak), Kotak b = 3 biru, Kotak c = 2 biru, Kotak d = 1 biru.',
      'Pola Asesmen 2.1 adalah pola berkurang 1 bagian warna biru pada setiap kotak berikutnya (4 -> 3 -> 2 -> 1).',
    ],
    demoNumbers: [18, 16, 14, 12, 10, 4, 3, 2, 1],
    relatedLessonId: 'pola-bertambah-berkurang' as const,
  },
  page84: {
    pageNumber: 84,
    chapter: 'bab-2' as const,
    title: 'Hal. 84 — Subbab B: Pola Bilangan (Gambar 2.2 & Tabel 2.0)',
    sectionLabel: 'Tugas Anto: Pola Selisih +4 (1, 5, 9, 13, 17)',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.58_PM__1__57f6332a.jpeg',
    explanation:
      'Halaman 84 membuka Subbab B tentang Pola Bilangan lewat cerita tugas Matematika Anto (1, 5, 9, 13, ... dan 3, 6, 9, 12, ...). Gambar 2.2 dan Tabel 2.0 memperlihatkan bahwa setiap langkah pada pola (a) selalu bertambah +4 sehingga bilangan kelima adalah 17.',
    keyPoints: [
      'Pola bilangan (a): 1, 5, 9, 13, ... memiliki selisih tetap +4 di setiap lompatan.',
      'Tabel 2.0: Urutan ke-1 = 1, ke-2 = 1 + 4 = 5, ke-3 = 5 + 4 = 9, ke-4 = 9 + 4 = 13, ke-5 = 13 + 4 = 17.',
      'Jika diuraikan dari awal: 1 + 4 + 4 + 4 + 4 = 17.',
    ],
    demoNumbers: [1, 5, 9, 13, 17],
    relatedLessonId: 'pola-bilangan-membesar-mengecil' as const,
  },
  page85: {
    pageNumber: 85,
    chapter: 'bab-2' as const,
    title: 'Hal. 85 — Aktivitas Kelompok 2.2 & Contoh Soal 2.3',
    sectionLabel: 'Pola +3 (3, 6, 9, 12, 15) & Pengertian Pola Bilangan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.58_PM_5dbf694d.jpeg',
    explanation:
      'Halaman 85 memuat Aktivitas Kelompok 2.2 untuk menyelesaikan pola 3, 6, 9, 12, ... (selisih +3, urutan ke-7 bernilai 21), merumuskan pengertian pola bilangan, lalu memulai Contoh Soal 2.3 (2, 7, 12, 17, ...).',
    keyPoints: [
      'Aktivitas Kelompok 2.2: pola 3, 6, 9, 12, 15 memiliki selisih +3; urutan ke-6 = 18 dan urutan ke-7 = 21.',
      'Pola bilangan adalah susunan angka-angka yang membentuk pola tertentu secara teratur.',
      'Contoh Soal 2.3: pada 2, 7, 12, 17, ..., beda antara dua bilangan berdekatan adalah 7 − 2 = 5, 12 − 7 = 5, 17 − 12 = 5.',
    ],
    demoNumbers: [3, 6, 9, 12, 15, 21, 2, 7, 17],
    relatedLessonId: 'pola-bilangan-membesar-mengecil' as const,
  },
  page86: {
    pageNumber: 86,
    chapter: 'bab-2' as const,
    title: 'Hal. 86 — Pola Bilangan Membesar (+5) & Mengecil (−6)',
    sectionLabel: 'Lanjutan Contoh 2.3 & Contoh Soal 2.4',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.57_PM_040ffe8a.jpeg',
    explanation:
      'Halaman 86 menuntaskan Contoh Soal 2.3 (2, 7, 12, 17, 22) sebagai Pola Bilangan Membesar, lalu menjelaskan Contoh Soal 2.4 (54, 48, 42, 36, ...) yang setiap langkahnya dikurangi 6 menjadi 30.',
    keyPoints: [
      'Pola bilangan membesar: semakin ke kanan nilainya semakin besar (2, 7, 12, 17, 22 dengan beda +5).',
      'Contoh Soal 2.4: selisih 54 − 48 = 6, 48 − 42 = 6, 42 − 36 = 6 -> setiap bilangan dikurangi 6 (−6).',
      'Bilangan selanjutnya dari 54, 48, 42, 36 adalah 36 − 6 = 30.',
    ],
    demoNumbers: [2, 7, 12, 17, 22, 54, 48, 42, 36, 30],
    relatedLessonId: 'pola-bilangan-membesar-mengecil' as const,
  },
  page87: {
    pageNumber: 87,
    chapter: 'bab-2' as const,
    title: 'Hal. 87 — Pola Mengecil & Contoh Soal 2.5 Panen Stroberi Amir',
    sectionLabel: 'Aplikasi Pola Bilangan Sehari-hari (+6 kg/hari)',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.56_PM__1__82d3d717.jpeg',
    explanation:
      'Halaman 87 mendefinisikan Pola Bilangan Mengecil dan menyajikan Contoh Soal 2.5 tentang Amir dan ibunya yang memanen stroberi selama 7 hari berturut-turut mulai dari 10 kg, 16 kg, 22 kg (+6 kg setiap hari) hingga 46 kg di hari ketujuh.',
    keyPoints: [
      'Pola bilangan mengecil: bilangan setelahnya selalu lebih kecil daripada bilangan sebelumnya.',
      'Contoh Soal 2.5 (Stroberi Amir): 10, 16, 22 -> selisih tetap +6 kg setiap hari.',
      'Tabel 7 hari panen: Hari 1 = 10, Hari 2 = 16, Hari 3 = 22, Hari 4 = 28, Hari 5 = 34, Hari 6 = 40, Hari 7 = 46 kg.',
    ],
    demoNumbers: [10, 16, 22, 28, 34, 40, 46],
    relatedLessonId: 'pola-bilangan-membesar-mengecil' as const,
  },
  page88: {
    pageNumber: 88,
    chapter: 'bab-2' as const,
    title: 'Hal. 88 — Smart MATIKA (Genap & Ganjil) & Ruang Bermain',
    sectionLabel: 'Bilangan Asli, Genap, Ganjil & Lompat Pola Bilangan',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.56_PM_37a8d6bf.jpeg',
    explanation:
      'Halaman 88 menghadirkan kotak Smart MATIKA tentang bilangan asli, pola bilangan genap (kelipatan 2), dan pola bilangan ganjil, diikuti pesan Penguatan Profil Lulusan (Kesehatan) serta Ruang Bermain "Permainan Lompat Pola Bilangan".',
    keyPoints: [
      'Bilangan asli dimulai dari 1, 2, 3, 4, 5, ...',
      'Pola bilangan genap adalah bilangan asli yang habis dibagi 2 (kelipatan 2): 2, 4, 6, 8, ...; sedangkan pola bilangan ganjil tidak habis dibagi 2: 1, 3, 5, 7, ...',
      'Ruang Bermain — Permainan Lompat Pola Bilangan: contoh kartu lompat 2, 4, 6, ... (8) dan 5, 10, 15, ... (20).',
    ],
    demoNumbers: [2, 4, 6, 8, 1, 3, 5, 7, 10, 15, 20],
    relatedLessonId: 'pola-bilangan-genap-ganjil' as const,
  },
  page101: {
    pageNumber: 101,
    chapter: 'bab-3' as const,
    title: 'Hal. 101 — Bab 3: Operasi Hitung Penjumlahan & Pengurangan',
    sectionLabel: 'Subbab A.1 · Pengantar Penjumlahan Hingga 1.000',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.55_PM_73cc240e.jpeg',
    imageRotation: -90 as const,
    explanation:
      'Halaman 101 membuka Bab 3 tentang Operasi Hitung Penjumlahan dan Pengurangan Bilangan Cacah hingga 1.000. Cerita pembuka mengajak siswa mengamati rak buku besar dan rak buku kecil di perpustakaan sekolah.',
    keyPoints: [
      'Setelah menguasai operasi hitung sampai 100 di Bab 1, pada Bab 3 kita berhitung hingga 1.000 (bilangan tiga angka).',
      'Bagian 1 membahas Operasi Hitung Penjumlahan Bilangan melalui cerita perpustakaan sekolah.',
      'Rak besar mampu menampung lebih banyak koleksi buku dibandingkan rak kecil — lanjutkan ke Hal. 102 untuk melihat jumlah bukunya.',
    ],
    demoNumbers: [534, 245, 779, 1000],
    relatedLessonId: 'penjumlahan-ratusan' as const,
  },
  page102: {
    pageNumber: 102,
    chapter: 'bab-3' as const,
    title: 'Hal. 102 — Gambar 3.1 Perpustakaan (534 + 245 = 779)',
    sectionLabel: 'Penjumlahan 3 Angka Susun Panjang & Susun Pendek',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.54_PM__1__c244ac7f.jpeg',
    explanation:
      'Halaman 102 melanjutkan cerita Gambar 3.1: rak besar berisi 534 buku dan rak kecil berisi 245 buku. Total 779 buku dihitung menggunakan dua cara: penjumlahan bersusun panjang dan penjumlahan bersusun pendek.',
    keyPoints: [
      'Kalimat penjumlahan dilambangkan tanda (+): 534 + 245.',
      'Bersusun panjang: (500 + 200) + (30 + 40) + (4 + 5) = 700 + 70 + 9 = 779.',
      'Bersusun pendek: jumlahkan dari kanan — satuan (4 + 5 = 9), puluhan (3 + 4 = 7), ratusan (5 + 2 = 7) -> 779 buku.',
    ],
    demoNumbers: [534, 245, 779],
    relatedLessonId: 'penjumlahan-ratusan' as const,
  },
  page103: {
    pageNumber: 103,
    chapter: 'bab-3' as const,
    title: 'Hal. 103 — Aktivitas Kelompok 3.1: Menyusun & Menjumlahkan 3 Angka',
    sectionLabel: 'Nilai Tempat Ratusan, Puluhan, Satuan & Profil Komunikasi',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.54_PM_2de21c06.jpeg',
    explanation:
      'Halaman 103 memuat Aktivitas Kelompok 3.1 untuk membentuk bilangan tiga angka secara acak ke dalam tabel Ratusan, Puluhan, dan Satuan lalu mendiskusikan mengapa posisinya tidak boleh tertukar saat menjumlahkan.',
    keyPoints: [
      'Susunan ratusan, puluhan, dan satuan tidak boleh tertukar karena setiap kolom memiliki nilai yang berbeda (×100, ×10, ×1).',
      'Jika angka ratusan dan satuan ditukar, besar bilangan ikut berubah drastis (misal 325 menjadi 523).',
      'Saat menjumlahkan bilangan tiga angka, pastikan setiap kolom nilai tempat lurus sejajar sebelum dihitung.',
    ],
    demoNumbers: [325, 523, 412, 125],
    relatedLessonId: 'penjumlahan-ratusan' as const,
  },
  page104: {
    pageNumber: 104,
    chapter: 'bab-3' as const,
    title: 'Hal. 104 — Contoh 3.1 (Cara Samping) & Contoh 3.2 (Menyimpan 2 Kali)',
    sectionLabel: '543 + 224 = 767 & 294 + 327 = 621',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.53_PM__1__cef698b9.jpeg',
    explanation:
      'Halaman 104 mengajarkan cara langsung ke samping pada Contoh Soal 3.1 (543 + 224 = 767), pertanyaan Ayo Berpikir Kritis tentang sifat komutatif (224 + 543), serta Contoh Soal 3.2 (294 + 327 = 621) dengan menyimpan dua kali.',
    keyPoints: [
      'Contoh 3.1 (Cara Samping): Langkah 1 satuan (3 + 4 = 7), Langkah 2 puluhan (4 + 2 = 6), Langkah 3 ratusan (5 + 2 = 7) -> 767.',
      'Ayo, Berpikir Kritis: 224 + 543 hasilnya tetap sama (767) berkat Sifat Komutatif (pertukaran) pada penjumlahan.',
      'Contoh 3.2 (Menyimpan 2 Kali): 294 + 327 = 500 + 110 + 11 = (500 + 100) + (10 + 10) + 1 = 621 (menggunakan sifat asosiatif).',
    ],
    demoNumbers: [543, 224, 767, 294, 327, 621],
    relatedLessonId: 'penjumlahan-ratusan' as const,
  },
  page105: {
    pageNumber: 105,
    chapter: 'bab-3' as const,
    title: 'Hal. 105 — Susun Pendek 294 + 327 & 2. Pengurangan Sawah (750 − 240)',
    sectionLabel: 'Gambar 3.2 Mengukur Luas Sawah · Bersusun Panjang',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.53_PM_1b4660b7.jpeg',
    explanation:
      'Halaman 105 menuntaskan Cara Bersusun Pendek 294 + 327 = 621 (dengan dua kali simpanan +1), lalu membuka bagian 2 Operasi Hitung Pengurangan Bilangan Cacah lewat Gambar 3.2 petani yang memiliki sawah 750 m² dan menjual 240 m².',
    keyPoints: [
      'Susun pendek 294 + 327: 4 + 7 = 11 (tulis 1, simpan 1), 1 + 9 + 2 = 12 (tulis 2, simpan 1), 1 + 2 + 3 = 6 -> 621.',
      'Cerita Gambar 3.2: Luas sawah 750 m² dijual 240 m², sisa luas sawah dihitung dengan 750 − 240.',
      'Bersusun panjang: (700 − 200) + (50 − 40) + (0 − 0) = 500 + 10 + 0 = 510 m² (menggunakan sifat identitas + 0).',
    ],
    demoNumbers: [294, 327, 621, 750, 240, 510],
    relatedLessonId: 'pengurangan-ratusan' as const,
  },
  page106: {
    pageNumber: 106,
    chapter: 'bab-3' as const,
    title: 'Hal. 106 — Susun Pendek 750 − 240 & Aktivitas Mandiri 3.1',
    sectionLabel: 'Kerja Bakti Sekolah: 336 Gelas Air − 215 Gelas',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.52_PM__1__4ac054de.jpeg',
    explanation:
      'Halaman 106 menampilkan Cara Bersusun Pendek 750 − 240 = 510 serta Aktivitas Mandiri 3.1 tentang panitia kerja bakti sekolah yang menyiapkan 336 gelas air minum dan membagikan 215 gelas, sehingga tersisa 121 gelas.',
    keyPoints: [
      'Susun pendek 750 − 240: 0 − 0 = 0, 5 − 4 = 1, 7 − 2 = 5 -> tersisa 510 m².',
      'Aktivitas Mandiri 3.1: air disiapkan = 336 gelas, sudah dibagikan = 215 gelas, operasi yang tepat adalah pengurangan.',
      'Kalimat matematikanya 336 − 215 = 121 gelas air minum yang masih tersisa.',
    ],
    demoNumbers: [750, 240, 510, 336, 215, 121],
    relatedLessonId: 'pengurangan-ratusan' as const,
  },
  page107: {
    pageNumber: 107,
    chapter: 'bab-3' as const,
    title: 'Hal. 107 — Contoh 3.3 (512 − 387) & 3. Nilai Belum Diketahui',
    sectionLabel: 'Pengurangan Meminjam Dua Kali & Kalimat Matematika',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.52_PM_9df49d84.jpeg',
    explanation:
      'Halaman 107 menjelaskan Contoh Soal 3.3 (512 − 387 = 125) dengan mengurai 512 menjadi 400 + 100 + 12 menggunakan sifat asosiatif, lalu membuka bagian 3 Menentukan Nilai yang Belum Diketahui dalam Kalimat Matematika.',
    keyPoints: [
      'Contoh 3.3: 512 = 500 + 10 + 2 = (400 + 100) + 10 + 2 = 400 + 100 + (10 + 2) = 400 + 100 + 12.',
      'Lanjutkan susun panjang: (400 − 300) + (100 − 80) + (12 − 7) = 100 + 20 + 5 = 125.',
      'Bagian 3: nilai belum diketahui bisa ditulis dengan kotak (□), garis (___), atau titik-titik (...) seperti 57 + ... = 88, □ − 187 = 112, dan 125 − ___ = 100.',
    ],
    demoNumbers: [512, 387, 125, 57, 88, 187, 112, 100],
    relatedLessonId: 'pengurangan-ratusan' as const,
  },
  page108: {
    pageNumber: 108,
    chapter: 'bab-3' as const,
    title: 'Hal. 108 — Pembahasan 57 + ... = 88 & □ − 187 = 112',
    sectionLabel: 'Operasi Kebalikan & Ayo Berpikir Kritis Posisi Kotak',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.51_PM__1__d4b96b9d.jpeg',
    explanation:
      'Halaman 108 membahas cara menemukan nilai yang hilang pada penjumlahan (57 + ... = 88 -> 31) dan pengurangan dengan kotak di depan (□ − 187 = 112 -> 299), disertai dua tantangan Ayo, Berpikir Kritis tentang sifat komutatif.',
    keyPoints: [
      'Soal (a) 57 + ... = 88 -> hitung 88 − 57 = 31. Jika dibalik menjadi ... + 57 = 88, hasilnya TETAP 31 (karena penjumlahan bersifat komutatif!).',
      'Soal (b) □ − 187 = 112 -> karena dikurangi 187 bersisa 112, maka □ = 112 + 187 = 299.',
      'Ayo, Berpikir Kritis: jika dibalik menjadi 187 − □ = 112, hasilnya TIDAK sama dengan 299 (pengurangan tidak komutatif), melainkan 187 − 112 = 75!',
    ],
    demoNumbers: [57, 88, 31, 187, 112, 299, 75],
    relatedLessonId: 'nilai-hilang-ratusan' as const,
  },
  page109: {
    pageNumber: 109,
    chapter: 'bab-3' as const,
    title: 'Hal. 109 — Pembahasan 125 − ___ = 100 & Aktivitas Mandiri 3.2',
    sectionLabel: 'Karet Gelang Fatma & Parkiran Sepeda Motor',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.35.51_PM_093e30c7.jpeg',
    explanation:
      'Halaman 109 membahas 125 − ___ = 100 (jawaban 25), tantangan Berpikir Kritis ___ − 125 = 100 (jawaban 225), serta Aktivitas Mandiri 3.2 berisi 2 soal cerita: karet gelang Fatma dan sepeda motor di parkiran.',
    keyPoints: [
      'Soal (c) 125 − ___ = 100 -> hitung 125 − 100 = 25. Jika dibalik ___ − 125 = 100, jawabannya berbeda yaitu 100 + 125 = 225!',
      'Aktivitas Mandiri 3.2a (Fatma): punya 85 karet gelang, ditambah kotak baru menjadi 185 -> 85 + ... = 185 -> 185 − 85 = 100 karet gelang.',
      'Aktivitas Mandiri 3.2b (Parkiran): ada 95 motor, beberapa keluar hingga tersisa 42 motor -> 95 − ... = 42 -> 95 − 42 = 53 motor keluar.',
    ],
    demoNumbers: [125, 100, 25, 225, 85, 185, 95, 42, 53],
    relatedLessonId: 'nilai-hilang-ratusan' as const,
  },
};

export const TEXTBOOK_PAGES = {
  ...BAB1_EXISTING_PAGES,
  ...NEW_TEXTBOOK_PAGES,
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
  TEXTBOOK_PAGES.page58,
  TEXTBOOK_PAGES.page59,
  TEXTBOOK_PAGES.page75,
  TEXTBOOK_PAGES.page76,
  TEXTBOOK_PAGES.page77,
  TEXTBOOK_PAGES.page78,
  TEXTBOOK_PAGES.page79,
  TEXTBOOK_PAGES.page80,
  TEXTBOOK_PAGES.page81,
  TEXTBOOK_PAGES.page82,
  TEXTBOOK_PAGES.page83,
  TEXTBOOK_PAGES.page84,
  TEXTBOOK_PAGES.page85,
  TEXTBOOK_PAGES.page86,
  TEXTBOOK_PAGES.page87,
  TEXTBOOK_PAGES.page88,
  TEXTBOOK_PAGES.page101,
  TEXTBOOK_PAGES.page102,
  TEXTBOOK_PAGES.page103,
  TEXTBOOK_PAGES.page104,
  TEXTBOOK_PAGES.page105,
  TEXTBOOK_PAGES.page106,
  TEXTBOOK_PAGES.page107,
  TEXTBOOK_PAGES.page108,
  TEXTBOOK_PAGES.page109,
];

const BAB1_EXISTING_LESSONS: Array<Omit<LessonDefinition, 'chapter'>> = [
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

const NEW_LESSONS: LessonDefinition[] = [
  {
    id: 'kalimat-matematika-hilang',
    chapter: 'bab-1',
    order: 13,
    code: 'Pelajaran 13',
    pageRangeLabel: 'Hal. 58–59',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Ditambahkan dari Hal. 58–59 (Cerita Pensil Warna Kakak & Amir 28 + ... = 39)',
    },
    title: 'Mengisi Nilai yang Belum Diketahui',
    shortTitle: 'Nilai yang Hilang',
    summary:
      'Menemukan angka yang belum diketahui dalam kalimat matematika penjumlahan & pengurangan lewat cerita 28 + ... = 39 milik Kakak dan Amir.',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page58, TEXTBOOK_PAGES.page59],
    slides: [
      {
        id: 'pensil-kakak-amir',
        title: 'Gambar 1.10: Pensil Warna Kakak & Amir (Hal. 58 – 59)',
        storyTitle: '28 + ... = 39, berapa isi kotak Amir?',
        storyBody:
          'Di dalam loker sudah ada 28 pensil warna. Amir memasukkan 1 kotak pensil warna baru sehingga totalnya menjadi 39 pensil warna. Untuk mencari isi kotak Amir (28 + ... = 39), kita gunakan kebalikannya: 39 − 28 = 11!',
        highlightNumbers: [28, 11, 39],
        keyTakeaway: 'Jika A + ... = C, cari angka yang hilang dengan pengurangan: C − A.',
        interactiveDemoNumber: 39,
      },
      {
        id: 'buktikan-kalimat-matematika',
        title: 'Ayo, Berpikir Kritis: Membuktikan Jawaban (Hal. 59)',
        storyTitle: 'Cek Ulang dengan Bersusun Panjang & Pendek',
        storyBody:
          'Setelah menemukan angka 11, buktikan kembali bahwa 28 + 11 = 39! Dengan susun panjang: (20 + 10) + (8 + 1) = 30 + 9 = 39. Trik yang sama berlaku pada pengurangan: jika 45 − ... = 22, maka angka yang hilang adalah 45 − 22 = 23.',
        highlightNumbers: [28, 11, 39, 45, 22, 23],
        keyTakeaway: 'Selalu masukkan kembali angka temuanmu ke kalimat matematika awal untuk memastikan kebenarannya!',
        interactiveDemoNumber: 28,
      },
    ],
    parentHomeTip:
      'Mainkan tebak kotak rahasia di rumah: "Bunda punya 15 permen, lalu ditambah sekotak lagi jadi 27 permen. Berapa isi kotaknya?" agar anak lancar memakai operasi kebalikan.',
  },
  {
    id: 'pola-warna-bentuk',
    chapter: 'bab-2',
    order: 14,
    code: 'Pelajaran 14',
    pageRangeLabel: 'Hal. 75–76, 82',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Bab 2 Baru dari Hal. 75–76 & 82 (Gambar 2.1, Aktivitas 2.1 & Latihan 2.1)',
    },
    title: 'Pola Warna & Pola Bentuk',
    shortTitle: 'Pola Warna & Bentuk',
    summary:
      'Mengenali aturan susunan berulang pada pola warna dan pola bentuk dari Gambar 2.1, Aktivitas Kelompok 2.1, hingga Latihan 2.1.',
    estimatedMinutes: 7,
    textbookPages: [TEXTBOOK_PAGES.page75, TEXTBOOK_PAGES.page76, TEXTBOOK_PAGES.page82],
    slides: [
      {
        id: 'gambar-2-1-warna-bentuk',
        title: 'Gambar 2.1: Pola Warna & Pola Bentuk (Hal. 75)',
        storyTitle: 'Apa itu Pola Gambar?',
        storyBody:
          'Pola gambar adalah susunan benda, gambar, atau warna yang berulang atau berubah mengikuti aturan tertentu. Pada Gambar 2.1a, warna lingkaran berulang Biru – Merah – Kuning. Pada Gambar 2.1b, bentuk berulang 2 Bintang segi-6 oranye lalu 1 Bintang segi-5 merah muda.',
        highlightNumbers: [3, 6],
        keyTakeaway: 'Temukan dulu 1 kelompok inti yang selalu diulang dari kiri ke kanan.',
        patternPresetId: 'warna-lingkaran',
      },
      {
        id: 'aktivitas-2-1-gabungan',
        title: 'Aktivitas 2.1 & Latihan 2.1: Pola Gabungan (Hal. 76 & 82)',
        storyTitle: 'Segitiga Biru – Segitiga Merah Muda – Lingkaran Kuning',
        storyBody:
          'Pada Aktivitas 2.1, bentuk dan warna berulang setiap 3 langkah: Segitiga biru, Segitiga merah muda, Lingkaran kuning. Di Latihan 2.1 No. 1a, pola Trapesium hijau diikuti 2 Segilima oranye selalu berulang!',
        highlightNumbers: [3, 6, 7],
        keyTakeaway: 'Periksa bentuk sekaligus warnanya saat melanjutkan pola berulang.',
        patternPresetId: 'segitiga-lingkaran',
      },
    ],
    parentHomeTip:
      'Susun sendok-garpu atau lego warna-warni bersama anak membentuk pola A-B-C atau A-A-B, lalu minta anak menebak 2 benda berikutnya.',
  },
  {
    id: 'pola-membesar-mengecil',
    chapter: 'bab-2',
    order: 15,
    code: 'Pelajaran 15',
    pageRangeLabel: 'Hal. 77–79',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Bab 2 Baru dari Hal. 77–79 (Aktivitas Mandiri 2.1 & Contoh Soal 2.1 Tabung)',
    },
    title: 'Pola Gambar Membesar & Mengecil',
    shortTitle: 'Pola Membesar-Mengecil',
    summary:
      'Membedakan dan menyusun pola gambar yang ukurannya makin besar atau makin kecil dari kubus hijau, segitiga oranye, dan tabung ungu.',
    estimatedMinutes: 6,
    textbookPages: [TEXTBOOK_PAGES.page77, TEXTBOOK_PAGES.page78, TEXTBOOK_PAGES.page79],
    slides: [
      {
        id: 'aktivitas-2-1-kubus-segitiga',
        title: 'Aktivitas Mandiri 2.1: Kubus & Segitiga (Hal. 77)',
        storyTitle: 'Membesar vs Mengecil',
        storyBody:
          'Lihat perubahan ukuran dari kiri ke kanan! Deretan kubus hijau bergerak dari kecil ke besar sehingga disebut Pola Gambar Membesar. Sebaliknya, deretan segitiga oranye bergerak dari besar ke kecil sehingga disebut Pola Gambar Mengecil.',
        highlightNumbers: [1, 2, 3, 4, 5],
        keyTakeaway: 'Selalu baca arah perubahan ukuran dari kiri ke kanan: kecil -> besar (membesar), besar -> kecil (mengecil).',
        patternPresetId: 'kubus-membesar',
      },
      {
        id: 'contoh-2-1-tabung',
        title: 'Contoh Soal 2.1: Menyusun 5 Tabung Ungu (Hal. 78 – 79)',
        storyTitle: 'Mengurutkan Gambar Acak Sesuai Ukuran',
        storyBody:
          'Jika diberikan 5 tabung ungu dengan ukuran acak, kita bisa menyusunnya menjadi dua pola berbeda: Pola Susunan Membesar (mulai dari tabung terkecil di kiri) atau Pola Susunan Mengecil (mulai dari tabung terbesar di kiri).',
        highlightNumbers: [5],
        keyTakeaway: 'Bandingkan tinggi dan lebar gambar satu per satu agar urutan ukurannya rapi dan tidak tertukar.',
        patternPresetId: 'tabung-susun',
      },
    ],
    parentHomeTip:
      'Ajak anak mengurutkan 4–5 gelas, buku, atau botol minum dari yang paling kecil ke terbesar (pola membesar), lalu balik arahnya menjadi pola mengecil.',
  },
  {
    id: 'pola-bertambah-berkurang',
    chapter: 'bab-2',
    order: 16,
    code: 'Pelajaran 16',
    pageRangeLabel: 'Hal. 75, 79–83',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Bab 2 Baru dari Hal. 75 & 79–83 (Aktivitas 2.2, Contoh 2.2, Latihan 2.1 & Asesmen 2.1)',
    },
    title: 'Pola Gambar Bertambah & Berkurang',
    shortTitle: 'Pola Tambah & Kurang',
    summary:
      'Menghitung selisih tetap pada kumpulan gambar krayon, skuter, topi, telur, jeruk, bola, mangga, semangka, hingga Asesmen 2.1 kotak biru.',
    estimatedMinutes: 8,
    textbookPages: [
      TEXTBOOK_PAGES.page75,
      TEXTBOOK_PAGES.page79,
      TEXTBOOK_PAGES.page80,
      TEXTBOOK_PAGES.page81,
      TEXTBOOK_PAGES.page82,
      TEXTBOOK_PAGES.page83,
    ],
    slides: [
      {
        id: 'contoh-2-2-topi-bertambah',
        title: 'Aktivitas 2.2 & Contoh 2.2: Pola Bertambah (Hal. 79 – 80)',
        storyTitle: 'Skuter (+1), Mobil (+2), Bus (+3), dan Topi (+3)',
        storyBody:
          'Hitung banyak benda pada tiap kelompok! Pada Contoh Soal 2.2, banyak topi adalah 2, 5, 8, 11. Karena setiap langkah selalu bertambah +3 (5 − 2 = 3), kelompok topi ke-5 berisi 11 + 3 = 14 topi!',
        highlightNumbers: [2, 5, 8, 11, 14],
        keyTakeaway: 'Cari selisih antar dua kelompok berdekatan dulu, lalu tambahkan selisih tetap itu untuk kelompok selanjutnya.',
        patternPresetId: 'topi-bertambah',
      },
      {
        id: 'telur-semangka-asesmen',
        title: 'Pola Berkurang: Telur (−3), Semangka (−2) & Asesmen 2.1 (Hal. 80 – 83)',
        storyTitle: 'Menghitung Mundur & Kotak Warna Biru',
        storyBody:
          'Pada pola telur 15, 12, 9, 6, jumlahnya selalu berkurang −3 sehingga berikutnya 6 − 3 = 3 telur. Pada Latihan 2.1 No. 4, semangka berkurang −2 (18, 16, 14, 12, 10). Di Asesmen 2.1, bagian kotak biru berkurang −1 tiap kotak (4 -> 3 -> 2 -> 1)!',
        highlightNumbers: [15, 12, 9, 6, 3, 18, 10],
        keyTakeaway: 'Jika jumlah gambar makin sedikit, kurangkan selisih tetapnya untuk mencari kelompok berikutnya (atau tambahkan bila mencari kotak di sebelah kiri).',
        patternPresetId: 'kotak-asesmen',
      },
    ],
    parentHomeTip:
      'Gunakan kancing atau buah kecil dalam 3 piring (misal 2, 5, 8) lalu tanyakan "Berapa isi piring keempat?" dan minta anak menjelaskan selisih penambahannya.',
  },
  {
    id: 'pola-bilangan-membesar-mengecil',
    chapter: 'bab-2',
    order: 17,
    code: 'Pelajaran 17',
    pageRangeLabel: 'Hal. 84–87',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Subbab B Baru dari Hal. 84–87 (Tugas Anto +4, Aktivitas 2.2 +3, Contoh 2.3–2.5)',
    },
    title: 'Pola Bilangan Membesar & Mengecil',
    shortTitle: 'Pola Bilangan (+/-)',
    summary:
      'Menentukan bilangan selanjutnya dari pola bilangan membesar (+4, +3, +5, +6) dan mengecil (−6) lewat cerita tugas Anto serta panen stroberi Amir.',
    estimatedMinutes: 8,
    textbookPages: [
      TEXTBOOK_PAGES.page84,
      TEXTBOOK_PAGES.page85,
      TEXTBOOK_PAGES.page86,
      TEXTBOOK_PAGES.page87,
    ],
    slides: [
      {
        id: 'tugas-anto-pola-membesar',
        title: 'Gambar 2.2 & Contoh 2.3: Pola Bilangan Membesar (Hal. 84–86)',
        storyTitle: '1, 5, 9, 13 (+4) dan 2, 7, 12, 17 (+5)',
        storyBody:
          'Pola bilangan adalah susunan angka-angka yang membentuk aturan tertentu. Pada tugas Anto 1, 5, 9, 13, setiap angka bertambah +4 sehingga berikutnya 13 + 4 = 17. Pada Contoh Soal 2.3 (2, 7, 12, 17), setiap angka bertambah +5 sehingga berikutnya 22. Karena makin ke kanan makin besar, ini disebut Pola Bilangan Membesar!',
        highlightNumbers: [1, 5, 9, 13, 17, 22],
        keyTakeaway: 'Hitung selisih dua bilangan berdekatan: jika makin besar, tambahkan selisih tetapnya untuk mencari angka berikutnya.',
        patternPresetId: 'pola-angka-plus4',
      },
      {
        id: 'pola-mengecil-dan-stroberi-amir',
        title: 'Contoh 2.4 (−6) & Contoh 2.5 Panen Stroberi Amir (Hal. 86–87)',
        storyTitle: '54, 48, 42, 36, 30 dan Panen 7 Hari',
        storyBody:
          'Pada Contoh 2.4 (54, 48, 42, 36), setiap bilangan berkurang −6 sehingga berikutnya 36 − 6 = 30 (Pola Bilangan Mengecil). Pada Contoh 2.5, Amir dan ibunya memanen stroberi 10 kg, 16 kg, 22 kg (+6 kg setiap hari) sehingga pada hari ke-7 mereka memanen 46 kg stroberi!',
        highlightNumbers: [54, 48, 42, 36, 30, 10, 46],
        keyTakeaway: 'Buat tabel urutan hari/angka agar tidak salah lompat saat mencari urutan ke-5, ke-6, atau ke-7.',
        patternPresetId: 'pola-angka-minus6',
      },
    ],
    parentHomeTip:
      'Latih permainan hitung lompat bersama anak saat di mobil: "Ayo lompat +4 mulai dari 1!" atau "Mundur −6 mulai dari 54!" agar mental aritmetika makin lincah.',
  },
  {
    id: 'pola-bilangan-genap-ganjil',
    chapter: 'bab-2',
    order: 18,
    code: 'Pelajaran 18',
    pageRangeLabel: 'Hal. 88',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Subbab B Baru dari Hal. 88 (Smart MATIKA Genap-Ganjil & Permainan Lompat Pola)',
    },
    title: 'Pola Bilangan Genap, Ganjil & Lompat Pola',
    shortTitle: 'Genap, Ganjil & Lompat',
    summary:
      'Mengenal bilangan asli, pola bilangan genap (kelipatan 2), pola bilangan ganjil, dan tantangan Permainan Lompat Pola Bilangan.',
    estimatedMinutes: 6,
    textbookPages: [TEXTBOOK_PAGES.page88],
    slides: [
      {
        id: 'smart-matika-genap-ganjil',
        title: 'Smart MATIKA: Bilangan Asli, Genap & Ganjil (Hal. 88)',
        storyTitle: 'Habis Dibagi 2 vs Tidak Habis Dibagi 2',
        storyBody:
          'Bilangan asli dimulai dari 1, 2, 3, 4, 5, ... Pola bilangan genap adalah bilangan asli yang habis dibagi 2 (kelipatan 2): 2, 4, 6, 8, 10, ... Sedangkan pola bilangan ganjil tidak habis dibagi 2: 1, 3, 5, 7, 9, ... Keduanya melompat +2 setiap langkah!',
        highlightNumbers: [2, 4, 6, 8, 1, 3, 5, 7],
        keyTakeaway: 'Cek angka satuannya: berakhir 0, 2, 4, 6, 8 berarti Genap; berakhir 1, 3, 5, 7, 9 berarti Ganjil.',
        patternPresetId: 'pola-genap-ganjil',
      },
      {
        id: 'ruang-bermain-lompat-pola',
        title: 'Ruang Bermain: Permainan Lompat Pola Bilangan (Hal. 88)',
        storyTitle: 'Lompat Kartu +2, +5, atau Pola Berkurang',
        storyBody:
          'Pada Ruang Bermain, kartu angka disusun di lantai seperti 2, 4, 6, ... (lompat +2 -> 8) dan 5, 10, 15, ... (lompat +5 -> 20). Kamu juga bisa membuat lintasan lompat mundur seperti 25, 20, 15, 10!',
        highlightNumbers: [2, 4, 6, 8, 5, 10, 15, 20],
        keyTakeaway: 'Tentukan arah (bertambah atau berkurang) dan besar lompatan di kartu pertama sebelum melangkah ke kartu kosong.',
        patternPresetId: 'pola-stroberi-amir',
      },
    ],
    parentHomeTip:
      'Tulis 5 angka pada kertas kecil dan letakkan di lantai rumah sebagai lintasan lompat pola genap (2, 4, 6, 8, 10) atau kelipatan 5 (5, 10, 15, 20, 25).',
  },
  {
    id: 'penjumlahan-ratusan',
    chapter: 'bab-3',
    order: 19,
    code: 'Pelajaran 19',
    pageRangeLabel: 'Hal. 101–105',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Bab 3 Baru dari Hal. 101–105 (Perpustakaan 534 + 245, Cara Samping & Menyimpan 2 Kali 294 + 327)',
    },
    title: 'Penjumlahan Bilangan 3 Angka (Sampai 1.000)',
    shortTitle: 'Tambah Ratusan',
    summary:
      'Menjumlahkan bilangan tiga angka tanpa menyimpan, cara samping, sifat komutatif, hingga menyimpan dua kali (294 + 327 = 621).',
    estimatedMinutes: 8,
    textbookPages: [
      TEXTBOOK_PAGES.page101,
      TEXTBOOK_PAGES.page102,
      TEXTBOOK_PAGES.page103,
      TEXTBOOK_PAGES.page104,
      TEXTBOOK_PAGES.page105,
    ],
    slides: [
      {
        id: 'perpustakaan-534-245',
        title: 'Gambar 3.1 & Contoh 3.1: Penjumlahan 3 Angka (Hal. 101–104)',
        storyTitle: 'Rak Besar 534 Buku + Rak Kecil 245 Buku',
        storyBody:
          'Di perpustakaan sekolah, rak besar berisi 534 buku dan rak kecil berisi 245 buku. Dengan bersusun panjang: (500 + 200) + (30 + 40) + (4 + 5) = 700 + 70 + 9 = 779 buku. Kamu juga bisa memakai cara langsung ke samping seperti 543 + 224 = 767 (dan dibalik 224 + 543 hasilnya tetap sama berkat sifat komutatif)!',
        highlightNumbers: [534, 245, 779, 543, 224, 767],
        keyTakeaway: 'Sejajarkan Ratusan, Puluhan, dan Satuan dengan rapi, lalu selalu mulai menjumlahkan dari Satuan di kanan.',
        interactiveDemoNumber: 779,
      },
      {
        id: 'contoh-3-2-menyimpan-dua-kali',
        title: 'Contoh Soal 3.2: Menyimpan Dua Kali (294 + 327 = 621)',
        storyTitle: 'Simpan 1 ke Puluhan & Simpan 1 ke Ratusan (Hal. 104–105)',
        storyBody:
          'Pada 294 + 327, satuan 4 + 7 = 11 -> tulis 1 di satuan, simpan 1 puluhan! Lalu di kolom puluhan 1 + 9 + 2 = 12 puluhan -> tulis 2 di puluhan, simpan 1 ratusan! Terakhir di kolom ratusan 1 + 2 + 3 = 6 -> hasil akhirnya 621!',
        highlightNumbers: [294, 327, 621],
        keyTakeaway: 'Pada penjumlahan 3 angka, kamu bisa menyimpan satu kali atau dua kali (dari satuan ke puluhan, lalu dari puluhan ke ratusan).',
        interactiveDemoNumber: 621,
      },
    ],
    parentHomeTip:
      'Minta anak menuliskan dua angka "1" simpanan dengan pensil warna di atas kolom puluhan dan ratusan saat melatih soal menyimpan dua kali seperti 294 + 327.',
  },
  {
    id: 'pengurangan-ratusan',
    chapter: 'bab-3',
    order: 20,
    code: 'Pelajaran 20',
    pageRangeLabel: 'Hal. 105–107',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Bab 3 Baru dari Hal. 105–107 (Sawah 750 − 240, Kerja Bakti 336 − 215 & Meminjam 2 Kali 512 − 387)',
    },
    title: 'Pengurangan Bilangan 3 Angka (Sampai 1.000)',
    shortTitle: 'Kurang Ratusan',
    summary:
      'Mengurangkan bilangan tiga angka tanpa meminjam (750 − 240, 336 − 215) hingga teknik mengurai & meminjam dua kali (512 − 387 = 125).',
    estimatedMinutes: 8,
    textbookPages: [
      TEXTBOOK_PAGES.page105,
      TEXTBOOK_PAGES.page106,
      TEXTBOOK_PAGES.page107,
    ],
    slides: [
      {
        id: 'luas-sawah-dan-kerja-bakti',
        title: 'Gambar 3.2 & Aktivitas Mandiri 3.1 (Hal. 105–106)',
        storyTitle: 'Sawah 750 m² − 240 m² dan 336 Gelas − 215 Gelas',
        storyBody:
          'Seorang petani punya sawah 750 m² dan menjual 240 m². Dengan bersusun panjang: (700 − 200) + (50 − 40) + (0 − 0) = 510 m². Saat kerja bakti sekolah, 336 gelas air dibagikan 215 gelas sehingga tersisa 336 − 215 = 121 gelas!',
        highlightNumbers: [750, 240, 510, 336, 215, 121],
        keyTakeaway: 'Jika angka satuan dan puluhan di atas cukup untuk dikurangi, langsung kurangkan tiap kolom dari kanan ke kiri.',
        interactiveDemoNumber: 510,
      },
      {
        id: 'contoh-3-3-meminjam-dua-kali',
        title: 'Contoh Soal 3.3: Meminjam Dua Kali (512 − 387 = 125)',
        storyTitle: 'Mengurai 512 Menjadi 400 + 100 + 12 (Hal. 107)',
        storyBody:
          'Pada 512 − 387, satuan 2 kurang dari 7 dan puluhan 10 juga kurang dari 80! Maka kita urai 512 = 500 + 10 + 2 = (400 + 100) + 10 + 2 = 400 + 100 + 12. Sekarang setiap kolom mudah dikurangi: (400 − 300) + (100 − 80) + (12 − 7) = 100 + 20 + 5 = 125!',
        highlightNumbers: [512, 387, 125],
        keyTakeaway: 'Dengan mengurai 1 ratusan ke puluhan dan 1 puluhan ke satuan (400 + 100 + 12), pengurangan meminjam dua kali jadi sangat jelas!',
        interactiveDemoNumber: 125,
      },
    ],
    parentHomeTip:
      'Bantu anak mengecek hasil pengurangan 3 angka dengan penjumlahan balik: misalnya setelah dapat 512 − 387 = 125, ajak cek 125 + 387 = 512.',
  },
  {
    id: 'nilai-hilang-ratusan',
    chapter: 'bab-3',
    order: 21,
    code: 'Pelajaran 21',
    pageRangeLabel: 'Hal. 107–109',
    updateStatus: {
      label: 'Materi Baru',
      note: 'Bab 3 Baru dari Hal. 107–109 (□ − 187 = 112, 125 − ___ = 100, Berpikir Kritis & Aktivitas 3.2)',
    },
    title: 'Nilai Belum Diketahui Hingga 1.000',
    shortTitle: 'Nilai Hilang Bab 3',
    summary:
      'Menemukan nilai kotak/garis/titik-titik pada penjumlahan & pengurangan hingga ratusan, berpikir kritis urutan pengurangan, serta soal cerita Fatma & parkiran.',
    estimatedMinutes: 8,
    textbookPages: [
      TEXTBOOK_PAGES.page107,
      TEXTBOOK_PAGES.page108,
      TEXTBOOK_PAGES.page109,
    ],
    slides: [
      {
        id: 'tiga-bentuk-nilai-hilang',
        title: 'Mengenal 3 Posisi Nilai yang Belum Diketahui (Hal. 107–109)',
        storyTitle: '57 + ... = 88, □ − 187 = 112, dan 125 − ___ = 100',
        storyBody:
          'Bagian yang belum diketahui bisa ditulis dengan kotak (□), garis (___), atau titik-titik (...). (a) 57 + ... = 88 dicari dengan 88 − 57 = 31. (b) □ − 187 = 112 dicari dengan menjumlahkan 112 + 187 = 299. (c) 125 − ___ = 100 dicari dengan 125 − 100 = 25!',
        highlightNumbers: [31, 299, 25, 187, 112],
        keyTakeaway: 'Cek posisi kotak kosong: jika □ di depan tanda kurang (□ − B = C), tambahkan (C + B); jika di belakang (A − □ = C), kurangkan (A − C)!',
        interactiveDemoNumber: 299,
      },
      {
        id: 'berpikir-kritis-dan-aktivitas-3-2',
        title: 'Ayo Berpikir Kritis & Aktivitas Mandiri 3.2 (Hal. 108–109)',
        storyTitle: 'Karet Gelang Fatma & Parkiran Motor',
        storyBody:
          'Penjumlahan bersifat komutatif (57 + ... = 88 dan ... + 57 = 88 hasilnya sama 31), tetapi pengurangan TIDAK komutatif (□ − 187 = 112 -> 299, sedangkan 187 − □ = 112 -> 75!). Pada Aktivitas 3.2: karet Fatma 85 + ... = 185 (100) dan parkiran 95 − ... = 42 (53 motor keluar).',
        highlightNumbers: [299, 75, 225, 100, 53],
        keyTakeaway: 'Pada pengurangan, menukar posisi kotak kosong akan mengubah operasi hitung dan jawabannya — selalu uji ulang ke kalimat awal!',
        interactiveDemoNumber: 185,
      },
    ],
    parentHomeTip:
      'Bandingkan dua kalimat mirip di rumah: "□ − 50 = 30" (jawabannya 80, lebih besar!) versus "50 − □ = 30" (jawabannya 20, lebih kecil!) agar anak peka terhadap posisi angka.',
  },
];

export const LESSONS: LessonDefinition[] = [
  ...BAB1_EXISTING_LESSONS.map((lesson) => ({ ...lesson, chapter: 'bab-1' as const })),
  ...NEW_LESSONS,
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
    id: 'detektif-angka-hilang',
    title: 'Detektif Angka Hilang',
    description: 'Menyelesaikan latihan Mengisi Nilai yang Belum Diketahui (Hal. 58–59).',
    iconName: 'search',
    accent: 'amber',
  },
  {
    id: 'seniman-pola-warna',
    title: 'Seniman Pola Warna',
    description: 'Menyelesaikan latihan Pola Warna & Pola Bentuk Bab 2.',
    iconName: 'palette',
    accent: 'rose',
  },
  {
    id: 'ahli-ukuran-pola',
    title: 'Ahli Ukuran Pola',
    description: 'Menyelesaikan latihan Pola Gambar Membesar & Mengecil.',
    iconName: 'maximize',
    accent: 'indigo',
  },
  {
    id: 'jagoan-pola-jumlah',
    title: 'Jagoan Pola Jumlah',
    description: 'Menyelesaikan latihan Pola Gambar Bertambah & Berkurang.',
    iconName: 'trending',
    accent: 'emerald',
  },
  {
    id: 'master-pola-bilangan',
    title: 'Master Pola Bilangan',
    description: 'Menyelesaikan latihan Pola Bilangan Membesar & Mengecil (Hal. 84–87).',
    iconName: 'trending',
    accent: 'sky',
  },
  {
    id: 'jagoan-genap-ganjil',
    title: 'Jagoan Genap & Ganjil',
    description: 'Menyelesaikan latihan Smart MATIKA Genap, Ganjil & Lompat Pola (Hal. 88).',
    iconName: 'sparkles',
    accent: 'indigo',
  },
  {
    id: 'penjumlah-ratusan',
    title: 'Penjumlah Ratusan 1.000',
    description: 'Menyelesaikan latihan Penjumlahan Bilangan 3 Angka Bab 3 (Hal. 101–105).',
    iconName: 'plus',
    accent: 'emerald',
  },
  {
    id: 'pengurang-ratusan',
    title: 'Pengurang Ratusan Andal',
    description: 'Menyelesaikan latihan Pengurangan Bilangan 3 Angka Bab 3 (Hal. 105–107).',
    iconName: 'minus',
    accent: 'amber',
  },
  {
    id: 'detektif-ratusan',
    title: 'Detektif Ratusan Bab 3',
    description: 'Menyelesaikan latihan Nilai Belum Diketahui Hingga 1.000 (Hal. 107–109).',
    iconName: 'search',
    accent: 'rose',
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

import type { EnglishLesson } from './curriculum';

export const HOME_REVIEW_LESSONS: EnglishLesson[] = [
  // Hlm. 73–74: kenali kegiatan dan baca jadwal tugas rumah.
  {
    id: 'english-chore-chart',
    title: 'Who Does Which Chore?',
    summary: 'Baca jadwal tugas rumah untuk mencari siapa yang membantu dan menghitung tugasnya.',
    phrases: [
      {
        title: 'Baca nama tugas di jadwal',
        entries: [
          { english: 'fold the clothes', indonesian: 'melipat pakaian' },
          { english: 'sweep the floor', indonesian: 'menyapu lantai' },
          { english: 'water the plants', indonesian: 'menyiram tanaman' },
          { english: 'wash the dishes', indonesian: 'mencuci piring' },
          { english: 'clean the bathroom', indonesian: 'membersihkan kamar mandi' },
          { english: 'do the laundry', indonesian: 'mencuci pakaian' },
        ],
      },
      {
        title: 'Tanya tentang pembagian tugas',
        entries: [
          { english: 'Who sweeps the floor this week?', indonesian: 'Siapa yang bertugas menyapu lantai minggu ini?' },
          { english: 'What are your chores this week?', indonesian: 'Apa saja tugas rumahmu minggu ini?' },
          { english: 'How many chores do you have?', indonesian: 'Ada berapa tugas rumah yang kamu dapat?' },
          { english: 'I am taking out the trash right now.', indonesian: 'Saat ini aku sedang membuang sampah.' },
          { english: 'I wash my school uniform in the laundry room.', indonesian: 'Aku mencuci seragam sekolah di ruang cuci.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'What are your chores this week?' },
      {
        speaker: 'Guest',
        before: 'I can help with ',
        blank: { label: 'Satu tugas rumah tokoh tamu', example: 'folding the clothes' },
        after: '. What about you?',
      },
      {
        speaker: 'Host',
        before: 'My chore is ',
        blank: { label: 'Satu tugas rumah tokoh pemandu', example: 'watering the plants' },
        after: '.',
      },
      { speaker: 'Guest', before: 'Let’s check the chart. Who can help with the dishes?' },
      { speaker: 'Host', before: 'Nisa and Tari can wash them together.' },
    ],
    quizReference: {
      kind: 'schedule',
      title: 'Jadwal tugas minggu ini',
      people: ['Nisa', 'Rio', 'Tari'],
      chores: [
        { activity: 'Fold the clothes', assignedTo: ['Nisa'] },
        { activity: 'Sweep the floor', assignedTo: ['Rio'] },
        { activity: 'Water the plants', assignedTo: ['Rio'] },
        { activity: 'Wash the dishes', assignedTo: ['Nisa', 'Tari'] },
        { activity: 'Clean the bathroom', assignedTo: ['Tari'] },
        { activity: 'Do the laundry', assignedTo: ['Nisa'] },
      ],
    },
    quiz: [
      {
        id: 'english-chore-chart-sweep',
        prompt: 'Lihat jadwal. Siapa yang bertugas menyapu lantai minggu ini?',
        options: ['Nisa', 'Rio', 'Tari'],
        correctAnswer: 'Rio',
        explanation: 'Baris Sweep the floor bertanda centang di kolom Rio.',
      },
      {
        id: 'english-chore-chart-share',
        prompt: 'Siapa dua orang yang bertugas mencuci piring bersama?',
        options: ['Nisa and Rio', 'Rio and Tari', 'Nisa and Tari'],
        correctAnswer: 'Nisa and Tari',
        explanation: 'Pada baris Wash the dishes, Nisa dan Tari sama-sama mendapat tanda centang.',
      },
      {
        id: 'english-chore-chart-count',
        prompt: 'Hitung tanda centang di kolom Nisa. Berapa tugas Nisa minggu ini?',
        options: ['three', 'two', 'one'],
        correctAnswer: 'three',
        explanation: 'Nisa melipat pakaian, mencuci piring, dan mencuci pakaian. Jumlahnya tiga tugas.',
      },
      {
        id: 'english-chore-chart-tari',
        prompt: 'Baca kolom Tari. Pasangan tugas mana yang dikerjakan Tari?',
        options: ['sweep the floor and water the plants', 'wash the dishes and clean the bathroom', 'fold the clothes and do the laundry'],
        correctAnswer: 'wash the dishes and clean the bathroom',
        explanation: 'Kolom Tari bertanda centang pada baris Wash the dishes dan Clean the bathroom.',
      },
      {
        id: 'english-chore-chart-now',
        prompt: 'Rio sedang melakukan tugasnya di taman. Pilih kalimat yang menyebut kegiatan Rio sesuai jadwal.',
        options: ['Rio is folding the clothes.', 'Rio is washing the dishes.', 'Rio is watering the plants.'],
        correctAnswer: 'Rio is watering the plants.',
        explanation: 'Cek baris Water the plants. Rio bertugas menyiram tanaman. Is watering menceritakan kegiatan yang sedang berlangsung.',
      },
    ],
  },
  // Hlm. 77: lengkapi kalimat tentang pekerjaan rumah dan jawab pertanyaan siapa, apa, dan di mana.
  {
    id: 'english-getting-the-house-ready',
    title: 'Getting the House Ready',
    summary: 'Lengkapi kalimat tentang pekerjaan rumah, lalu jawab siapa mengerjakan apa dan di mana.',
    phrases: [
      {
        title: 'Pilih kata kerja sesuai kegiatan',
        entries: [
          { english: 'arranging the chairs', indonesian: 'menata kursi' },
          { english: 'wiping the windows', indonesian: 'mengelap jendela' },
          { english: 'dusting the furniture', indonesian: 'membersihkan debu dari perabot' },
          { english: 'mopping the floor', indonesian: 'mengepel lantai' },
          { english: 'cleaning the bathroom', indonesian: 'membersihkan kamar mandi' },
        ],
      },
      {
        title: 'Ceritakan pekerjaan di rumah',
        entries: [
          { english: 'We are putting up decorations on the Christmas tree.', indonesian: 'Kami sedang memasang hiasan di pohon Natal.' },
          { english: 'My sister is decorating the house with lights.', indonesian: 'Kakak perempuanku sedang menghias rumah dengan lampu hias.' },
          { english: 'Who is washing the dishes in the kitchen?', indonesian: 'Siapa yang sedang mencuci piring di dapur?' },
          { english: 'Who is arranging the chairs?', indonesian: 'Siapa yang sedang menata kursi?' },
          { english: 'Where is your brother mopping the floor?', indonesian: 'Di mana saudara laki-lakimu sedang mengepel lantai?' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'What are you doing at home today?' },
      {
        speaker: 'Guest',
        before: 'I am ',
        blank: { label: 'Kegiatan tokoh tamu di rumah hari ini', example: 'putting up lights' },
        after: '. What is your brother doing?',
      },
      {
        speaker: 'Host',
        before: 'He is ',
        blank: { label: 'Kegiatan saudara laki-laki di ruang keluarga', example: 'arranging the chairs' },
        after: ' in the living room.',
      },
      { speaker: 'Guest', before: 'My sister is decorating the house with lights.' },
    ],
    quiz: [
      {
        id: 'english-getting-the-house-ready-arranging',
        prompt: 'Bayu sedang menata kursi. Lengkapi kalimat: Bayu is … the chairs.',
        options: ['wiping', 'arranging', 'mopping'],
        correctAnswer: 'arranging',
        explanation: 'Arranging berarti menata. Arranging the chairs berarti menata kursi.',
      },
      {
        id: 'english-getting-the-house-ready-putting',
        prompt: 'Tokohmu memasang lampu hias. Lengkapi kalimat: I am … lights.',
        options: ['mopping', 'dusting', 'putting up'],
        correctAnswer: 'putting up',
        explanation: 'Putting up berarti memasang dalam kalimat ini. Putting up lights berarti memasang lampu hias.',
      },
      {
        id: 'english-getting-the-house-ready-dusting',
        prompt: 'Sinta membersihkan debu dari perabot dengan kemoceng. Apa yang sedang dilakukannya?',
        options: ['She is dusting the furniture.', 'She is wiping the windows.', 'She is mopping the floor.'],
        correctAnswer: 'She is dusting the furniture.',
        explanation: 'Dusting the furniture berarti membersihkan debu dari perabot. Mopping berarti mengepel.',
      },
      {
        id: 'english-getting-the-house-ready-who',
        prompt: 'Baca: “Rafi is cleaning the bathroom. Sinta is washing the dishes.” Who is cleaning the bathroom?',
        options: ['Sinta', 'Rafi', 'Both Rafi and Sinta'],
        correctAnswer: 'Rafi',
        explanation: 'Who berarti siapa. Nama di depan is cleaning the bathroom adalah Rafi.',
      },
      {
        id: 'english-getting-the-house-ready-where',
        prompt: 'Baca: “Sinta is hanging the clothes to dry in the backyard.” Di mana Sinta menjemur pakaian?',
        options: ['in the bathroom', 'in the living room', 'in the backyard'],
        correctAnswer: 'in the backyard',
        explanation: 'In the backyard menunjukkan tempatnya: di halaman belakang.',
      },
    ],
  },
  // Hlm. 78: latihan menulis dan soal pemahaman dari cerita kerja sama di rumah.
  {
    id: 'english-everyone-helps-at-home',
    title: 'Everyone Helps at Home',
    summary: 'Baca cerita tentang kerja sama, lalu tulis tentang bagaimana tokoh rekaan membantu di rumah.',
    phrases: [
      {
        title: 'Bedakan kegiatan sekarang dan setiap hari',
        entries: [
          { english: 'What are you doing right now?', indonesian: 'Kamu sedang apa sekarang?' },
          { english: 'I am setting the table right now.', indonesian: 'Aku sedang menyiapkan meja makan sekarang.' },
          { english: 'I set the table every day.', indonesian: 'Aku menyiapkan meja makan setiap hari.' },
          { english: 'What is your favorite chore?', indonesian: 'Apa tugas rumah kesukaanmu?' },
          { english: 'I like watering the plants.', indonesian: 'Aku suka menyiram tanaman.' },
        ],
      },
      {
        title: 'Baca kejadian yang berurutan',
        entries: [
          { english: 'We share the chores.', indonesian: 'Kami berbagi tugas rumah.' },
          { english: 'Everyone helps.', indonesian: 'Semua orang membantu.' },
          { english: 'We finish our chores before we eat.', indonesian: 'Kami menyelesaikan tugas rumah sebelum makan.' },
          { english: 'Then we sit down to eat.', indonesian: 'Lalu kami duduk untuk makan.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'What are you doing right now?' },
      {
        speaker: 'Guest',
        before: 'I am ',
        blank: { label: 'Kegiatan yang sedang dilakukan tokoh tamu', example: 'setting the table' },
        after: '. How do you help at home every day?',
      },
      {
        speaker: 'Host',
        before: 'I ',
        blank: { label: 'Kegiatan yang dilakukan tokoh pemandu setiap hari', example: 'water the plants' },
        after: ' every day.',
      },
      { speaker: 'Guest', before: 'We can all help in different ways.' },
    ],
    writingPractice: {
      prompt: 'Pilih kegiatan untuk tokoh rekaan. Jika mau, gambar kegiatannya di kertas. Tulis apa yang sedang dilakukan tokoh dan satu hal yang dilakukan tokoh setiap hari. Kamu juga bisa menulis tanya-jawab tentang tugas rumah kesukaan.',
      starters: ['I am … in the …', 'I … every day.', 'What is your favorite chore? I like …'],
    },
    quizReference: {
      kind: 'story',
      title: 'A Meal Together',
      paragraphs: [
        'On Saturday, Lina’s family is getting ready for a meal together. Lina is setting the table in the dining room. Her brother Rudi is sweeping the floor in the living room.',
        'Their aunt is cooking soup in the kitchen. Their cousin Ari brings bowls to Lina. When the chores are done, everyone sits down to eat. Lina is glad that everyone helped.',
      ],
    },
    quiz: [
      {
        id: 'english-everyone-helps-at-home-lina',
        prompt: 'Baca cerita. Apa yang sedang dilakukan Lina?',
        options: ['She is cooking soup.', 'She is sweeping the floor.', 'She is setting the table.'],
        correctAnswer: 'She is setting the table.',
        explanation: 'Pada bagian awal, Lina sedang menyiapkan meja makan. Setting the table berarti menyiapkan meja makan.',
      },
      {
        id: 'english-everyone-helps-at-home-rudi',
        prompt: 'Di mana Rudi sedang menyapu lantai?',
        options: ['in the living room', 'in the kitchen', 'in the dining room'],
        correctAnswer: 'in the living room',
        explanation: 'Cerita menempatkan Rudi di living room, yaitu ruang keluarga.',
      },
      {
        id: 'english-everyone-helps-at-home-aunt',
        prompt: 'Siapa yang sedang memasak sup?',
        options: ['Rudi', 'their aunt', 'Ari'],
        correctAnswer: 'their aunt',
        explanation: 'Their aunt is cooking soup menyebutkan bahwa bibi mereka sedang memasak sup.',
      },
      {
        id: 'english-everyone-helps-at-home-next',
        prompt: 'Apa yang dilakukan keluarga setelah tugas rumah selesai?',
        options: ['They go to school.', 'They water the plants.', 'They sit down to eat.'],
        correctAnswer: 'They sit down to eat.',
        explanation: 'When the chores are done berarti “saat tugas sudah selesai”. Setelah itu keluarga duduk untuk makan.',
      },
      {
        id: 'english-everyone-helps-at-home-teamwork',
        prompt: 'Apa yang dapat kamu simpulkan dari cara keluarga Lina membantu di rumah?',
        options: ['Everyone can help with different jobs.', 'One person has to do all the chores.', 'Everyone has to do the same chore.'],
        correctAnswer: 'Everyone can help with different jobs.',
        explanation: 'Setiap tokoh membantu dengan cara berbeda, misalnya menyiapkan meja atau menyapu. Tidak semua orang harus mengerjakan tugas yang sama.',
      },
    ],
  },
];

import type { EnglishLesson } from './curriculum';

export const HOME_ACTIVITIES_LESSONS: EnglishLesson[] = [
  // Hlm. 57: kegiatan untuk membantu di rumah.
  {
    id: 'english-helping-at-home',
    title: 'Helping at Home',
    summary: 'Kenali pekerjaan rumah dan ceritakan cara kamu bisa membantu.',
    phrases: [
      {
        title: 'Pekerjaan rumah',
        entries: [
          { english: 'folding the clothes', indonesian: 'melipat pakaian' },
          { english: 'sweeping the floor', indonesian: 'menyapu lantai' },
          { english: 'hanging the clothes to dry', indonesian: 'menjemur pakaian' },
          { english: 'washing the dishes', indonesian: 'mencuci piring' },
          { english: 'making the bed', indonesian: 'merapikan tempat tidur' },
          { english: 'taking out the trash', indonesian: 'membuang sampah' },
        ],
      },
      {
        title: 'Tawarkan bantuan',
        entries: [
          { english: 'How can you help at home?', indonesian: 'Bagaimana kamu bisa membantu di rumah?' },
          { english: 'Can I help?', indonesian: 'Boleh aku membantu?' },
          { english: 'I can sweep the floor.', indonesian: 'Aku bisa menyapu lantai.' },
          { english: 'I can take out the trash.', indonesian: 'Aku bisa membuang sampah.' },
          { english: 'Let’s help each other.', indonesian: 'Ayo saling membantu.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'How can you help at home?' },
      {
        speaker: 'Guest',
        before: 'I can ',
        blank: { label: 'Pekerjaan rumah yang bisa dilakukan tamu', example: 'fold the clothes' },
        after: '. How about you?',
      },
      {
        speaker: 'Host',
        before: 'I can ',
        blank: { label: 'Pekerjaan rumah yang bisa dilakukan pemandu', example: 'sweep the floor' },
        after: '.',
      },
      { speaker: 'Guest', before: 'Can I help with the dishes too?' },
      { speaker: 'Host', before: 'Yes, thanks. We can wash them together.' },
    ],
    quiz: [
      {
        id: 'english-helping-at-home-folding',
        prompt: 'Kegiatan mana yang berarti “melipat pakaian”?',
        options: ['sweeping the floor', 'folding the clothes', 'hanging the clothes to dry'],
        correctAnswer: 'folding the clothes',
        explanation: 'Folding berarti melipat. Hanging the clothes to dry berarti menjemur pakaian.',
      },
      {
        id: 'english-helping-at-home-bed',
        prompt: 'Setelah bangun, tokohmu merapikan bantal dan selimut. Kegiatan apa yang sedang dilakukan?',
        options: ['making the bed', 'washing the dishes', 'taking out the trash'],
        correctAnswer: 'making the bed',
        explanation: 'Making the bed berarti merapikan tempat tidur, termasuk bantal dan selimutnya.',
      },
      {
        id: 'english-helping-at-home-dishes',
        prompt: 'Pilih ungkapan yang berarti “mencuci piring”.',
        options: ['taking out the trash', 'sweeping the floor', 'washing the dishes'],
        correctAnswer: 'washing the dishes',
        explanation: 'Dishes di sini berarti piring dan peralatan makan. Washing berarti mencuci.',
      },
      {
        id: 'english-helping-at-home-offer',
        prompt: 'Kamu ingin menawarkan bantuan. Apa yang bisa kamu ucapkan?',
        options: ['How old are you?', 'Can I help?', 'Who is in your family?'],
        correctAnswer: 'Can I help?',
        explanation: 'Can I help? berarti “Boleh aku membantu?”',
      },
      {
        id: 'english-helping-at-home-trash',
        prompt: 'Bagaimana cara mengatakan “Aku bisa membuang sampah”?',
        options: ['I can take out the trash.', 'I can make the bed.', 'I can wash the dishes.'],
        correctAnswer: 'I can take out the trash.',
        explanation: 'I can berarti “Aku bisa”. Take out the trash berarti membawa sampah keluar untuk dibuang.',
      },
    ],
  },
  // Hlm. 58–60: vlog keluarga dan kalimat untuk kegiatan yang sedang berlangsung.
  {
    id: 'english-family-vlog',
    title: 'Our Family Vlog',
    summary: 'Ceritakan kegiatan yang sedang dilakukan di rumah dengan am, is, atau are dan kata kerja berakhiran -ing.',
    phrases: [
      {
        title: 'Ceritakan kegiatan satu orang',
        entries: [
          { english: 'I am recording a vlog.', indonesian: 'Aku sedang merekam vlog.' },
          { english: 'My brother is sweeping the floor.', indonesian: 'Saudara laki-lakiku sedang menyapu lantai.' },
          { english: 'He is watering the plants.', indonesian: 'Dia sedang menyiram tanaman. (laki-laki)' },
          { english: 'She is washing the dishes.', indonesian: 'Dia sedang mencuci piring. (perempuan)' },
        ],
      },
      {
        title: 'Ceritakan kegiatan bersama',
        entries: [
          { english: 'My cousins are wiping the windows.', indonesian: 'Sepupu-sepupuku sedang mengelap jendela.' },
          { english: 'They are hanging the clothes to dry.', indonesian: 'Mereka sedang menjemur pakaian.' },
          { english: 'We are cleaning the house together.', indonesian: 'Kami sedang membersihkan rumah bersama.' },
          { english: 'Come and help me wash the dishes.', indonesian: 'Ayo bantu aku mencuci piring.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'Tell us about your family vlog.' },
      {
        speaker: 'Guest',
        before: 'I am ',
        blank: { label: 'Kegiatan yang sedang dilakukan tamu', example: 'recording a vlog' },
        after: '. My family is helping at home today.',
      },
      { speaker: 'Host', before: 'Tell us about your little brother.' },
      {
        speaker: 'Guest',
        before: 'He is ',
        blank: { label: 'Kegiatan yang sedang dilakukan adik laki-laki', example: 'watering the plants' },
        after: '. And look at my cousins!',
      },
      {
        speaker: 'Host',
        before: 'They are ',
        blank: { label: 'Kegiatan yang sedang dilakukan para sepupu', example: 'wiping the windows' },
        after: '.',
      },
      { speaker: 'Guest', before: 'We are all helping to clean the house.' },
    ],
    quiz: [
      {
        id: 'english-family-vlog-recording',
        prompt: 'Kamu berperan sebagai anak yang sedang merekam vlog. Kalimat mana yang tepat?',
        options: ['He is recording a vlog.', 'I am watering the plants.', 'I am recording a vlog.'],
        correctAnswer: 'I am recording a vlog.',
        explanation: 'I am dipakai untuk menceritakan kegiatan yang sedang kamu lakukan sendiri. Recording berarti merekam.',
      },
      {
        id: 'english-family-vlog-is',
        prompt: 'Lengkapi kalimat: My brother … sweeping the floor.',
        options: ['is', 'am', 'are'],
        correctAnswer: 'is',
        explanation: 'My brother menunjuk satu orang. Pakai is sebelum sweeping.',
      },
      {
        id: 'english-family-vlog-windows',
        prompt: 'Dua sepupu di vlog sedang mengelap jendela. Bagaimana cara menceritakannya?',
        options: ['They are watering the plants.', 'They are wiping the windows.', 'She is wiping the windows.'],
        correctAnswer: 'They are wiping the windows.',
        explanation: 'They are dipakai untuk menceritakan kedua sepupu. Wiping the windows berarti mengelap jendela.',
      },
      {
        id: 'english-family-vlog-are',
        prompt: 'Lengkapi kalimat: We … cleaning the house together.',
        options: ['is', 'am', 'are'],
        correctAnswer: 'are',
        explanation: 'Pasangkan we dengan are: We are cleaning berarti “Kami sedang membersihkan”.',
      },
      {
        id: 'english-family-vlog-help',
        prompt: 'Kamu ingin mengajak teman membantu mencuci piring. Apa yang bisa kamu ucapkan?',
        options: ['Come and help me wash the dishes.', 'She is washing the dishes.', 'I am recording a vlog.'],
        correctAnswer: 'Come and help me wash the dishes.',
        explanation: 'Come and help me berarti “Ayo bantu aku”. Sebutkan tugasnya setelah ungkapan itu.',
      },
    ],
  },
  // Hlm. 61: cocokkan pertanyaan dengan jawaban tentang kegiatan di rumah.
  {
    id: 'english-what-are-you-doing',
    title: 'What Are You Doing?',
    summary: 'Tanya apa yang sedang dilakukan seseorang, lalu jawab dengan bentuk lengkap atau singkat.',
    phrases: [
      {
        title: 'Tanya tentang kegiatan sekarang',
        entries: [
          { english: 'What are you doing?', indonesian: 'Kamu sedang apa?' },
          { english: 'What is he doing?', indonesian: 'Dia sedang apa? (laki-laki)' },
          { english: 'What is she doing?', indonesian: 'Dia sedang apa? (perempuan)' },
          { english: 'What are they doing?', indonesian: 'Mereka sedang apa?' },
        ],
      },
      {
        title: 'Jawab dengan bentuk lengkap atau singkat',
        kind: 'contractions',
        entries: [
          { english: 'I’m mopping the floor.', expanded: 'I am mopping the floor.', indonesian: 'Aku sedang mengepel lantai.' },
          { english: 'He’s watering the plants.', expanded: 'He is watering the plants.', indonesian: 'Dia sedang menyiram tanaman. (laki-laki)' },
          { english: 'She’s doing the laundry.', expanded: 'She is doing the laundry.', indonesian: 'Dia sedang mencuci pakaian. (perempuan)' },
          { english: 'They’re folding the clothes.', expanded: 'They are folding the clothes.', indonesian: 'Mereka sedang melipat pakaian.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'What are you doing?' },
      {
        speaker: 'Guest',
        before: 'I’m ',
        blank: { label: 'Kegiatan tamu sekarang', example: 'mopping the floor' },
        after: '. What is your mother doing?',
      },
      {
        speaker: 'Host',
        before: 'She’s ',
        blank: { label: 'Kegiatan ibu pemandu sekarang', example: 'doing the laundry' },
        after: '. What are your cousins doing?',
      },
      {
        speaker: 'Guest',
        before: 'They’re ',
        blank: { label: 'Kegiatan para sepupu sekarang', example: 'folding the clothes' },
        after: '.',
      },
    ],
    quiz: [
      {
        id: 'english-what-are-you-doing-ask-you',
        prompt: 'Kamu ingin bertanya langsung kepada temanmu tentang apa yang sedang dilakukannya. Apa pertanyaanmu?',
        options: ['What is he doing?', 'What are you doing?', 'What are they doing?'],
        correctAnswer: 'What are you doing?',
        explanation: 'Pakai you untuk bertanya langsung kepada orang yang sedang kamu ajak bicara.',
      },
      {
        id: 'english-what-are-you-doing-mop',
        prompt: 'Tokohmu sedang mengepel lantai. Bagaimana kamu menjawab “What are you doing?”',
        options: ['I’m sweeping the floor.', 'They’re mopping the floor.', 'I’m mopping the floor.'],
        correctAnswer: 'I’m mopping the floor.',
        explanation: 'Jawab dengan I’m saat membicarakan dirimu sendiri. Mopping berarti mengepel, sedangkan sweeping berarti menyapu.',
      },
      {
        id: 'english-what-are-you-doing-ask-he',
        prompt: 'Kamu ingin bertanya apa yang sedang dilakukan adik laki-laki temanmu. Apa pertanyaanmu?',
        options: ['What is he doing?', 'What are you doing?', 'What is she doing?'],
        correctAnswer: 'What is he doing?',
        explanation: 'Dalam contoh ini, he menunjuk adik laki-laki yang sedang dibicarakan, bukan teman yang diajak bicara.',
      },
      {
        id: 'english-what-are-you-doing-laundry',
        prompt: 'Bibi sedang mencuci pakaian. Pilih jawaban untuk “What is she doing?”',
        options: ['She’s washing the dishes.', 'She’s doing the laundry.', 'They’re doing the laundry.'],
        correctAnswer: 'She’s doing the laundry.',
        explanation: 'She’s adalah bentuk singkat dari she is. Doing the laundry berarti mencuci pakaian.',
      },
      {
        id: 'english-what-are-you-doing-ask-they',
        prompt: 'Jawabannya “They’re folding the clothes.” Pertanyaan mana yang cocok?',
        options: ['What is she doing?', 'What is he doing?', 'What are they doing?'],
        correctAnswer: 'What are they doing?',
        explanation: 'They dipakai untuk membicarakan beberapa orang. They’re adalah bentuk singkat dari they are.',
      },
    ],
  },
];

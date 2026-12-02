export interface EnglishDialogueTurn {
  speaker: 'Host' | 'Guest';
  before: string;
  blank?: { label: string; example: string };
  after?: string;
}

export interface EnglishQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface EnglishLesson {
  id: string;
  title: string;
  summary: string;
  phrases: Array<{
    title: string;
    entries: Array<{ english: string; indonesian: string }>;
  }>;
  dialogue: EnglishDialogueTurn[];
  quiz: EnglishQuizQuestion[];
}

export const ENGLISH_LESSONS: EnglishLesson[] = [
  {
    id: 'english-introductions',
    title: 'Hello! Nice to Meet You',
    summary: 'Belajar menyapa, memperkenalkan diri, dan bertanya tentang umur lewat percakapan podcast.',
    phrases: [
      {
        title: 'Menyapa',
        entries: [
          { english: 'Good morning!', indonesian: 'Selamat pagi!' },
          { english: 'Good afternoon!', indonesian: 'Selamat siang atau sore!' },
          { english: 'Good evening!', indonesian: 'Selamat malam! (saat bertemu)' },
          { english: 'Good night!', indonesian: 'Selamat malam! (saat berpamitan atau sebelum tidur)' },
          { english: 'How are you?', indonesian: 'Apa kabar?' },
          { english: 'I’m fine, thank you.', indonesian: 'Aku baik-baik saja, terima kasih.' },
        ],
      },
      {
        title: 'Berkenalan di kelas',
        entries: [
          { english: 'Please introduce yourself.', indonesian: 'Silakan perkenalkan dirimu.' },
          { english: 'What is your name?', indonesian: 'Siapa namamu?' },
          { english: 'My name is Rafi.', indonesian: 'Namaku Rafi.' },
          { english: 'I am Lina.', indonesian: 'Aku Lina.' },
          { english: 'Nice to meet you.', indonesian: 'Senang berkenalan denganmu.' },
          { english: 'Nice to meet you too.', indonesian: 'Aku juga senang berkenalan denganmu.' },
        ],
      },
      {
        title: 'Bertanya tentang umur',
        entries: [
          { english: 'How old are you?', indonesian: 'Berapa umurmu?' },
          { english: 'I am eight years old.', indonesian: 'Umurku delapan tahun.' },
          { english: 'How about you?', indonesian: 'Kalau kamu?' },
        ],
      },
      {
        title: 'Bilangan 0–9',
        entries: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].map(
          (english, number) => ({ english, indonesian: String(number) }),
        ),
      },
      {
        title: 'Bentuk singkat saat berbicara',
        entries: [
          { english: 'What is your name? → What’s your name?', indonesian: 'Siapa namamu?' },
          { english: 'I am nine years old. → I’m nine years old.', indonesian: 'Umurku sembilan tahun.' },
          { english: 'Let us read together. → Let’s read together.', indonesian: 'Ayo, kita membaca bersama.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'Hello, good afternoon!' },
      {
        speaker: 'Guest',
        before: 'Hi, ',
        blank: { label: 'Sapaan balasan', example: 'good afternoon' },
        after: '!',
      },
      {
        speaker: 'Host',
        before: 'My name is ',
        blank: { label: 'Nama pemandu', example: 'Rafi' },
        after: '. What is your name?',
      },
      {
        speaker: 'Guest',
        before: 'I am ',
        blank: { label: 'Nama tamu', example: 'Lina' },
        after: '. Nice to meet you.',
      },
      { speaker: 'Host', before: 'Nice to meet you too. How old are you?' },
      {
        speaker: 'Guest',
        before: 'I am ',
        blank: { label: 'Umur tamu dalam bahasa Inggris', example: 'eight' },
        after: ' years old. How about you?',
      },
      {
        speaker: 'Host',
        before: 'I am ',
        blank: { label: 'Umur pemandu dalam bahasa Inggris', example: 'nine' },
        after: ' years old.',
      },
    ],
    quiz: [
      {
        id: 'english-introductions-greeting',
        prompt: 'Kamu bertemu teman pada siang hari. Apa sapaan yang sesuai?',
        options: ['Good evening!', 'Good morning!', 'Good afternoon!'],
        correctAnswer: 'Good afternoon!',
        explanation: 'Sapaan ini dipakai saat bertemu pada siang atau sore hari.',
      },
      {
        id: 'english-introductions-name',
        prompt: 'Kamu berperan sebagai Lina. Apa yang kamu katakan untuk menyebutkan namamu?',
        options: ['My name is Lina.', 'How old are you?', 'I am eight years old.'],
        correctAnswer: 'My name is Lina.',
        explanation: 'Kalimat ini berarti “Namaku Lina.”',
      },
      {
        id: 'english-introductions-reply',
        prompt: 'Temanmu berkata, “Senang berkenalan denganmu.” Bagaimana kamu membalasnya?',
        options: ['What is your name?', 'Nice to meet you too.', 'Good morning!'],
        correctAnswer: 'Nice to meet you too.',
        explanation: 'Balasan ini berarti “Aku juga senang berkenalan denganmu.”',
      },
      {
        id: 'english-introductions-ask-age',
        prompt: 'Apa yang kamu katakan untuk bertanya tentang umur temanmu?',
        options: ['How old are you?', 'What is your name?', 'Nice to meet you.'],
        correctAnswer: 'How old are you?',
        explanation: 'Pertanyaan ini berarti “Berapa umurmu?”',
      },
      {
        id: 'english-introductions-say-age',
        prompt: 'Bagaimana cara mengatakan bahwa umurmu delapan tahun?',
        options: ['I am nine years old.', 'I am eight years old.', 'I am ten years old.'],
        correctAnswer: 'I am eight years old.',
        explanation: 'Kalimat ini berarti “Umurku delapan tahun.”',
      },
      {
        id: 'english-introductions-bedtime',
        prompt: 'Kamu berpamitan sebelum tidur. Apa yang kamu katakan?',
        options: ['Good evening!', 'Good night!', 'Good morning!'],
        correctAnswer: 'Good night!',
        explanation: 'Sapaan untuk berpamitan sebelum tidur berbeda dengan sapaan saat bertemu pada malam hari.',
      },
      {
        id: 'english-introductions-number',
        prompt: 'Kartu umur menunjukkan angka 3. Bagaimana kamu menyebutkan umur itu?',
        options: ['I’m eight years old.', 'I’m nine years old.', 'I’m three years old.'],
        correctAnswer: 'I’m three years old.',
        explanation: 'Kalimat ini berarti “Umurku tiga tahun.”',
      },
    ],
  },
];

import { FAMILY_PRACTICE_LESSONS } from './family-practice';
import { HOME_ACTIVITIES_LESSONS } from './home-activities';
import { HOME_REVIEW_LESSONS } from './home-review';
import { HOUSE_TOUR_LESSONS } from './house-tour';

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

export interface EnglishPhrase {
  english: string;
  indonesian: string;
  /** Bentuk lengkap sebelum disingkat; hanya dipakai oleh kelompok `contractions`. */
  expanded?: string;
}

export interface EnglishPhraseGroup {
  title: string;
  /** Menentukan tata letak: daftar frasa, kartu angka, atau pasangan bentuk singkat. */
  kind?: 'phrases' | 'numbers' | 'contractions';
  entries: EnglishPhrase[];
}

export type EnglishQuizReference =
  | { kind: 'schedule'; title: string; people: string[]; chores: { activity: string; assignedTo: string[] }[] }
  | { kind: 'story'; title: string; paragraphs: string[] };

export interface EnglishWritingPractice {
  prompt: string;
  starters: string[];
}

export interface EnglishLesson {
  id: string;
  title: string;
  summary: string;
  phrases: EnglishPhraseGroup[];
  dialogue: EnglishDialogueTurn[];
  writingPractice?: EnglishWritingPractice;
  quizReference?: EnglishQuizReference;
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
        title: 'Bentuk singkat saat berbicara',
        kind: 'contractions',
        entries: [
          { english: 'What’s your name?', expanded: 'What is your name?', indonesian: 'Siapa namamu?' },
          { english: 'I’m nine years old.', expanded: 'I am nine years old.', indonesian: 'Umurku sembilan tahun.' },
          { english: 'Let’s read together.', expanded: 'Let us read together.', indonesian: 'Ayo, kita membaca bersama.' },
        ],
      },
      {
        title: 'Bilangan 0–9',
        kind: 'numbers',
        entries: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].map(
          (english, number) => ({ english, indonesian: String(number) }),
        ),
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
  {
    id: 'english-favorite-activities',
    title: 'What Do You Like Doing?',
    summary: 'Tanya dan ceritakan kegiatan yang kamu sukai sepulang sekolah.',
    phrases: [
      {
        title: 'Kegiatan sepulang sekolah',
        entries: [
          { english: 'singing', indonesian: 'bernyanyi' },
          { english: 'playing badminton', indonesian: 'bermain bulu tangkis' },
          { english: 'playing football', indonesian: 'bermain sepak bola' },
          { english: 'riding a bike', indonesian: 'bersepeda' },
          { english: 'playing the piano', indonesian: 'bermain piano' },
          { english: 'swimming', indonesian: 'berenang' },
          { english: 'solving puzzles', indonesian: 'memecahkan teka-teki' },
          { english: 'baking cookies', indonesian: 'membuat kue kering' },
        ],
      },
      {
        title: 'Tanya dan jawab tentang hobi',
        entries: [
          { english: 'What do you like doing after school?', indonesian: 'Kamu suka melakukan apa sepulang sekolah?' },
          { english: 'What’s your favorite activity?', indonesian: 'Apa kegiatan kesukaanmu?' },
          { english: 'I like playing badminton.', indonesian: 'Aku suka bermain bulu tangkis.' },
          { english: 'I love riding my bike.', indonesian: 'Aku sangat suka bersepeda.' },
          { english: 'My favorite activity is singing.', indonesian: 'Kegiatan kesukaanku adalah bernyanyi.' },
          { english: 'How about you?', indonesian: 'Kalau kamu?' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'Welcome! What do you like doing after school?' },
      {
        speaker: 'Guest',
        before: 'I like ',
        blank: { label: 'Kegiatan yang disukai tamu', example: 'playing badminton' },
        after: '. How about you?',
      },
      {
        speaker: 'Host',
        before: 'I love ',
        blank: { label: 'Kegiatan yang disukai pemandu', example: 'riding my bike' },
        after: '.',
      },
      { speaker: 'Guest', before: 'Do you like singing too?' },
      { speaker: 'Host', before: 'Yes, I do. I like singing with my friends. What’s your favorite activity?' },
      {
        speaker: 'Guest',
        before: 'My favorite activity is ',
        blank: { label: 'Kegiatan kesukaan tamu', example: 'playing the piano' },
        after: '.',
      },
    ],
    quiz: [
      {
        id: 'english-favorite-activities-ask',
        prompt: 'Kamu ingin tahu kegiatan yang disukai temanmu sepulang sekolah. Apa pertanyaanmu?',
        options: ['What’s your name?', 'What do you like doing after school?', 'How old are you?'],
        correctAnswer: 'What do you like doing after school?',
        explanation: 'What do you like doing? menanyakan kegiatan kesukaan. After school berarti sepulang sekolah.',
      },
      {
        id: 'english-favorite-activities-like',
        prompt: 'Bagaimana cara mengatakan “Aku suka bermain bulu tangkis”?',
        options: ['I like playing football.', 'I like riding my bike.', 'I like playing badminton.'],
        correctAnswer: 'I like playing badminton.',
        explanation: 'I like berarti “Aku suka.” Playing badminton berarti bermain bulu tangkis.',
      },
      {
        id: 'english-favorite-activities-bike',
        prompt: 'Kegiatan mana yang berarti “bersepeda”?',
        options: ['riding a bike', 'playing the piano', 'solving puzzles'],
        correctAnswer: 'riding a bike',
        explanation: 'Bike berarti sepeda. Riding a bike berarti mengendarai sepeda atau bersepeda.',
      },
      {
        id: 'english-favorite-activities-take-turns',
        prompt: 'Setelah menyebutkan hobimu, kamu ingin bertanya balik kepada teman. Apa yang kamu ucapkan?',
        options: ['Nice to meet you.', 'How about you?', 'Good night!'],
        correctAnswer: 'How about you?',
        explanation: 'How about you? berarti “Kalau kamu?” Kamu tidak perlu mengulang seluruh pertanyaannya.',
      },
      {
        id: 'english-favorite-activities-favorite',
        prompt: 'Lengkapi kalimat untuk mengatakan “Kegiatan kesukaanku adalah bernyanyi”: My favorite activity is …',
        options: ['baking cookies', 'swimming', 'singing'],
        correctAnswer: 'singing',
        explanation: 'Singing berarti bernyanyi. Sebutkan kegiatan itu setelah My favorite activity is.',
      },
    ],
  },
  {
    id: 'english-my-family',
    title: 'This Is My Family',
    summary: 'Kenali sebutan anggota keluarga dan perkenalkan nama serta umur mereka.',
    phrases: [
      {
        title: 'Orang tua dan saudara',
        entries: [
          { english: 'father', indonesian: 'ayah' },
          { english: 'mother', indonesian: 'ibu' },
          { english: 'parents', indonesian: 'orang tua' },
          { english: 'brother', indonesian: 'kakak atau adik laki-laki' },
          { english: 'sister', indonesian: 'kakak atau adik perempuan' },
          { english: 'little brother', indonesian: 'adik laki-laki' },
          { english: 'little sister', indonesian: 'adik perempuan' },
        ],
      },
      {
        title: 'Keluarga besar',
        entries: [
          { english: 'uncle', indonesian: 'paman' },
          { english: 'aunt', indonesian: 'bibi' },
          { english: 'cousin', indonesian: 'sepupu' },
          { english: 'grandfather', indonesian: 'kakek' },
          { english: 'grandmother', indonesian: 'nenek' },
          { english: 'grandparents', indonesian: 'kakek dan nenek' },
          { english: 'twins', indonesian: 'anak kembar' },
        ],
      },
      {
        title: 'Memperkenalkan anggota keluarga',
        entries: [
          { english: 'This is my family.', indonesian: 'Ini keluargaku.' },
          { english: 'Who is she?', indonesian: 'Siapa dia? (perempuan)' },
          { english: 'She is my mother.', indonesian: 'Dia ibuku.' },
          { english: 'Who is he?', indonesian: 'Siapa dia? (laki-laki)' },
          { english: 'He is my little brother.', indonesian: 'Dia adik laki-lakiku.' },
          { english: 'She is my little sister.', indonesian: 'Dia adik perempuanku.' },
          { english: 'Are they twins?', indonesian: 'Apakah mereka kembar?' },
          { english: 'Yes, they are twins.', indonesian: 'Ya, mereka kembar.' },
        ],
      },
      {
        title: 'Nama dan umur',
        entries: [
          { english: 'Her name is Sari.', indonesian: 'Namanya Sari. (perempuan)' },
          { english: 'His name is Dito.', indonesian: 'Namanya Dito. (laki-laki)' },
          { english: 'How old is she?', indonesian: 'Berapa umurnya? (perempuan)' },
          { english: 'She is thirty-two years old.', indonesian: 'Umurnya tiga puluh dua tahun.' },
          { english: 'How old is he?', indonesian: 'Berapa umurnya? (laki-laki)' },
          { english: 'He is six years old.', indonesian: 'Umurnya enam tahun.' },
        ],
      },
    ],
    dialogue: [
      {
        speaker: 'Host',
        before: 'Let me introduce my ',
        blank: { label: 'Anggota keluarga laki-laki', example: 'little brother' },
        after: '. His name is Dito.',
      },
      { speaker: 'Guest', before: 'How old is he?' },
      {
        speaker: 'Host',
        before: 'He is ',
        blank: { label: 'Umur Dito dalam bahasa Inggris', example: 'six' },
        after: ' years old. Can you tell me about your family?',
      },
      {
        speaker: 'Guest',
        before: 'This is my ',
        blank: { label: 'Anggota keluarga perempuan', example: 'mother' },
        after: '. Her name is Sari.',
      },
      { speaker: 'Host', before: 'How old is she?' },
      {
        speaker: 'Guest',
        before: 'She is ',
        blank: { label: 'Umur Sari dalam bahasa Inggris', example: 'thirty-two' },
        after: ' years old.',
      },
    ],
    quiz: [
      {
        id: 'english-my-family-uncle',
        prompt: 'Dalam cerita, Bima adalah saudara laki-laki ibumu. Apa sebutan untuk Bima?',
        options: ['my cousin', 'my grandfather', 'my uncle'],
        correctAnswer: 'my uncle',
        explanation: 'Uncle berarti paman. Saudara laki-laki ibu atau ayah dapat disebut uncle.',
      },
      {
        id: 'english-my-family-sister',
        prompt: 'Mana kalimat yang berarti “Dia adik perempuanku”?',
        options: ['She is my little sister.', 'She is my mother.', 'He is my little brother.'],
        correctAnswer: 'She is my little sister.',
        explanation: 'Little sister berarti adik perempuan. Gunakan she saat membicarakan adik perempuanmu.',
      },
      {
        id: 'english-my-family-her-name',
        prompt: 'Kamu sedang memperkenalkan Ibu Sari. Kalimat mana yang menyebutkan nama beliau?',
        options: ['His name is Sari.', 'Her name is Sari.', 'My name is Sari.'],
        correctAnswer: 'Her name is Sari.',
        explanation: 'Her name dipakai untuk menyebut nama seorang perempuan. My name digunakan untuk nama sendiri.',
      },
      {
        id: 'english-my-family-ask-age',
        prompt: 'Temanmu baru memperkenalkan adik laki-lakinya. Bagaimana cara menanyakan umur adiknya?',
        options: ['Who is he?', 'How old are you?', 'How old is he?'],
        correctAnswer: 'How old is he?',
        explanation: 'How old is he? menanyakan umur anak laki-laki atau laki-laki yang sedang dibicarakan, bukan umur teman yang kamu ajak bicara.',
      },
      {
        id: 'english-my-family-grandparents',
        prompt: 'Apa sebutan untuk kakek dan nenek jika disebut bersama?',
        options: ['grandparents', 'grandfather', 'parents'],
        correctAnswer: 'grandparents',
        explanation: 'Grandparents berarti kakek dan nenek. Grandfather hanya berarti kakek.',
      },
    ],
  },
  {
    id: 'english-where-we-live',
    title: 'Where Do You Live?',
    summary: 'Tanya asal, tempat tinggal, dan dengan siapa tokoh dalam percakapan tinggal.',
    phrases: [
      {
        title: 'Asal dan tempat tinggal',
        entries: [
          { english: 'Where are you from?', indonesian: 'Kamu berasal dari mana?' },
          { english: 'I am from Bandung.', indonesian: 'Aku berasal dari Bandung.' },
          { english: 'Where do you live?', indonesian: 'Kamu tinggal di mana?' },
          { english: 'I live in Surabaya.', indonesian: 'Aku tinggal di Surabaya.' },
          { english: 'I live next door.', indonesian: 'Aku tinggal di rumah sebelah.' },
        ],
      },
      {
        title: 'Tinggal bersama keluarga',
        entries: [
          { english: 'Who do you live with?', indonesian: 'Kamu tinggal bersama siapa?' },
          { english: 'I live with my aunt.', indonesian: 'Aku tinggal bersama bibiku.' },
          { english: 'I live with my grandparents.', indonesian: 'Aku tinggal bersama kakek dan nenekku.' },
          { english: 'This is our grandparents’ house.', indonesian: 'Ini rumah kakek dan nenek kami.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'Where are you from?' },
      {
        speaker: 'Guest',
        before: 'I am from ',
        blank: { label: 'Kota asal tokoh tamu', example: 'Bandung' },
        after: '.',
      },
      { speaker: 'Host', before: 'Where do you live now?' },
      {
        speaker: 'Guest',
        before: 'I live ',
        blank: { label: 'Tempat tinggal tokoh tamu', example: 'next door' },
        after: '.',
      },
      { speaker: 'Host', before: 'Who do you live with?' },
      {
        speaker: 'Guest',
        before: 'I live with my ',
        blank: { label: 'Anggota keluarga serumah tokoh tamu', example: 'grandparents' },
        after: '. How about you?',
      },
      {
        speaker: 'Host',
        before: 'I live with my ',
        blank: { label: 'Anggota keluarga serumah tokoh pemandu', example: 'aunt' },
        after: '.',
      },
    ],
    quiz: [
      {
        id: 'english-where-we-live-ask-home',
        prompt: 'Pertanyaan mana yang menanyakan tempat tinggal, bukan asal?',
        options: ['Where are you from?', 'Who do you live with?', 'Where do you live?'],
        correctAnswer: 'Where do you live?',
        explanation: 'Where do you live? menanyakan tempat tinggal. Where are you from? menanyakan asal.',
      },
      {
        id: 'english-where-we-live-origin',
        prompt: 'Tokohmu berasal dari Bandung. Bagaimana cara menyebutkan asal tokohmu?',
        options: ['I live in Bandung.', 'I am from Bandung.', 'I live next door.'],
        correctAnswer: 'I am from Bandung.',
        explanation: 'Gunakan from untuk menyebut asal. Live in berarti tinggal di suatu tempat.',
      },
      {
        id: 'english-where-we-live-next-door',
        prompt: 'Tokohmu tinggal di rumah sebelah. Apa yang kamu katakan?',
        options: ['I live next door.', 'This is our house.', 'I live with my aunt.'],
        correctAnswer: 'I live next door.',
        explanation: 'Next door berarti di rumah sebelah. With my aunt berarti bersama bibiku.',
      },
      {
        id: 'english-where-we-live-who-with',
        prompt: 'Bagaimana cara menanyakan dengan siapa seseorang tinggal?',
        options: ['Who is she?', 'Where do you live?', 'Who do you live with?'],
        correctAnswer: 'Who do you live with?',
        explanation: 'Who berarti siapa dan with berarti bersama. Pertanyaan ini menanyakan teman atau keluarga yang tinggal serumah.',
      },
      {
        id: 'english-where-we-live-answer-who',
        prompt: 'Tokohmu tinggal bersama kakek dan nenek. Bagaimana kamu menjawab “Who do you live with?”',
        options: ['I live next door.', 'I live with my grandparents.', 'I live with my aunt.'],
        correctAnswer: 'I live with my grandparents.',
        explanation: 'I live with berarti “Aku tinggal bersama.” Grandparents berarti kakek dan nenek.',
      },
    ],
  },
  ...FAMILY_PRACTICE_LESSONS,
  ...HOME_ACTIVITIES_LESSONS,
  ...HOUSE_TOUR_LESSONS,
  ...HOME_REVIEW_LESSONS,
];

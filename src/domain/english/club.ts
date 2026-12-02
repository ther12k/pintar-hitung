// Misi pemanasan singkat untuk setiap pelajaran. Tidak dikoreksi otomatis
// selain memberi petunjuk, dan tidak ada nilai yang disimpan.
export type ClubTopicId = 'hello' | 'family' | 'home';

export interface ClubTopic {
  id: ClubTopicId;
  label: string;
}

export const CLUB_TOPICS: ClubTopic[] = [
  { id: 'hello', label: 'Kenalan' },
  { id: 'family', label: 'Keluarga' },
  { id: 'home', label: 'Di rumah' },
];

export interface ClubMission {
  topic: ClubTopicId;
  title: string;
  prompt: string;
  choices: [string, string];
  answer: string;
  hint: string;
  payoff: string;
}

export const CLUB_MISSIONS: Partial<Record<string, ClubMission>> = {
  'english-introductions': {
    topic: 'hello',
    title: 'Kartu misteri',
    prompt: 'Boneka tangan menyapamu dan bertanya, “What is your name?” Kartu misterimu bertuliskan Dito. Apa jawabanmu?',
    choices: ['My name is Dito.', 'How old are you?'],
    answer: 'My name is Dito.',
    hint: 'Boneka itu menanyakan nama, bukan umur. Sebut nama di kartumu dengan My name is …',
    payoff: 'Bagus! Sekarang balas bertanya pada boneka: How old are you?',
  },
  'english-favorite-activities': {
    topic: 'hello',
    title: 'Raket ajaib',
    prompt: 'Raket ajaibmu hanya mau terbang kalau kamu menyebut kegiatan kesukaanmu: bulu tangkis. Apa katamu?',
    choices: ['What’s your favorite activity?', 'I like playing badminton.'],
    answer: 'I like playing badminton.',
    hint: 'Raket itu menunggu jawaban tentang kesukaanmu, bukan pertanyaan baru. I like berarti aku suka.',
    payoff: 'Raketnya terbang! Tanyakan pada teman: What do you like doing after school?',
  },
  'english-my-family': {
    topic: 'family',
    title: 'Foto keluarga',
    prompt: 'Kamu memegang foto ibumu. Temanmu menunjuk foto itu dan bertanya, “Who is she?” Apa jawabanmu?',
    choices: ['He is my little brother.', 'She is my mother.'],
    answer: 'She is my mother.',
    hint: 'Foto itu ibumu, seorang perempuan. Pakai She is untuk perempuan.',
    payoff: 'Tunjuk satu foto lagi dan tanya temanmu: Who is he?',
  },
  'english-where-we-live': {
    topic: 'family',
    title: 'Rumah kardus',
    prompt: 'Kamu bermain rumah-rumahan. Rumah mainanmu persis di sebelah rumah mainan temanmu. Ia bertanya, “Where do you live?” Apa jawabanmu?',
    choices: ['I live next door.', 'I live in Surabaya.'],
    answer: 'I live next door.',
    hint: 'Rumahmu persis bersebelahan dengan rumah temanmu. Next door berarti di sebelah.',
    payoff: 'Temanmu tersenyum. Tanyakan balik: Who do you live with?',
  },
  'english-family-clues': {
    topic: 'family',
    title: 'Tamu pembawa kue',
    prompt: 'Tamu datang membawa kue. Petunjuknya: ia saudara perempuan ibumu. Siapa dia?',
    choices: ['You are my uncle!', 'You are my aunt!'],
    answer: 'You are my aunt!',
    hint: 'Saudara perempuan dari ibu atau ayah disebut aunt. Paman disebut uncle.',
    payoff: 'Benar! Beri petunjuk baru untuk temanmu: my father’s brother.',
  },
  'english-family-origins': {
    topic: 'family',
    title: 'Koper perjalanan',
    prompt: 'Keluarga tokoh rekaanmu berasal dari Padang. Temanmu bertanya, “Where is your family from?” Apa jawabanmu?',
    choices: ['We are from Padang.', 'My family is from Tanjung Pinang.'],
    answer: 'We are from Padang.',
    hint: 'Sebut kota asal keluargamu: Padang. We are from … berarti kami berasal dari …',
    payoff: 'Koper terbuka! Ceritakan satu kerabat: My aunt is from Makassar.',
  },
  'english-family-count': {
    topic: 'family',
    title: 'Hitung orang di foto',
    prompt: 'Di foto mainan ada ayah, kakak perempuan, dan kamu. Temanmu bertanya, “How many people are in your family?” Apa jawabanmu?',
    choices: ['There are three people in my family.', 'There are four people in my family.'],
    answer: 'There are three people in my family.',
    hint: 'Hitung satu per satu: ayah, kakak perempuan, kamu. Ada tiga orang.',
    payoff: 'Tepat! Sebutkan mereka: My father, my sister, and me.',
  },
  'english-helping-at-home': {
    topic: 'home',
    title: 'Topi pesulap',
    prompt: 'Topi pesulap mengeluarkan sebuah sapu. Ia meminta kalimat ajaib: kamu mau membantu menyapu lantai. Apa kalimatnya?',
    choices: ['I can take out the trash.', 'I can sweep the floor.'],
    answer: 'I can sweep the floor.',
    hint: 'Yang keluar dari topi adalah sapu, bukan tempat sampah. Sweep the floor berarti menyapu lantai.',
    payoff: 'Topi itu berputar! Tawarkan bantuan pada teman: Can I help?',
  },
  'english-family-vlog': {
    topic: 'home',
    title: 'Kamera vlog',
    prompt: 'Kamu merekam vlog. Di depanmu, kedua sepupumu sedang mengelap jendela. Apa yang kamu ucapkan ke kamera?',
    choices: ['They are wiping the windows.', 'She is washing the dishes.'],
    answer: 'They are wiping the windows.',
    hint: 'Pengelap jendela ada dua orang, jadi pakai They are. Mengelap adalah wiping.',
    payoff: 'Vlogmu siap tayang! Tambahkan satu kalimat: We are cleaning the house together.',
  },
  'english-what-are-you-doing': {
    topic: 'home',
    title: 'Telepon mainan',
    prompt: 'Temanmu menelepon lewat telepon mainan dan bertanya, “What are you doing?” Kamu sedang mengepel lantai. Apa jawabanmu?',
    choices: ['I’m sweeping the floor.', 'I’m mopping the floor.'],
    answer: 'I’m mopping the floor.',
    hint: 'Kamu memakai pel, bukan sapu. Mengepel dalam bahasa Inggris adalah mopping.',
    payoff: 'Percakapan lancar! Tanyakan pada teman: What are you doing?',
  },
  'english-rooms-around-the-house': {
    topic: 'home',
    title: 'Petak umpet',
    prompt: 'Kamu bermain petak umpet. Adik laki-lakimu bersembunyi di halaman belakang. Temanmu bertanya, “Where is your brother?” Apa jawabanmu?',
    choices: ['He is in the living room.', 'He is in the backyard.'],
    answer: 'He is in the backyard.',
    hint: 'Adikmu bersembunyi di halaman belakang. Backyard berarti halaman belakang.',
    payoff: 'Ketemu! Sekarang giliran kamu bertanya: Where are your parents?',
  },
  'english-getting-ready-for-eid': {
    topic: 'home',
    title: 'Dapur sibuk',
    prompt: 'Di dapur, bibimu sedang memasak ketupat. Temanmu bertanya, “Where is your aunt?” Apa jawabanmu?',
    choices: ['She is in the kitchen.', 'She is cooking ketupat.'],
    answer: 'She is in the kitchen.',
    hint: 'Pertanyaannya diawali Where, jadi jawabannya tempat. Dapur adalah kitchen.',
    payoff: 'Temanmu mengangguk. Tambahkan: She is cooking ketupat.',
  },
  'english-house-tour': {
    topic: 'home',
    title: 'Tur pertama',
    prompt: 'Temanmu datang ke rumahmu untuk ikut tur. Ia baru saja sampai di pintu. Apa sapaan pembuka turmu?',
    choices: ['Thanks for joining the tour.', 'Welcome to my home.'],
    answer: 'Welcome to my home.',
    hint: 'Temanmu baru tiba di pintu. Kata selamat datang dipakai di awal tur.',
    payoff: 'Tur dimulai! Ajak temanmu: Let’s start in the living room.',
  },
  'english-chore-chart': {
    topic: 'home',
    title: 'Hitung centang',
    prompt: 'Jadwal tugas memakai gambar. Di kolom Rio ada dua tanda centang. Temanmu bertanya, “How many chores does Rio have?” Apa jawabanmu?',
    choices: ['Three.', 'Two.'],
    answer: 'Two.',
    hint: 'Hitung tanda centang di kolom Rio: menyapu lantai dan menyiram tanaman. Ada dua.',
    payoff: 'Benar! Di jadwal pelajaran ini, kolom Nisa punya tiga tanda centang. Coba hitung.',
  },
  'english-getting-the-house-ready': {
    topic: 'home',
    title: 'Sikat dan sabun',
    prompt: 'Kamu menemukan sikat dan sabun pembersih di kamar mandi. Kegiatan apa yang sedang dilakukan di sana?',
    choices: ['cleaning the bathroom', 'watering the plants'],
    answer: 'cleaning the bathroom',
    hint: 'Sabun pembersih dipakai untuk membersihkan, dan tempatnya kamar mandi. Bathroom berarti kamar mandi.',
    payoff: 'Kamar mandi berkilau! Sebutkan satu tugas lagi: mopping the floor.',
  },
  'english-everyone-helps-at-home': {
    topic: 'home',
    title: 'Dua sisi kartu',
    prompt: 'Kartumu punya dua sisi. Sisi pertama: kamu menyiapkan meja makan sekarang. Sisi kedua: kamu menyiapkan meja makan setiap hari. Kalimat mana untuk sisi kedua?',
    choices: ['I set the table every day.', 'I am setting the table right now.'],
    answer: 'I set the table every day.',
    hint: 'Sisi kedua menceritakan kebiasaan setiap hari. Every day berarti setiap hari.',
    payoff: 'Kartu lengkap! Bacakan kedua sisi dengan suara yang berbeda.',
  },
};

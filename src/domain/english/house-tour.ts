import type { EnglishLesson } from './curriculum';

export const HOUSE_TOUR_LESSONS: EnglishLesson[] = [
  // Hlm. 65–67: nama bagian rumah, letak anggota keluarga, dan benda di tiap ruangan.
  {
    id: 'english-rooms-around-the-house',
    title: 'Rooms Around the House',
    summary: 'Kenali bagian rumah dan jawab pertanyaan tentang lokasi anggota keluarga.',
    phrases: [
      {
        title: 'Ruangan dan halaman',
        entries: [
          { english: 'kitchen', indonesian: 'dapur' },
          { english: 'dining room', indonesian: 'ruang makan' },
          { english: 'living room', indonesian: 'ruang keluarga' },
          { english: 'bedroom', indonesian: 'kamar tidur' },
          { english: 'bathroom', indonesian: 'kamar mandi' },
          { english: 'garden', indonesian: 'kebun atau taman' },
          { english: 'front yard', indonesian: 'halaman depan' },
          { english: 'backyard', indonesian: 'halaman belakang' },
        ],
      },
      {
        title: 'Tanya di mana seseorang berada',
        entries: [
          { english: 'Where are your parents?', indonesian: 'Di mana orang tuamu?' },
          { english: 'They are in the living room.', indonesian: 'Mereka ada di ruang keluarga.' },
          { english: 'Where is your brother?', indonesian: 'Di mana saudara laki-lakimu?' },
          { english: 'He is in the backyard.', indonesian: 'Dia ada di halaman belakang. (laki-laki)' },
          { english: 'The bed is in the bedroom.', indonesian: 'Tempat tidurnya ada di kamar tidur.' },
          { english: 'We eat dinner in the dining room.', indonesian: 'Kami makan malam di ruang makan.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'Where are your parents?' },
      {
        speaker: 'Guest',
        before: 'They are in the ',
        blank: { label: 'Tempat orang tua tamu', example: 'living room' },
        after: '. Where is your brother?',
      },
      {
        speaker: 'Host',
        before: 'He is in the ',
        blank: { label: 'Tempat saudara laki-laki pemandu', example: 'backyard' },
        after: '. Where are you?',
      },
      {
        speaker: 'Guest',
        before: 'I am in the ',
        blank: { label: 'Tempat tokoh tamu', example: 'kitchen' },
        after: '.',
      },
    ],
    quiz: [
      {
        id: 'english-rooms-around-the-house-bedroom',
        prompt: 'Kamu menata rumah untuk cerita. Di ruangan mana kamu bisa meletakkan tempat tidur dan bantal?',
        options: ['bathroom', 'bedroom', 'dining room'],
        correctAnswer: 'bedroom',
        explanation: 'Bed berarti tempat tidur. Bedroom berarti kamar tidur.',
      },
      {
        id: 'english-rooms-around-the-house-dining',
        prompt: 'Kamu menata meja di ruangan tempat keluarga makan bersama. Apa nama ruangan itu dalam bahasa Inggris?',
        options: ['garden', 'living room', 'dining room'],
        correctAnswer: 'dining room',
        explanation: 'Dining room berarti ruang makan, sedangkan living room berarti ruang keluarga.',
      },
      {
        id: 'english-rooms-around-the-house-backyard',
        prompt: 'Kamu ingin menyebut halaman di belakang rumah. Ungkapan mana yang tepat?',
        options: ['backyard', 'front yard', 'bathroom'],
        correctAnswer: 'backyard',
        explanation: 'Backyard berarti halaman belakang. Front yard berarti halaman depan.',
      },
      {
        id: 'english-rooms-around-the-house-where',
        prompt: 'Kamu ingin menanyakan letak orang tua temanmu. Apa yang kamu ucapkan?',
        options: ['What are your parents doing?', 'Where are your parents?', 'Where is your brother?'],
        correctAnswer: 'Where are your parents?',
        explanation: 'Where menanyakan tempat. Parents berarti orang tua, jadi gunakan where are.',
      },
      {
        id: 'english-rooms-around-the-house-reply',
        prompt: 'Dalam cerita, orang tua tokoh sedang berada di ruang keluarga. Kalimat mana yang menyebutkan letak mereka?',
        options: ['He is in the living room.', 'They are in the kitchen.', 'They are in the living room.'],
        correctAnswer: 'They are in the living room.',
        explanation: 'They menunjuk kedua orang tua. In the living room berarti di ruang keluarga.',
      },
    ],
  },
  // Hlm. 68–69: kegiatan dan tempat saat keluarga menyiapkan Idulfitri.
  {
    id: 'english-getting-ready-for-eid',
    title: 'Getting Ready for Eid',
    summary: 'Ceritakan apa yang dilakukan anggota keluarga dan di mana mereka melakukannya.',
    phrases: [
      {
        title: 'Tanya tentang orang, tempat, dan kegiatan',
        entries: [
          { english: 'We are getting ready for Eid al-Fitr.', indonesian: 'Kami sedang bersiap untuk Idulfitri.' },
          { english: 'What is your aunt doing?', indonesian: 'Bibimu sedang apa?' },
          { english: 'Where is your aunt?', indonesian: 'Di mana bibimu?' },
          { english: 'What are your cousins doing in the living room?', indonesian: 'Apa yang sedang dilakukan para sepupumu di ruang keluarga?' },
        ],
      },
      {
        title: 'Sebutkan kegiatan dan tempatnya',
        entries: [
          { english: 'My aunt is cooking ketupat in the kitchen.', indonesian: 'Bibiku sedang memasak ketupat di dapur.' },
          { english: 'My brother is making the bed in the bedroom.', indonesian: 'Saudara laki-lakiku sedang merapikan tempat tidur di kamar tidur.' },
          { english: 'My cousins are dusting the furniture in the living room.', indonesian: 'Sepupu-sepupuku sedang membersihkan debu dari perabot di ruang keluarga.' },
          { english: 'They are working together.', indonesian: 'Mereka sedang bekerja sama.' },
        ],
      },
    ],
    dialogue: [
      { speaker: 'Host', before: 'What are you doing today?' },
      { speaker: 'Guest', before: 'I am helping my family. We are getting ready for Eid al-Fitr.' },
      { speaker: 'Host', before: 'What is your aunt doing?' },
      {
        speaker: 'Guest',
        before: 'She is ',
        blank: { label: 'Kegiatan bibi di dapur', example: 'cooking ketupat' },
        after: ' in the kitchen. What about your cousins?',
      },
      {
        speaker: 'Host',
        before: 'They are ',
        blank: { label: 'Kegiatan para sepupu di ruang keluarga', example: 'dusting the furniture' },
        after: ' in the living room.',
      },
      { speaker: 'Guest', before: 'It’s easier when we work together.' },
    ],
    quiz: [
      {
        id: 'english-getting-ready-for-eid-activity',
        prompt: 'Kamu sudah tahu bibi ada di dapur. Kamu ingin tahu apa yang sedang dilakukan bibi. Apa pertanyaanmu?',
        options: ['Where is your aunt?', 'Where are your cousins?', 'What is your aunt doing?'],
        correctAnswer: 'What is your aunt doing?',
        explanation: 'What is … doing? menanyakan kegiatan. Where is …? menanyakan letak.',
      },
      {
        id: 'english-getting-ready-for-eid-place',
        prompt: 'Lengkapi kalimat: My aunt is cooking ketupat … the kitchen.',
        options: ['in', 'from', 'with'],
        correctAnswer: 'in',
        explanation: 'In the kitchen menjelaskan tempat kegiatan: di dapur.',
      },
      {
        id: 'english-getting-ready-for-eid-dusting',
        prompt: 'Dua sepupu sedang membersihkan debu dari perabot di ruang keluarga. Kalimat mana yang tepat?',
        options: ['They are dusting the furniture in the kitchen.', 'They are dusting the furniture in the living room.', 'They are wiping the windows in the living room.'],
        correctAnswer: 'They are dusting the furniture in the living room.',
        explanation: 'Dusting the furniture berarti membersihkan debu dari perabot. In the living room menyebutkan tempatnya.',
      },
      {
        id: 'english-getting-ready-for-eid-read-place',
        prompt: 'Baca: “My brother is making the bed in the bedroom.” Di mana kegiatan itu dilakukan?',
        options: ['in the living room', 'in the garden', 'in the bedroom'],
        correctAnswer: 'in the bedroom',
        explanation: 'Making the bed menyatakan kegiatan. In the bedroom menyatakan tempat.',
      },
      {
        id: 'english-getting-ready-for-eid-together',
        prompt: 'Pilih kalimat yang berarti “Mereka sedang bekerja sama”.',
        options: ['They are working together.', 'They are in the kitchen.', 'She is cooking ketupat.'],
        correctAnswer: 'They are working together.',
        explanation: 'Working together berarti bekerja sama. Together berarti bersama.',
      },
    ],
  },
  // Hlm. 70: pahami cerita dan lengkapi tur rumah dengan kegiatan tokoh rekaan.
  {
    id: 'english-house-tour',
    title: 'Come on a House Tour',
    summary: 'Baca cerita tur rumah, lalu lengkapi tur singkat yang menceritakan ruangan dan kegiatan.',
    phrases: [
      {
        title: 'Pandu tur dari awal sampai akhir',
        entries: [
          { english: 'Welcome to my home.', indonesian: 'Selamat datang di rumahku.' },
          { english: 'Let’s start in the living room.', indonesian: 'Mari mulai dari ruang keluarga.' },
          { english: 'Next, let’s visit the kitchen.', indonesian: 'Berikutnya, mari kita lihat dapur.' },
          { english: 'Now let’s go outside.', indonesian: 'Sekarang mari kita keluar.' },
          { english: 'Thanks for joining the tour.', indonesian: 'Terima kasih sudah ikut tur.' },
        ],
      },
      {
        title: 'Baca cerita tur rumah',
        entries: [
          { english: 'First, we visit the living room. My grandmother is dusting the table.', indonesian: 'Pertama, kami melihat ruang keluarga. Nenekku sedang membersihkan debu dari meja.' },
          { english: 'Next, we visit the kitchen. My brother is washing the dishes.', indonesian: 'Berikutnya, kami melihat dapur. Saudara laki-lakiku sedang mencuci piring.' },
          { english: 'We finish in the garden. My cousins are watering the plants.', indonesian: 'Kami mengakhiri tur di taman. Sepupu-sepupuku sedang menyiram tanaman.' },
        ],
      },
    ],
    dialogue: [
      {
        speaker: 'Host',
        before: 'Welcome to my home! Let’s start in the ',
        blank: { label: 'Ruangan pertama dalam tur', example: 'living room' },
        after: '.',
      },
      { speaker: 'Guest', before: 'Who is in this room?' },
      {
        speaker: 'Host',
        before: 'My ',
        blank: { label: 'Satu anggota keluarga di ruangan pertama', example: 'grandmother' },
        after: ' is here. Next, let’s visit the kitchen.',
      },
      {
        speaker: 'Guest',
        before: 'Your brother is ',
        blank: { label: 'Kegiatan saudara laki-laki di dapur', example: 'washing the dishes' },
        after: '.',
      },
      {
        speaker: 'Host',
        before: 'Now let’s go outside. My cousins are in the ',
        blank: { label: 'Tempat para sepupu di luar rumah', example: 'garden' },
        after: '. Thanks for joining the tour.',
      },
      { speaker: 'Guest', before: 'Thanks for showing me around!' },
    ],
    quiz: [
      {
        id: 'english-house-tour-welcome',
        prompt: 'Kamu akan memulai tur rumah untuk menyambut teman. Pilih kalimat pembuka.',
        options: ['Thanks for joining the tour.', 'Welcome to my home.', 'My brother is washing the dishes.'],
        correctAnswer: 'Welcome to my home.',
        explanation: 'Welcome to my home berarti “Selamat datang di rumahku”. Gunakan untuk menyambut tamu di awal tur.',
      },
      {
        id: 'english-house-tour-detail',
        prompt: 'Baca: “My grandmother is dusting the table in the living room.” Apa yang sedang dilakukan nenek?',
        options: ['washing the dishes', 'watering the plants', 'dusting the table'],
        correctAnswer: 'dusting the table',
        explanation: 'Dusting the table berarti membersihkan debu dari meja. In the living room menunjukkan tempatnya.',
      },
      {
        id: 'english-house-tour-order',
        prompt: 'Baca: “First, we visit the living room. Next, we visit the kitchen.” Ke mana rombongan pergi setelah ruang keluarga?',
        options: ['the kitchen', 'the living room', 'the garden'],
        correctAnswer: 'the kitchen',
        explanation: 'First berarti pertama. Next berarti berikutnya, yaitu giliran dapur dalam cerita ini.',
      },
      {
        id: 'english-house-tour-read-who',
        prompt: 'Baca: “My brother is in the kitchen. My cousins are watering the plants in the garden.” Siapa yang sedang menyiram tanaman?',
        options: ['my aunt', 'my cousins', 'my brother'],
        correctAnswer: 'my cousins',
        explanation: 'My cousins berarti sepupu-sepupuku. Mereka yang disebut sebelum are watering the plants.',
      },
      {
        id: 'english-house-tour-close',
        prompt: 'Tur sudah selesai. Apa yang kamu ucapkan untuk berterima kasih kepada peserta tur?',
        options: ['Let’s start in the living room.', 'Next, let’s visit the kitchen.', 'Thanks for joining the tour.'],
        correctAnswer: 'Thanks for joining the tour.',
        explanation: 'Thanks for joining the tour berarti “Terima kasih sudah ikut tur”. Pakai saat menutup tur.',
      },
    ],
  },
];

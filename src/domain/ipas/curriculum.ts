export type IpasVisual =
  | 'egg' | 'whale' | 'duck' | 'fish' | 'caterpillar' | 'pupa' | 'butterfly'
  | 'bee' | 'bee-egg' | 'bee-larva' | 'bee-pupa'
  | 'frog-eggs' | 'tadpole' | 'tadpole-legs' | 'froglet' | 'frog' | 'cricket-nymph' | 'cricket';

export interface ObservationCard {
  id: string;
  title: string;
  visual: IpasVisual;
  detail: string;
}

export interface ObservationGroup {
  title: string;
  layout: 'compare' | 'sequence';
  cards: readonly ObservationCard[];
}

export type IpasActivity =
  | {
      kind: 'sequence';
      title: string;
      stages: readonly ObservationCard[];
      hint: string;
      explanation: string;
    }
  | {
      kind: 'classify';
      title: string;
      categories: readonly string[];
      items: readonly {
        id: string;
        text: string;
        visual: IpasVisual;
        category: number;
        hint: string;
        explanation: string;
      }[];
    };

export interface IpasQuestion {
  prompt: string;
  choices: readonly string[];
  correctIndex: number;
  explanation: string;
}

export interface IpasLesson {
  id: string;
  title: string;
  summary: string;
  pages: string;
  observations: readonly ObservationGroup[];
  activity: IpasActivity;
  reflection: string;
  quiz: readonly IpasQuestion[];
}

interface IpasChapter {
  id: string;
  label: string;
  title: string;
  summary: string;
  lessons: readonly IpasLesson[];
}

const butterflyStages: readonly ObservationCard[] = [
  { id: 'telur', title: 'Telur', visual: 'egg', detail: 'Kupu-kupu betina meletakkan telur, biasanya di daun.' },
  { id: 'ulat', title: 'Ulat (larva)', visual: 'caterpillar', detail: 'Telur menetas menjadi ulat. Ulat makan daun dan tumbuh.' },
  { id: 'kepompong', title: 'Kepompong (pupa)', visual: 'pupa', detail: 'Dari luar tampak diam, tetapi tubuh kupu-kupu berubah di dalamnya.' },
  { id: 'kupu-dewasa', title: 'Kupu-kupu dewasa', visual: 'butterfly', detail: 'Kupu-kupu bersayap keluar dari kepompong. Siklus dapat dimulai lagi saat kupu-kupu bertelur.' },
];

const frogStages: readonly ObservationCard[] = [
  { id: 'telur', title: 'Telur', visual: 'frog-eggs', detail: 'Telur katak berada di air, biasanya dalam kelompok.' },
  { id: 'berudu', title: 'Berudu', visual: 'tadpole', detail: 'Berudu menetas dan berenang dengan ekornya. Kakinya belum tumbuh.' },
  { id: 'berudu-dua-kaki', title: 'Berudu berkaki dua', visual: 'tadpole-legs', detail: 'Dua kaki belakang mulai tumbuh. Berudu masih hidup di air.' },
  { id: 'katak-muda', title: 'Katak muda', visual: 'froglet', detail: 'Kaki depan tumbuh, sehingga ada empat kaki. Ekornya makin pendek.' },
  { id: 'katak-dewasa', title: 'Katak dewasa', visual: 'frog', detail: 'Ekornya sudah hilang. Katak dewasa dapat kembali ke air untuk bertelur.' },
];

export const IPAS_CHAPTERS: readonly IpasChapter[] = [
  {
    id: 'ipas-siklus-hidup',
    label: 'Bab 2',
    title: 'Siklus Hidup Makhluk Hidup',
    summary: 'Jelajahi bagaimana hewan memulai hidup, tumbuh, dan berubah bentuk.',
    lessons: [
      {
        id: 'ipas-cara-hewan-lahir',
        title: 'Bagaimana hewan memulai hidup?',
        summary: 'Bandingkan cara paus, bebek, dan guppy memulai hidupnya.',
        pages: '47–49',
        observations: [
          {
            title: 'Di mana anak hewan berkembang?',
            layout: 'compare',
            cards: [
              { id: 'paus', title: 'Paus · vivipar', visual: 'whale', detail: 'Anak paus berkembang di dalam tubuh induknya, lalu dilahirkan. Setelah lahir, bayi paus menyusu.' },
              { id: 'bebek', title: 'Bebek · ovipar', visual: 'duck', detail: 'Induk bebek bertelur. Anak bebek berkembang di dalam telur di luar tubuh induk, lalu menetas.' },
              { id: 'guppy', title: 'Guppy · ovovivipar', visual: 'fish', detail: 'Pada contoh guppy di buku, telur tetap di dalam tubuh induk sampai menetas. Anak keluar dalam keadaan hidup.' },
            ],
          },
        ],
        activity: {
          kind: 'classify',
          title: 'Kelompokkan dari petunjuknya',
          categories: ['Vivipar', 'Ovipar', 'Ovovivipar'],
          items: [
            { id: 'bebek', text: 'Bebek: telurnya menetas di luar tubuh induk.', visual: 'duck', category: 1, hint: 'Perhatikan tempat telur menetas: di luar tubuh induk.', explanation: 'Bebek bertelur dan telurnya menetas di luar tubuh induk. Ini ovipar.' },
            { id: 'guppy', text: 'Guppy: telur menetas di dalam tubuh induk sebelum anak keluar.', visual: 'fish', category: 2, hint: 'Ada telur, tetapi telur itu tidak diletakkan di luar tubuh induk.', explanation: 'Telur menetas di dalam tubuh induk. Dalam contoh buku ini, guppy termasuk ovovivipar.' },
            { id: 'paus', text: 'Paus: bayi lahir dari induknya lalu menyusu.', visual: 'whale', category: 0, hint: 'Bayi paus dilahirkan, bukan menetas dari telur.', explanation: 'Paus melahirkan anak. Ini vivipar.' },
          ],
        },
        reflection: 'Bebek dan guppy sama-sama punya telur. Apa perbedaan tempat telur keduanya menetas?',
        quiz: [
          { prompt: 'Di mana telur bebek menetas?', choices: ['Di luar tubuh induk', 'Di dalam tubuh induk', 'Bebek tidak menetas dari telur'], correctIndex: 0, explanation: 'Bebek meletakkan telur di luar tubuhnya. Anak bebek menetas dari telur itu.' },
          { prompt: 'Mengapa paus termasuk vivipar?', choices: ['Karena hidup di air', 'Karena melahirkan anak', 'Karena telurnya menetas di luar tubuh'], correctIndex: 1, explanation: 'Yang menentukan kelompok ini adalah cara anak lahir, bukan tempat hidupnya.' },
          { prompt: 'Petunjuk mana yang cocok dengan ovovivipar?', choices: ['Telur menetas di luar induk', 'Anak selalu lahir dari telur yang dierami di sarang', 'Telur menetas di dalam tubuh induk sebelum anak keluar'], correctIndex: 2, explanation: 'Pada ovovivipar, telur tetap di dalam tubuh induk hingga menetas.' },
        ],
      },
      {
        id: 'ipas-metamorfosis-kupu-dan-lebah',
        title: 'Dari ulat menjadi kupu-kupu',
        summary: 'Ikuti metamorfosis sempurna kupu-kupu dan bandingkan dengan lebah.',
        pages: '50–52 dan 55–56',
        observations: [
          { title: 'Empat tahap pada kupu-kupu', layout: 'sequence', cards: butterflyStages },
          {
            title: 'Lebah juga mengalami tahap pupa',
            layout: 'sequence',
            cards: [
              { id: 'telur', title: 'Telur', visual: 'bee-egg', detail: 'Lebah ratu meletakkan telur di sel sarang.' },
              { id: 'larva', title: 'Larva', visual: 'bee-larva', detail: 'Setelah menetas, larva diberi makan oleh lebah pekerja.' },
              { id: 'pupa', title: 'Pupa', visual: 'bee-pupa', detail: 'Tubuh lebah mulai terbentuk di dalam sel sarang yang tertutup.' },
              { id: 'lebah-dewasa', title: 'Lebah dewasa', visual: 'bee', detail: 'Lebah dewasa keluar dari sel setelah tubuhnya terbentuk.' },
            ],
          },
        ],
        activity: {
          kind: 'sequence',
          title: 'Susun siklus kupu-kupu',
          stages: butterflyStages,
          hint: 'Mulai dari telur. Ulat makan dan tumbuh sebelum masuk tahap kepompong.',
          explanation: 'Telur menetas menjadi ulat. Ulat menjadi kepompong, lalu kupu-kupu dewasa keluar.',
        },
        reflection: 'Kepompong terlihat diam. Apa yang sebenarnya sedang terjadi di dalamnya?',
        quiz: [
          { prompt: 'Tahap apa yang datang tepat setelah ulat?', choices: ['Telur', 'Kupu-kupu dewasa', 'Kepompong'], correctIndex: 2, explanation: 'Ulat masuk tahap pupa, yang dikenal sebagai kepompong, sebelum menjadi kupu-kupu dewasa.' },
          { prompt: 'Apa yang dilakukan ulat saat tumbuh?', choices: ['Makan daun', 'Bertelur', 'Terbang mencari bunga'], correctIndex: 0, explanation: 'Pada tahap larva, ulat makan daun untuk tumbuh. Ulat belum menjadi kupu-kupu bersayap.' },
          { prompt: 'Apa persamaan siklus kupu-kupu dan lebah?', choices: ['Keduanya melewati tahap berudu', 'Keduanya melewati tahap pupa', 'Keduanya langsung dewasa setelah menetas'], correctIndex: 1, explanation: 'Kupu-kupu dan lebah sama-sama melewati telur, larva, pupa, dan dewasa.' },
        ],
      },
      {
        id: 'ipas-siklus-katak',
        title: 'Dari berudu menjadi katak',
        summary: 'Amati kapan kaki tumbuh dan apa yang terjadi pada ekor.',
        pages: '53–55',
        observations: [{ title: 'Perubahan bentuk katak', layout: 'sequence', cards: frogStages }],
        activity: {
          kind: 'sequence',
          title: 'Susun perubahan tubuh katak',
          stages: frogStages,
          hint: 'Berudu menetas tanpa kaki. Dua kaki belakang tumbuh sebelum kaki depan.',
          explanation: 'Telur menetas menjadi berudu, lalu kaki belakang dan depan tumbuh. Ekor menghilang saat katak menjadi dewasa.',
        },
        reflection: 'Bandingkan berudu dengan katak dewasa. Apa dua perubahan tubuh yang bisa kamu sebutkan?',
        quiz: [
          { prompt: 'Bagian apa yang dipakai berudu yang baru menetas untuk berenang?', choices: ['Kaki belakang', 'Ekor', 'Sayap'], correctIndex: 1, explanation: 'Berudu yang baru menetas belum berkaki. Ia menggerakkan ekornya untuk berenang.' },
          { prompt: 'Kaki mana yang tumbuh lebih dulu pada berudu?', choices: ['Kaki depan', 'Kaki depan dan belakang bersamaan', 'Kaki belakang'], correctIndex: 2, explanation: 'Dua kaki belakang muncul lebih dulu. Kaki depan tumbuh kemudian.' },
          { prompt: 'Apa yang terjadi pada ekor saat katak tumbuh dewasa?', choices: ['Ekornya memendek lalu hilang', 'Ekornya semakin panjang', 'Ekornya tidak berubah'], correctIndex: 0, explanation: 'Ekor berudu memendek saat menjadi katak muda, lalu hilang saat dewasa.' },
        ],
      },
      {
        id: 'ipas-metamorfosis-jangkrik',
        title: 'Jangkrik tumbuh tanpa pupa',
        summary: 'Bandingkan metamorfosis sempurna dan tidak sempurna pada serangga.',
        pages: '57–59',
        observations: [
          {
            title: 'Tiga tahap pada jangkrik',
            layout: 'sequence',
            cards: [
              { id: 'telur', title: 'Telur', visual: 'egg', detail: 'Telur jangkrik menetas menjadi nimfa.' },
              { id: 'nimfa', title: 'Nimfa', visual: 'cricket-nymph', detail: 'Nimfa mirip jangkrik dewasa, tetapi lebih kecil dan belum punya sayap yang berkembang. Nimfa berganti kulit saat tumbuh.' },
              { id: 'jangkrik-dewasa', title: 'Jangkrik dewasa', visual: 'cricket', detail: 'Nimfa tumbuh menjadi jangkrik dewasa tanpa melalui tahap pupa.' },
            ],
          },
          {
            title: 'Apa bedanya dengan kupu-kupu?',
            layout: 'compare',
            cards: [
              { id: 'kupu-kupu', title: 'Kupu-kupu · sempurna', visual: 'butterfly', detail: 'Telur → larva → pupa → dewasa. Ulat dan kupu-kupu dewasa tampak sangat berbeda.' },
              { id: 'jangkrik', title: 'Jangkrik · tidak sempurna', visual: 'cricket', detail: 'Telur → nimfa → dewasa. Nimfa mirip jangkrik dewasa. Tidak ada tahap pupa.' },
            ],
          },
        ],
        activity: {
          kind: 'classify',
          title: 'Kenali siklus dari tahapnya',
          categories: ['Sempurna', 'Tidak sempurna'],
          items: [
            { id: 'jangkrik', text: 'Jangkrik: telur → nimfa → dewasa.', visual: 'cricket', category: 1, hint: 'Cari apakah ada tahap pupa dalam urutannya.', explanation: 'Jangkrik tidak punya tahap pupa. Ini metamorfosis tidak sempurna.' },
            { id: 'lebah', text: 'Lebah: telur → larva → pupa → dewasa.', visual: 'bee', category: 0, hint: 'Perhatikan tahap setelah larva.', explanation: 'Lebah melewati tahap pupa. Ini metamorfosis sempurna.' },
            { id: 'kupu-kupu', text: 'Kupu-kupu: telur → ulat → kepompong → dewasa.', visual: 'butterfly', category: 0, hint: 'Kepompong adalah nama lain untuk pupa pada kupu-kupu.', explanation: 'Kupu-kupu melewati tahap kepompong atau pupa. Ini metamorfosis sempurna.' },
          ],
        },
        reflection: 'Pilih seekor hewan dari bab ini. Gambar tahap-tahapnya dalam lingkaran, beri panah, lalu jelaskan perubahan yang paling kamu perhatikan.',
        quiz: [
          { prompt: 'Apa nama tahap jangkrik setelah telur menetas?', choices: ['Nimfa', 'Pupa', 'Berudu'], correctIndex: 0, explanation: 'Telur jangkrik menetas menjadi nimfa, yang mirip jangkrik dewasa tetapi lebih kecil.' },
          { prompt: 'Tahap apa yang ada pada kupu-kupu tetapi tidak ada pada jangkrik?', choices: ['Telur', 'Pupa', 'Dewasa'], correctIndex: 1, explanation: 'Keduanya bertelur dan tumbuh dewasa, tetapi hanya kupu-kupu yang melewati tahap pupa.' },
          { prompt: 'Urutan mana yang sesuai untuk jangkrik?', choices: ['Telur → pupa → dewasa', 'Nimfa → telur → dewasa', 'Telur → nimfa → dewasa'], correctIndex: 2, explanation: 'Metamorfosis jangkrik berlangsung dari telur ke nimfa, lalu ke dewasa.' },
        ],
      },
    ],
  },
];

export const IPAS_LESSONS = IPAS_CHAPTERS.flatMap((chapter) => chapter.lessons);

export function matchesStageOrder(stages: readonly ObservationCard[], selectedIds: readonly string[]): boolean {
  return selectedIds.length === stages.length && stages.every((stage, index) => stage.id === selectedIds[index]);
}

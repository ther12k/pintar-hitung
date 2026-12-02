export type ActiveSubjectId = 'matematika' | 'ipas' | 'bahasa-inggris';

export type SubjectId = ActiveSubjectId | 'bahasa-indonesia' | 'seni-budaya';

export type ChapterId = 'bab-1' | 'bab-2' | 'bab-3';

export type LessonId =
  | 'kubus-nilai-tempat'
  | 'membaca-bilangan'
  | 'menulis-bilangan'
  | 'bentuk-panjang'
  | 'nilai-tempat-angka'
  | 'membandingkan-bilangan'
  | 'mengurutkan-bilangan'
  | 'penjumlahan-tanpa-menyimpan'
  | 'penjumlahan-menyimpan'
  | 'sifat-penjumlahan'
  | 'pengurangan-tanpa-meminjam'
  | 'pengurangan-meminjam'
  | 'kalimat-matematika-hilang'
  | 'pola-warna-bentuk'
  | 'pola-membesar-mengecil'
  | 'pola-bertambah-berkurang'
  | 'pola-bilangan-membesar-mengecil'
  | 'pola-bilangan-genap-ganjil'
  | 'penjumlahan-ratusan'
  | 'pengurangan-ratusan'
  | 'nilai-hilang-ratusan';

export type DifficultyLevel = 1 | 2 | 3;

export type AppView = 'belajar' | 'pelajaran' | 'kuis' | 'peringkat' | 'orang-tua';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  gradeLabel: string;
  description: string;
  available: boolean;
  chapterTitle: string;
  lessonCount: number;
}

export interface PlaceValueBreakdown {
  value: number;
  ribuan: number;
  ratusan: number;
  puluhan: number;
  satuan: number;
  ratusanValue: number;
  puluhanValue: number;
  satuanValue: number;
  ribuanValue: number;
  expandedForm: string;
  wordForm: string;
  formattedNumber: string;
}

export interface TextbookPageRef {
  pageNumber: number;
  chapter: ChapterId;
  title: string;
  sectionLabel: string;
  imagePath?: string;
  imageRotation?: 0 | -90 | 90;
  explanation: string;
  keyPoints: string[];
  demoNumbers: number[];
  relatedLessonId: LessonId;
}

export interface LessonConceptSlide {
  id: string;
  title: string;
  storyTitle?: string;
  storyBody: string;
  highlightNumbers?: number[];
  keyTakeaway: string;
  interactiveDemoNumber?: number;
  patternPresetId?:
    | 'warna-lingkaran'
    | 'bentuk-bintang'
    | 'segitiga-lingkaran'
    | 'kubus-membesar'
    | 'segitiga-mengecil'
    | 'tabung-susun'
    | 'topi-bertambah'
    | 'telur-berkurang'
    | 'semangka-berkurang'
    | 'kotak-asesmen'
    | 'pola-angka-plus4'
    | 'pola-angka-minus6'
    | 'pola-stroberi-amir'
    | 'pola-genap-ganjil';
}

export interface LessonUpdateMarker {
  label: 'Diperbarui' | 'Materi Baru';
  note: string;
}

export interface LessonDefinition {
  id: LessonId;
  chapter: ChapterId;
  order: number;
  code: string;
  pageRangeLabel: string;
  updateStatus?: LessonUpdateMarker;
  title: string;
  shortTitle: string;
  summary: string;
  estimatedMinutes: number;
  textbookPages: TextbookPageRef[];
  slides: LessonConceptSlide[];
  parentHomeTip: string;
}

export type QuestionKind =
  | 'cube-count'
  | 'read-number-choice'
  | 'write-number-digits'
  | 'expanded-form-choice'
  | 'expanded-form-build'
  | 'place-value-spot'
  | 'place-value-digit'
  | 'compare-symbol'
  | 'compare-story'
  | 'order-sequence'
  | 'addition-compute'
  | 'addition-input'
  | 'addition-property'
  | 'subtraction-compute'
  | 'subtraction-input'
  | 'missing-value-choice'
  | 'missing-value-input'
  | 'pattern-choice'
  | 'pattern-number-input'
  | 'critical-thinking';

export type PatternShapeType =
  | 'circle'
  | 'star6'
  | 'star5'
  | 'triangle'
  | 'trapezoid'
  | 'pentagon'
  | 'parallelogram'
  | 'cube'
  | 'cylinder';

export type PatternColorKey =
  | 'blue'
  | 'red'
  | 'yellow'
  | 'orange'
  | 'pink'
  | 'green'
  | 'purple'
  | 'sky'
  | 'teal';

export interface PatternSequenceItem {
  shape: PatternShapeType;
  color: PatternColorKey;
  size?: 1 | 2 | 3 | 4 | 5;
  label?: string;
}

export interface PatternVisualSpec {
  variant:
    | 'sequence'
    | 'size'
    | 'quantity-groups'
    | 'quadrant-boxes'
    | 'grid-growth'
    | 'number-sequence';
  caption: string;
  items?: PatternSequenceItem[];
  showMysteryEnd?: boolean;
  groups?: Array<{
    count: number | null;
    label?: string;
  }>;
  groupIcon?:
    | 'crayon'
    | 'orange'
    | 'ball'
    | 'mango'
    | 'hat'
    | 'egg'
    | 'scooter'
    | 'train'
    | 'car'
    | 'bus'
    | 'watermelon';
  quadrants?: Array<{
    label: string;
    filled: number | null; // 0..4
  }>;
  gridStages?: Array<{
    label: string;
    size: number; // e.g. 1, 2, 3
    orangeCount: number;
    greenCount: number;
  }>;
  numberSteps?: Array<{
    value: number | null;
    label?: string;
    stepLabel?: string;
  }>;
  stepRuleLabel?: string;
}

export interface MissingValueVisualSpec {
  left: number | null;
  right: number | null;
  result: number;
  operator: '+' | '-';
  storyLabel?: string;
  inverseExpression: string;
}

export interface StepHint {
  stepNumber: number;
  title: string;
  explanation: string;
  focusPlace?: 'ribuan' | 'ratusan' | 'puluhan' | 'satuan' | 'all';
}

export interface MathQuestion {
  id: string;
  lessonId: LessonId;
  difficulty: DifficultyLevel;
  kind: QuestionKind;
  prompt: string;
  contextNote?: string;
  targetNumber: number;
  cubeVisual?: {
    ratusan: number;
    puluhan: number;
    satuan: number;
  };
  placeValueVisual?: {
    number: number;
    highlightDigit?: number;
  };
  compareVisual?: {
    left: number;
    right: number;
    leftLabel?: string;
    rightLabel?: string;
  };
  orderVisual?: {
    numbers: number[];
    direction: 'asc' | 'desc';
    labels?: Record<number, string>;
  };
  additionVisual?: {
    a: number;
    b: number;
    c?: number;
    mode: 'susun-panjang' | 'susun-pendek' | 'sifat';
    propertyLabel?: string;
    showCarryHint?: boolean;
  };
  subtractionVisual?: {
    a: number;
    b: number;
    mode: 'susun-panjang' | 'susun-pendek' | 'cara-samping';
    showBorrowHint?: boolean;
  };
  missingValueVisual?: MissingValueVisualSpec;
  patternVisual?: PatternVisualSpec;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  hints: StepHint[];
  successExplanation: string;
}

export interface TopicPerformance {
  lessonId: LessonId;
  difficulty: DifficultyLevel;
  attempts: number;
  correct: number;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  hintsUsed: number;
  lessonsCompleted: number;
  bestQuizScore: number; // 0..100
  lastPracticedAt: string | null;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  type: 'latihan' | 'kuis';
  lessonId: LessonId | ChapterId;
  title: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  xpEarned: number;
  starsEarned: number;
  difficulty: DifficultyLevel;
  hintsUsed: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'cube'
    | 'book'
    | 'pencil'
    | 'layers'
    | 'target'
    | 'scale'
    | 'list'
    | 'plus'
    | 'sparkles'
    | 'puzzle'
    | 'minus'
    | 'shield'
    | 'search'
    | 'palette'
    | 'maximize'
    | 'trending'
    | 'trophy'
    | 'flame'
    | 'star';
  accent: 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo';
}

export interface StudentProfile {
  name: string;
  className: string;
  avatarColor: 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo';
  dailyGoalQuestions: number;
}

export interface StudentProgressState {
  profile: StudentProfile;
  xp: number;
  weeklyXp: number;
  stars: number;
  currentStreak: number;
  bestStreak: number;
  todayQuestionsSolved: number;
  lastActiveDate?: string;
  unlockedBadgeIds: string[];
  topics: Record<LessonId, TopicPerformance>;
  activityLog: ActivityLogEntry[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  avatarColor: StudentProfile['avatarColor'];
  xp: number;
  weeklyXp: number;
  stars: number;
  streak: number;
  isCurrentUser?: boolean;
}

export interface AdaptiveAdjustment {
  previousDifficulty: DifficultyLevel;
  nextDifficulty: DifficultyLevel;
  changed: 'up' | 'down' | 'same';
  reasonId: string;
}

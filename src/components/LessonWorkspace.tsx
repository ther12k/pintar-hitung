import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookImage,
  BookOpen,
  ClipboardCheck,
  PencilLine,
  Sparkles,
  Star,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DIFFICULTY_LABELS } from '../domain/adaptiveEngine';
import { getLessonById } from '../domain/curriculum';
import { formatLambangBilangan, terbilangKapital, uraiNilaiTempat } from '../domain/numberWords';
import { generateQuestionForLesson } from '../domain/questionGenerator';
import type {
  AdaptiveAdjustment,
  DifficultyLevel,
  LessonConceptSlide,
  LessonId,
  MathQuestion,
  StudentProgressState,
} from '../domain/types';
import { BaseTenBlocks } from './BaseTenBlocks';
import { PatternExplorer } from './PatternVisual';
import { QuestionCard } from './QuestionCard';
import { LessonSteps } from './ui/LessonSteps';
import { SubjectStamp } from './ui/SubjectArt';

const lessonSteps = [
  { id: 'materi', label: 'Pahami materi', short: 'Materi', icon: BookOpen },
  { id: 'latihan', label: 'Latihan terbimbing', short: 'Latihan', icon: PencilLine },
] as const;

const BAB2_LESSON_PRESETS: Record<
  | 'pola-warna-bentuk'
  | 'pola-membesar-mengecil'
  | 'pola-bertambah-berkurang'
  | 'pola-bilangan-membesar-mengecil'
  | 'pola-bilangan-genap-ganjil',
  Array<NonNullable<LessonConceptSlide['patternPresetId']>>
> = {
  'pola-warna-bentuk': ['warna-lingkaran', 'bentuk-bintang', 'segitiga-lingkaran'],
  'pola-membesar-mengecil': ['kubus-membesar', 'segitiga-mengecil', 'tabung-susun'],
  'pola-bertambah-berkurang': [
    'topi-bertambah',
    'telur-berkurang',
    'semangka-berkurang',
    'kotak-asesmen',
  ],
  'pola-bilangan-membesar-mengecil': [
    'pola-angka-plus4',
    'pola-angka-minus6',
    'pola-stroberi-amir',
  ],
  'pola-bilangan-genap-ganjil': ['pola-genap-ganjil', 'pola-angka-plus4'],
};

interface LessonWorkspaceProps {
  lessonId: LessonId;
  progress: StudentProgressState;
  onBack: () => void;
  onRecordPracticeAnswer: (params: {
    lessonId: LessonId;
    isCorrect: boolean;
    usedHint: boolean;
  }) => {
    adjustment: AdaptiveAdjustment;
    xpEarned: number;
    starsEarned: number;
    nextDifficulty: DifficultyLevel;
  };
  onCompleteLesson: (params: {
    lessonId: LessonId;
    correctCount: number;
    totalCount: number;
    xpEarned: number;
    starsEarned: number;
    hintsUsed: number;
    difficulty: DifficultyLevel;
  }) => void;
  onLaunchLessonQuiz: (lessonId: LessonId) => void;
}

const PRACTICE_LENGTH = 5;

function blocksFromNumber(n: number) {
  if (n >= 1000) return { ratusan: 10, puluhan: 0, satuan: 0 };
  const info = uraiNilaiTempat(n);
  return { ratusan: info.ratusan, puluhan: info.puluhan, satuan: info.satuan };
}

export function LessonWorkspace({
  lessonId,
  progress,
  onBack,
  onRecordPracticeAnswer,
  onCompleteLesson,
  onLaunchLessonQuiz,
}: LessonWorkspaceProps) {
  const lesson = getLessonById(lessonId);
  const isBab2 = lesson.chapter === 'bab-2';
  const topicPerf = progress.topics[lessonId];

  const [stage, setStage] = useState<'materi' | 'latihan' | 'selesai'>('materi');
  const stageTitle = useRef<HTMLHeadingElement>(null);
  const moveStageFocus = useRef(false);
  const reducedMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [showTextbookPages, setShowTextbookPages] = useState<boolean>(false);
  const [selectedBookPageIdx, setSelectedBookPageIdx] = useState<number>(0);

  const currentSlide = lesson.slides[slideIdx] ?? lesson.slides[0];
  const [demoBlocks, setDemoBlocks] = useState(() =>
    blocksFromNumber(currentSlide.interactiveDemoNumber ?? 125),
  );

  // Practice session state
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [usedNumbers, setUsedNumbers] = useState<number[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<MathQuestion>(() =>
    generateQuestionForLesson(lessonId, topicPerf.difficulty, 101, []),
  );
  const [sessionStats, setSessionStats] = useState({
    correctCount: 0,
    xpEarned: 0,
    starsEarned: 0,
    hintsUsed: 0,
  });
  const [adaptiveBanner, setAdaptiveBanner] = useState<AdaptiveAdjustment | null>(null);
  const [nextQuestionDifficulty, setNextQuestionDifficulty] = useState<DifficultyLevel>(
    topicPerf.difficulty,
  );

  // Sync demo blocks when lesson or slide changes
  useEffect(() => {
    const slide = lesson.slides[slideIdx] ?? lesson.slides[0];
    setDemoBlocks(blocksFromNumber(slide.interactiveDemoNumber ?? 125));
  }, [lessonId, slideIdx, lesson.slides]);

  useEffect(() => {
    if (!moveStageFocus.current) return;
    moveStageFocus.current = false;
    stageTitle.current?.focus();
  }, [stage, slideIdx]);

  const showStage = (nextStage: typeof stage) => {
    if (nextStage === stage) return;
    moveStageFocus.current = true;
    setStage(nextStage);
  };

  const showSlide = (index: number) => {
    moveStageFocus.current = true;
    setSlideIdx(index);
  };

  const startPracticeSession = () => {
    const startDiff = progress.topics[lessonId].difficulty;
    const firstQ = generateQuestionForLesson(lessonId, startDiff, Date.now() % 1000, []);
    setCurrentQuestion(firstQ);
    setUsedNumbers([firstQ.targetNumber]);
    setQuestionIndex(0);
    setNextQuestionDifficulty(startDiff);
    setAdaptiveBanner(null);
    setSessionStats({ correctCount: 0, xpEarned: 0, starsEarned: 0, hintsUsed: 0 });
    showStage('latihan');
  };

  const handleQuestionAnswered = (result: {
    isCorrect: boolean;
    usedHint: boolean;
    answer: string;
  }) => {
    const outcome = onRecordPracticeAnswer({
      lessonId,
      isCorrect: result.isCorrect,
      usedHint: result.usedHint,
    });

    setSessionStats((prev) => ({
      correctCount: prev.correctCount + (result.isCorrect ? 1 : 0),
      xpEarned: prev.xpEarned + outcome.xpEarned,
      starsEarned: prev.starsEarned + outcome.starsEarned,
      hintsUsed: prev.hintsUsed + (result.usedHint ? 1 : 0),
    }));

    setNextQuestionDifficulty(outcome.nextDifficulty);
    if (outcome.adjustment.changed !== 'same') {
      setAdaptiveBanner(outcome.adjustment);
    } else {
      setAdaptiveBanner(null);
    }
  };

  const handleNextQuestion = () => {
    const nextIdx = questionIndex + 1;
    if (nextIdx >= PRACTICE_LENGTH) {
      onCompleteLesson({
        lessonId,
        correctCount: sessionStats.correctCount,
        totalCount: PRACTICE_LENGTH,
        xpEarned: sessionStats.xpEarned,
        starsEarned: sessionStats.starsEarned,
        hintsUsed: sessionStats.hintsUsed,
        difficulty: nextQuestionDifficulty,
      });
      showStage('selesai');
      return;
    }

    const nextQ = generateQuestionForLesson(
      lessonId,
      nextQuestionDifficulty,
      (Date.now() % 1000) + nextIdx * 17,
      usedNumbers,
    );
    setCurrentQuestion(nextQ);
    setUsedNumbers((prev) => [...prev, nextQ.targetNumber]);
    setQuestionIndex(nextIdx);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="button" onClick={onBack} className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-slate-700 hover:text-sky-900">
          <ArrowLeft className="size-4" aria-hidden="true" /> Daftar pelajaran
        </button>
        <p className="flex flex-wrap items-center gap-x-2 text-sm font-bold text-sky-900">
          <span>{lesson.code} · {lesson.pageRangeLabel}</span>
          {lesson.updateStatus && <span className="text-emerald-800">· {lesson.updateStatus.label}</span>}
        </p>
      </div>
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h1 tabIndex={-1} className="club-heading font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{lesson.title}</h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-slate-700">{lesson.summary}</p>
          <p className="mt-2 text-sm font-bold text-emerald-800">Level latihan: {DIFFICULTY_LABELS[topicPerf.difficulty].short}</p>
        </div>
        <SubjectStamp subject="matematika" className="hidden size-16 shrink-0 -rotate-3 sm:block lg:size-24" />
      </div>
      <LessonSteps
        steps={lessonSteps}
        active={stage === 'materi' ? 'materi' : 'latihan'}
        onChange={(step) => {
          if (step === 'materi') showStage('materi');
          else if (stage === 'materi') startPracticeSession();
        }}
      />

      {/* STAGE 1: Interactive Guided Lesson Materials */}
      {stage === 'materi' && (
        <div className="space-y-6">
          {/* Tablet-First Two-Zone Educational Layout: Concept Deck + Live Manipulative */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Story & Key Concept Card */}
            <div className="club-card min-w-0 space-y-5 p-4 sm:p-6 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <p className="club-kicker">Bagian {slideIdx + 1} dari {lesson.slides.length}</p>
                <p className="text-sm font-bold text-slate-600">{currentSlide.storyTitle}</p>
              </div>

              <h2 ref={stageTitle} tabIndex={-1} className="club-heading scroll-mt-4 font-display text-2xl leading-snug font-extrabold">
                {currentSlide.title}
              </h2>

              <p className="text-base text-slate-700 leading-relaxed">
                {currentSlide.storyBody}
              </p>

              {/* Clickable highlight numbers from the story (Bab 1 Base-10) */}
              {!isBab2 && currentSlide.highlightNumbers && currentSlide.highlightNumbers.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">
                    Ketuk bilangan dari cerita untuk melihat kubus & cara bacanya:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentSlide.highlightNumbers.map((num) => {
                      const isCurrent =
                        demoBlocks.ratusan * 100 + demoBlocks.puluhan * 10 + demoBlocks.satuan === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setDemoBlocks(blocksFromNumber(num))}
                          className={`min-h-[44px] px-4 py-2 rounded-xl font-mono text-base font-bold tabular-nums transition-all border ${
                            isCurrent
                              ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50'
                          }`}
                        >
                          {formatLambangBilangan(num)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Key Takeaway Box */}
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1">
                <p className="text-xs font-bold text-emerald-800">Inti Pelajaran</p>
                <p className="text-sm font-medium text-emerald-950 leading-relaxed">
                  {currentSlide.keyTakeaway}
                </p>
              </div>

              {/* Slide Navigation */}
              <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => showSlide(slideIdx - 1)}
                  className="club-button-secondary px-2 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Sebelumnya
                </button>
                {slideIdx < lesson.slides.length - 1 ? (
                  <button type="button" onClick={() => showSlide(slideIdx + 1)} className="club-button px-2">
                    Lanjut materi <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" onClick={startPracticeSession} className="club-button px-2">
                    Mulai latihan <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Visual Sandbox + Place Value Table or Pattern Explorer */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="club-card space-y-4 p-4 sm:p-6">
                <div>
                  <p className="club-kicker">Alat peraga</p>
                  <h2 className="mt-1 font-display text-xl font-extrabold">
                    {isBab2 ? 'Jelajah pola gambar dan bilangan' : 'Coba susun kubus'}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {isBab2
                      ? 'Pilih contoh pola dari buku, amati aturannya, lalu buka jawabannya.'
                      : 'Ubah jumlah papan ratusan, batang puluhan, dan kubus satuan.'}
                  </p>
                </div>

                {isBab2 ? (
                  <PatternExplorer
                    key={`${lessonId}-${slideIdx}`}
                    initialPresetId={currentSlide.patternPresetId}
                    lessonPresetIds={
                      BAB2_LESSON_PRESETS[lessonId as keyof typeof BAB2_LESSON_PRESETS] ?? [
                        'warna-lingkaran',
                      ]
                    }
                  />
                ) : (
                  <>
                    <BaseTenBlocks
                      ratusan={demoBlocks.ratusan}
                      puluhan={demoBlocks.puluhan}
                      satuan={demoBlocks.satuan}
                      interactive
                      onChange={setDemoBlocks}
                    />

                    {/* 3 Forms Summary Strip (Smart MATIKA Hal. 11) */}
                    {(() => {
                      const val =
                        demoBlocks.ratusan * 100 + demoBlocks.puluhan * 10 + demoBlocks.satuan;
                      const info = uraiNilaiTempat(val);
                      return (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                            <p className="text-xs text-slate-500 font-medium">Bentuk Pendek</p>
                            <p className="font-mono text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                              {info.formattedNumber}
                            </p>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                            <p className="text-xs text-slate-500 font-medium">Bentuk Panjang</p>
                            <p className="font-mono text-base font-bold text-sky-800 tabular-nums mt-0.5">
                              {info.expandedForm}
                            </p>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                            <p className="text-xs text-slate-500 font-medium">Bentuk Tulisan</p>
                            <p className="text-sm font-bold text-emerald-800 mt-0.5 leading-snug">
                              {terbilangKapital(val)}
                            </p>
                          </div>
                        </div>
                      );
                    })()}
                  </>
                )}
                <button
                  type="button"
                  aria-expanded={showTextbookPages}
                  aria-controls={showTextbookPages ? 'math-book-reference' : undefined}
                  onClick={() => setShowTextbookPages((prev) => !prev)}
                  className="club-button-secondary w-fit"
                >
                  <BookImage className="size-4 shrink-0 text-sky-700" aria-hidden="true" />
                  {showTextbookPages ? 'Sembunyikan halaman buku' : 'Lihat halaman buku asli'}
                </button>
              </div>

              {/* Reference Original Textbook Pages (from user's attached photos) */}
              {showTextbookPages && (
                <div id="math-book-reference" className="club-card space-y-4 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-sky-700" />
                      <h4 className="font-display font-bold text-base text-slate-900">
                        Referensi Buku Matematika SD Kelas III
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {lesson.textbookPages.map((pg, idx) => (
                        <button
                          key={pg.pageNumber}
                          type="button"
                          onClick={() => setSelectedBookPageIdx(idx)}
                          className={`min-h-[40px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                            selectedBookPageIdx === idx
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          Hal. {pg.pageNumber}
                        </button>
                      ))}
                    </div>
                  </div>

                  {lesson.textbookPages[selectedBookPageIdx] && (() => {
                    const activePg = lesson.textbookPages[selectedBookPageIdx];
                    const isRotatedLeft = activePg.imageRotation === -90;
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                        <div
                          className={`sm:col-span-5 relative w-full mx-auto rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center ${
                            isRotatedLeft ? 'aspect-[16/10]' : 'aspect-[3/4] max-w-[260px]'
                          }`}
                        >
                          {activePg.imagePath ? (
                            <img
                              src={activePg.imagePath}
                              alt={activePg.title}
                              referrerPolicy="no-referrer"
                              className={
                                isRotatedLeft
                                  ? 'h-[160%] w-[62.5%] max-w-none object-contain -rotate-90'
                                  : 'w-full h-full object-contain'
                              }
                            />
                          ) : (
                            <div className="w-full h-full bg-sky-50/70 p-5 flex flex-col items-center justify-center text-center space-y-2.5">
                              <BookOpen className="w-8 h-8 text-sky-600" />
                              <p className="font-mono text-xs font-extrabold text-sky-700">
                                HALAMAN {activePg.pageNumber}
                              </p>
                              <p className="text-sm font-bold text-slate-900">
                                {activePg.sectionLabel}
                              </p>
                              {activePg.demoNumbers.length >= 3 && (
                                <p className="rounded-xl bg-white border border-sky-200 px-4 py-2 font-mono text-lg font-extrabold text-slate-900 tabular-nums">
                                  {activePg.demoNumbers[0]} − {activePg.demoNumbers[1]} = {activePg.demoNumbers[2]}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="sm:col-span-7 space-y-2.5">
                          <p className="text-xs font-bold text-sky-700">{activePg.sectionLabel}</p>
                          <p className="text-sm font-bold text-slate-900">{activePg.title}</p>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {activePg.explanation}
                          </p>
                          <ul className="space-y-1.5 pt-1">
                            {activePg.keyPoints.map((pt, i) => (
                              <li key={i} className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                                <span className="font-bold text-emerald-600 shrink-0">•</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Adaptive Guided Practice */}
      {stage === 'latihan' && (
        <div className="mx-auto max-w-3xl space-y-4">
          <h2 ref={stageTitle} tabIndex={-1} className="club-heading scroll-mt-4 font-display text-2xl font-extrabold">Latihan terbimbing</h2>
          {/* Progress Dots & Live XP */}
          <div className="flex items-center justify-between gap-4">
            <div role="progressbar" aria-label="Soal latihan" aria-valuenow={questionIndex + 1} aria-valuemin={1} aria-valuemax={PRACTICE_LENGTH} className="flex flex-1 items-center gap-2">
              {Array.from({ length: PRACTICE_LENGTH }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2.5 flex-1 rounded-full transition-colors ${
                    idx < questionIndex
                      ? 'bg-emerald-500'
                      : idx === questionIndex
                        ? 'bg-sky-600'
                        : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-slate-700 tabular-nums shrink-0">
              <span className="text-sky-700">+{sessionStats.xpEarned} XP</span>
              <span className="inline-flex items-center gap-1 text-amber-600">
                <Star className="w-4 h-4 fill-amber-400" />
                {sessionStats.starsEarned}
              </span>
            </div>
          </div>

          {/* Adaptive Difficulty Shift Banner */}
          {adaptiveBanner && adaptiveBanner.changed !== 'same' && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className={`rounded-2xl border p-4 flex items-center gap-3 ${
                adaptiveBanner.changed === 'up'
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-950'
                  : 'bg-sky-50 border-sky-200 text-sky-950'
              }`}
            >
              {adaptiveBanner.changed === 'up' ? (
                <TrendingUp className="w-5 h-5 text-indigo-600 shrink-0" />
              ) : (
                <TrendingDown className="w-5 h-5 text-sky-600 shrink-0" />
              )}
              <p className="text-sm font-semibold">{adaptiveBanner.reasonId}</p>
            </motion.div>
          )}

          <QuestionCard
            question={currentQuestion}
            questionNumber={questionIndex + 1}
            totalQuestions={PRACTICE_LENGTH}
            onAnswered={handleQuestionAnswered}
            onNext={handleNextQuestion}
            nextLabel={
              questionIndex + 1 >= PRACTICE_LENGTH ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'
            }
          />
        </div>
      )}

      {/* STAGE 3: Lesson Complete Celebration */}
      {stage === 'selesai' && (
        <section className="club-postcard mx-auto max-w-2xl space-y-5 p-4 sm:p-7" aria-labelledby="math-practice-result">
          <div className="flex items-start gap-3 sm:gap-5">
            <SubjectStamp subject="matematika" className="club-imprint size-14 shrink-0 sm:size-20" />
            <div className="min-w-0">
              <p className="club-kicker">Latihan selesai</p>
              <h2 id="math-practice-result" ref={stageTitle} tabIndex={-1} className="club-heading mt-1 scroll-mt-5 font-display text-2xl leading-tight font-extrabold wrap-anywhere sm:text-3xl">
                Kerja bagus{progress.profile.name.trim() && `, ${progress.profile.name.trim()}`}!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Mau lanjut ke kuis, atau latihan lagi?</p>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-2 rounded-xl border border-(--club-edge) bg-white p-2 text-center sm:p-4">
            <div className="min-w-0 px-1">
              <dt className="text-xs font-bold text-slate-600">Tepat pertama kali</dt>
              <dd className="mt-1 font-mono text-lg font-bold tabular-nums sm:text-2xl">{sessionStats.correctCount}/{PRACTICE_LENGTH}</dd>
            </div>
            <div className="min-w-0 border-l border-slate-200 px-1">
              <dt className="text-xs font-bold text-slate-600">XP didapat</dt>
              <dd className="mt-1 font-mono text-lg font-bold text-sky-700 tabular-nums sm:text-2xl">+{sessionStats.xpEarned}</dd>
            </div>
            <div className="min-w-0 border-l border-slate-200 px-1">
              <dt className="text-xs font-bold text-slate-600">Bintang baru</dt>
              <dd className="mt-1 font-mono text-lg font-bold text-amber-800 tabular-nums sm:text-2xl">+{sessionStats.starsEarned}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => onLaunchLessonQuiz(lessonId)} className="club-button">
              <ClipboardCheck className="size-4 shrink-0" aria-hidden="true" /> Lanjut ke kuis pelajaran
            </button>
            <button type="button" onClick={startPracticeSession} className="club-button-secondary">Latihan lagi</button>
            <button type="button" onClick={onBack} className="club-button-secondary">Ke daftar pelajaran</button>
          </div>
        </section>
      )}
    </div>
  );
}

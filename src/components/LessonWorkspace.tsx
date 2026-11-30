import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookImage,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Sparkles,
  Star,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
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

  // Reset workspace if lessonId switches
  useEffect(() => {
    setStage('materi');
    setSlideIdx(0);
    setShowTextbookPages(false);
    setSelectedBookPageIdx(0);
    setAdaptiveBanner(null);
    setNextQuestionDifficulty(progress.topics[lessonId].difficulty);
  }, [lessonId]);

  const startPracticeSession = () => {
    const startDiff = progress.topics[lessonId].difficulty;
    const firstQ = generateQuestionForLesson(lessonId, startDiff, Date.now() % 1000, []);
    setCurrentQuestion(firstQ);
    setUsedNumbers([firstQ.targetNumber]);
    setQuestionIndex(0);
    setNextQuestionDifficulty(startDiff);
    setAdaptiveBanner(null);
    setSessionStats({ correctCount: 0, xpEarned: 0, starsEarned: 0, hintsUsed: 0 });
    setStage('latihan');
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
      setStage('selesai');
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
    <div className="space-y-6">
      {/* Compact Breadcrumb & Stage Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
          <div>
            <p className="text-xs font-semibold text-sky-700 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span>{lesson.code}</span>
              <span aria-hidden="true">·</span>
              <span>{lesson.pageRangeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Adaptif: {DIFFICULTY_LABELS[topicPerf.difficulty].short}</span>
              {lesson.updateStatus && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      lesson.updateStatus.label === 'Materi Baru'
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    <Sparkles
                      className={`w-3.5 h-3.5 ${
                        lesson.updateStatus.label === 'Materi Baru'
                          ? 'text-emerald-500'
                          : 'text-amber-500'
                      }`}
                    />
                    {lesson.updateStatus.label}
                  </span>
                </>
              )}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {lesson.title}
            </h1>
          </div>
        </div>

        {/* Interactive Mode Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setStage('materi')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              stage === 'materi'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Pahami Materi
          </button>
          <button
            type="button"
            onClick={stage === 'latihan' ? undefined : startPracticeSession}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              stage === 'latihan' || stage === 'selesai'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Latihan Terbimbing
          </button>
        </div>
      </div>

      {/* STAGE 1: Interactive Guided Lesson Materials */}
      {stage === 'materi' && (
        <div className="space-y-6">
          {/* Tablet-First Two-Zone Educational Layout: Concept Deck + Live Manipulative */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Story & Key Concept Card */}
            <div className="md:col-span-5 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 tabular-nums">
                <span>
                  Bagian {slideIdx + 1} dari {lesson.slides.length}
                </span>
                <span>{currentSlide.storyTitle}</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-slate-900 leading-snug">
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
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  className="min-h-[46px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Sebelumnya
                </button>

                {slideIdx < lesson.slides.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => i + 1)}
                    className="min-h-[46px] px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    Lanjut Materi
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startPracticeSession}
                    className="min-h-[46px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    Mulai Latihan (5 Soal)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Visual Sandbox + Place Value Table or Pattern Explorer */}
            <div className="md:col-span-7 space-y-4">
              <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {isBab2
                        ? 'Eksplorasi Pola Gambar & Bilangan Interaktif'
                        : 'Coba Susun Kubus & Nilai Tempat'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isBab2
                        ? 'Pilih contoh pola dari buku, amati aturannya, lalu buka jawaban polanya.'
                        : 'Ubah jumlah papan ratusan, batang puluhan, dan kubus satuan secara langsung.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowTextbookPages((prev) => !prev)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookImage className="w-4 h-4 text-sky-700" />
                    {showTextbookPages ? 'Sembunyikan Halaman Buku' : 'Lihat Halaman Buku Asli'}
                  </button>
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
              </div>

              {/* Reference Original Textbook Pages (from user's attached photos) */}
              {showTextbookPages && (
                <div className="rounded-3xl bg-white border border-slate-200 p-5 space-y-4">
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
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Progress Dots & Live XP */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-1">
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
              initial={{ opacity: 0, y: -6 }}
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
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 text-center space-y-6 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold text-emerald-700">Latihan Pelajaran Selesai!</p>
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              Kerja Bagus, {progress.profile.name}!
            </h2>
            <p className="text-base text-slate-600">
              Kamu menyelesaikan latihan <strong>{lesson.title}</strong>. Sekarang kamu siap
              membuktikan kemampuanmu di Kuis Pelajaran!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {sessionStats.correctCount}/{PRACTICE_LENGTH}
              </p>
              <p className="text-xs text-slate-500 mt-1">Tepat Pertama Kali</p>
            </div>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
              <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
                +{sessionStats.xpEarned}
              </p>
              <p className="text-xs text-sky-800 mt-1">XP Didapat</p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <p className="font-mono text-2xl font-bold text-amber-700 tabular-nums">
                +{sessionStats.starsEarned}
              </p>
              <p className="text-xs text-amber-900 mt-1">Bintang Baru</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onLaunchLessonQuiz(lessonId)}
              className="min-h-[52px] px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-base font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <ClipboardCheck className="w-5 h-5" />
              Lanjut ke Kuis Pelajaran
            </button>
            <button
              type="button"
              onClick={startPracticeSession}
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              Latihan Lagi
            </button>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Ke Peta Belajar
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

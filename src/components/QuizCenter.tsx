import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  calculateQuizSummaryReward,
  DIFFICULTY_LABELS,
} from '../domain/adaptiveEngine';
import { CHAPTERS, getLessonById, LESSONS } from '../domain/curriculum';
import { generateChapterQuiz, generatePracticeSet } from '../domain/questionGenerator';
import type {
  ChapterId,
  DifficultyLevel,
  LessonId,
  MathQuestion,
  StudentProgressState,
} from '../domain/types';
import { QuestionCard } from './QuestionCard';

interface QuizCenterProps {
  progress: StudentProgressState;
  initialTarget: LessonId | ChapterId | null;
  onClearInitialTarget: () => void;
  onCompleteQuiz: (params: {
    target: LessonId | ChapterId;
    title: string;
    correctCount: number;
    totalCount: number;
    scorePercent: number;
    xpEarned: number;
    starsEarned: number;
    hintsUsed: number;
    difficulty: DifficultyLevel;
    questionRecords: Array<{ lessonId: LessonId; isCorrect: boolean; usedHint: boolean }>;
  }) => void;
  onOpenLeaderboard: () => void;
}

interface QuizAnswerRecord {
  question: MathQuestion;
  isCorrect: boolean;
  usedHint: boolean;
  answer: string;
}

export function QuizCenter({
  progress,
  initialTarget,
  onClearInitialTarget,
  onCompleteQuiz,
  onOpenLeaderboard,
}: QuizCenterProps) {
  const [activeTarget, setActiveTarget] = useState<LessonId | ChapterId | null>(null);
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [records, setRecords] = useState<QuizAnswerRecord[]>([]);
  const [quizDifficulty, setQuizDifficulty] = useState<DifficultyLevel>(1);
  const [quizResult, setQuizResult] = useState<{
    scorePercent: number;
    starsEarned: number;
    xpEarned: number;
    title: string;
  } | null>(null);

  const launchQuiz = (target: LessonId | ChapterId) => {
    const seed = Math.floor(Date.now() / 1000) % 10000;
    if (target === 'bab-1' || target === 'bab-2' || target === 'bab-3') {
      const chapterLessons = LESSONS.filter((l) => l.chapter === target);
      const diffs = Object.fromEntries(
        LESSONS.map((l) => [l.id, progress.topics[l.id]?.difficulty ?? 1]),
      ) as Record<LessonId, DifficultyLevel>;
      const totalDiff = chapterLessons.reduce((sum, l) => sum + (diffs[l.id] ?? 1), 0);
      const avgDiff = Math.max(
        1,
        Math.min(3, Math.round(totalDiff / Math.max(1, chapterLessons.length))),
      ) as DifficultyLevel;
      setQuestions(generateChapterQuiz(diffs, seed, target));
      setQuizDifficulty(avgDiff);
    } else {
      const diff = progress.topics[target].difficulty;
      setQuestions(generatePracticeSet(target, diff, 5, seed));
      setQuizDifficulty(diff);
    }
    setActiveTarget(target);
    setCurrentIdx(0);
    setRecords([]);
    setQuizResult(null);
  };

  useEffect(() => {
    if (initialTarget) {
      launchQuiz(initialTarget);
      onClearInitialTarget();
    }
  }, [initialTarget]);

  const activeTitle =
    activeTarget === 'bab-1'
      ? 'Kuis Tantangan Bab 1: Bilangan Cacah 1.000'
      : activeTarget === 'bab-2'
        ? 'Kuis Tantangan Bab 2: Pola Gambar & Bilangan'
        : activeTarget === 'bab-3'
          ? 'Kuis Tantangan Bab 3: Operasi Hitung Ratusan'
          : activeTarget
            ? `Kuis ${getLessonById(activeTarget).code}: ${getLessonById(activeTarget).shortTitle}`
            : '';

  const handleAnswered = (result: { isCorrect: boolean; usedHint: boolean; answer: string }) => {
    const currentQ = questions[currentIdx];
    if (!currentQ) return;
    setRecords((prev) => [...prev, { question: currentQ, ...result }]);
  };

  const handleNext = () => {
    const nextIdx = currentIdx + 1;
    if (nextIdx >= questions.length) {
      const correctCount = records.filter((r) => r.isCorrect).length;
      const hintsUsed = records.filter((r) => r.usedHint).length;
      const summary = calculateQuizSummaryReward(correctCount, questions.length, quizDifficulty);
      if (activeTarget) {
        onCompleteQuiz({
          target: activeTarget,
          title: activeTitle,
          correctCount,
          totalCount: questions.length,
          scorePercent: summary.scorePercent,
          xpEarned: summary.xpEarned,
          starsEarned: summary.starsEarned,
          hintsUsed,
          difficulty: quizDifficulty,
          questionRecords: records.map((r) => ({
            lessonId: r.question.lessonId,
            isCorrect: r.isCorrect,
            usedHint: r.usedHint,
          })),
        });
      }
      setQuizResult({
        ...summary,
        title: activeTitle,
      });
      return;
    }
    setCurrentIdx(nextIdx);
  };

  // Screen A: Quiz Result Summary
  if (quizResult && activeTarget) {
    const correctCount = records.filter((r) => r.isCorrect).length;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto space-y-6"
      >
        <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 text-center space-y-6 shadow-xs">
          {/* Earned Stars */}
          <div className="flex items-center justify-center gap-3" aria-label={`Meraih ${quizResult.starsEarned} dari 3 bintang`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-11 h-11 transition-transform ${
                  n <= quizResult.starsEarned
                    ? 'text-amber-500 fill-amber-400 scale-110'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            <p className="text-sm font-bold text-sky-700">{quizResult.title}</p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              {quizResult.scorePercent >= 80
                ? `Luar Biasa, ${progress.profile.name}!`
                : quizResult.scorePercent >= 60
                  ? `Bagus Sekali, ${progress.profile.name}!`
                  : 'Terus Semangat Berlatih!'}
            </h1>
            <p className="text-sm text-slate-600">
              Skor kamu langsung tercatat di Papan Peringkat dan Portal Orang Tua.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="font-mono text-3xl font-extrabold text-slate-900 tabular-nums">
                {quizResult.scorePercent}%
              </p>
              <p className="text-xs text-slate-500 mt-1">Nilai Kuis</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
                {correctCount}/{questions.length}
              </p>
              <p className="text-xs text-emerald-800 mt-1">Benar</p>
            </div>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
              <p className="font-mono text-3xl font-extrabold text-sky-700 tabular-nums">
                +{quizResult.xpEarned}
              </p>
              <p className="text-xs text-sky-800 mt-1">XP Poin</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="min-h-[50px] px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Trophy className="w-4 h-4" />
              Cek Papan Peringkat
            </button>
            <button
              type="button"
              onClick={() => launchQuiz(activeTarget)}
              className="min-h-[50px] px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Kuis
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTarget(null);
                setQuizResult(null);
              }}
              className="min-h-[50px] px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Pilih Kuis Lain
            </button>
          </div>
        </div>

        {/* Review Breakdown */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">Ringkasan Jawaban Kuis</h2>
          <ul className="divide-y divide-slate-100">
            {records.map((rec, idx) => (
              <li key={rec.question.id} className="py-3 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  {rec.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {idx + 1}. {rec.question.prompt}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Jawaban benar: <strong className="text-slate-900">{rec.question.correctAnswer}</strong>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
                  {rec.isCorrect ? 'Tepat' : 'Perlu Latihan'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    );
  }

  // Screen B: Active Quiz Runner
  if (activeTarget && questions[currentIdx]) {
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTarget(null)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Keluar Kuis
          </button>

          <div className="text-right">
            <p className="font-display font-bold text-base text-slate-900">{activeTitle}</p>
            <p className="text-xs text-slate-500 tabular-nums">
              Soal {currentIdx + 1} dari {questions.length}
            </p>
          </div>
        </div>

        {/* Progress Segments */}
        <div className="flex items-center gap-1.5">
          {questions.map((q, idx) => {
            const doneRecord = records[idx];
            let barColor = 'bg-slate-200';
            if (doneRecord) {
              barColor = doneRecord.isCorrect ? 'bg-emerald-500' : 'bg-rose-400';
            } else if (idx === currentIdx) {
              barColor = 'bg-sky-600';
            }
            return <div key={q.id} className={`h-2.5 flex-1 rounded-full ${barColor}`} />;
          })}
        </div>

        <QuestionCard
          question={questions[currentIdx]}
          questionNumber={currentIdx + 1}
          totalQuestions={questions.length}
          onAnswered={handleAnswered}
          onNext={handleNext}
          nextLabel={currentIdx + 1 >= questions.length ? 'Selesai & Lihat Nilai' : 'Lanjut Soal'}
        />
      </div>
    );
  }

  // Screen C: Quiz Hub
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-sky-700">Evaluasi Setelah Pelajaran</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Kuis Matematika Kelas 3
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Uji pemahamanmu setelah belajar untuk meraih hingga 3 bintang, bonus XP, dan naik peringkat di kelas!
        </p>
      </div>

      {/* Featured Chapter Quizzes (Bab 1, Bab 2 & Bab 3) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <section className="rounded-3xl bg-sky-600 text-white p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-100">
              <span>Kuis Bab 1</span>
              <span aria-hidden="true">·</span>
              <span>13 Soal Adaptif</span>
              <span aria-hidden="true">·</span>
              <span>Hal. 4–59</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold">
              Bilangan Cacah 1.000
            </h2>
            <p className="text-sm text-sky-100 leading-relaxed">
              Pelajaran 01–13: Kubus Satuan, Membaca &amp; Menulis, Nilai Tempat, Membandingkan,
              Mengurutkan, hingga Hitung &amp; Nilai Hilang.
            </p>
          </div>

          <button
            type="button"
            onClick={() => launchQuiz('bab-1')}
            className="min-h-[52px] px-5 py-3 rounded-2xl bg-white hover:bg-sky-50 text-sky-800 text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm"
          >
            <Sparkles className="w-5 h-5 text-amber-500" />
            Mulai Kuis Bab 1
          </button>
        </section>

        <section className="rounded-3xl bg-indigo-600 text-white p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-100">
              <span>Kuis Bab 2</span>
              <span aria-hidden="true">·</span>
              <span>10 Soal Adaptif</span>
              <span aria-hidden="true">·</span>
              <span>Hal. 75–88</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold">
              Pola Gambar &amp; Bilangan
            </h2>
            <p className="text-sm text-indigo-100 leading-relaxed">
              Pelajaran 14–18: Pola Warna &amp; Bentuk, Ukuran, Jumlah Benda, hingga Pola Bilangan
              Membesar, Mengecil, Genap &amp; Ganjil.
            </p>
          </div>

          <button
            type="button"
            onClick={() => launchQuiz('bab-2')}
            className="min-h-[52px] px-5 py-3 rounded-2xl bg-white hover:bg-indigo-50 text-indigo-800 text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm"
          >
            <Sparkles className="w-5 h-5 text-amber-500" />
            Mulai Kuis Bab 2
          </button>
        </section>

        <section className="rounded-3xl bg-emerald-600 text-white p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-100">
              <span>Kuis Bab 3</span>
              <span aria-hidden="true">·</span>
              <span>6 Soal Adaptif</span>
              <span aria-hidden="true">·</span>
              <span>Hal. 101–109</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold">
              Operasi Hitung Ratusan
            </h2>
            <p className="text-sm text-emerald-100 leading-relaxed">
              Pelajaran 19–21: Penjumlahan Ratusan (&lt; 1.000), Pengurangan Ratusan Meminjam 2 Kali,
              hingga Kalimat Matematika Nilai Hilang.
            </p>
          </div>

          <button
            type="button"
            onClick={() => launchQuiz('bab-3')}
            className="min-h-[52px] px-5 py-3 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-800 text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm"
          >
            <Sparkles className="w-5 h-5 text-amber-500" />
            Mulai Kuis Bab 3
          </button>
        </section>
      </div>

      {/* Per-Lesson Quizzes Grouped by Bab */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Kuis Per Pelajaran (5 Soal)
          </h2>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter bab kuis">
            {[
              { id: 'all' as const, label: `Semua (${LESSONS.length})` },
              { id: 'bab-1' as const, label: `Bab 1 (${LESSONS.filter((l) => l.chapter === 'bab-1').length})` },
              { id: 'bab-2' as const, label: `Bab 2 (${LESSONS.filter((l) => l.chapter === 'bab-2').length})` },
              { id: 'bab-3' as const, label: `Bab 3 (${LESSONS.filter((l) => l.chapter === 'bab-3').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={chapterFilter === tab.id}
                onClick={() => setChapterFilter(tab.id)}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                  chapterFilter === tab.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {CHAPTERS.filter((ch) => chapterFilter === 'all' || ch.id === chapterFilter).map((ch) => {
            const chapterLessons = LESSONS.filter((l) => l.chapter === ch.id);
            const chColor =
              ch.id === 'bab-3'
                ? 'text-emerald-700'
                : ch.id === 'bab-2'
                  ? 'text-indigo-700'
                  : 'text-sky-700';

            return (
              <div key={ch.id} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    <span className={chColor}>{ch.code}:</span> {ch.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    {ch.pageRange} · {chapterLessons.length} Kuis
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapterLessons.map((lesson) => {
                    const perf = progress.topics[lesson.id];
                    const diffInfo = DIFFICULTY_LABELS[perf.difficulty];
                    const isNew = lesson.updateStatus?.label === 'Materi Baru';
                    return (
                      <div
                        key={lesson.id}
                        className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span className="font-bold text-sky-700">{lesson.code}</span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-semibold ${chColor}`}>{ch.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{lesson.pageRangeLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>Tingkat {diffInfo.short}</span>
                            {lesson.updateStatus && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className={`font-bold ${isNew ? 'text-emerald-700' : 'text-amber-700'}`}>
                                  {lesson.updateStatus.label}
                                </span>
                              </>
                            )}
                            {perf.bestQuizScore > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-bold text-emerald-700 tabular-nums">
                                  Nilai Terbaik {perf.bestQuizScore}%
                                </span>
                              </>
                            )}
                          </p>
                          <h4 className="font-display text-lg font-bold text-slate-900">
                            {lesson.title}
                          </h4>
                        </div>

                        <button
                          type="button"
                          aria-label={`Mulai Kuis ${lesson.title}`}
                          onClick={() => launchQuiz(lesson.id)}
                          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                        >
                          <ClipboardCheck className="w-4 h-4" />
                          Mulai Kuis
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

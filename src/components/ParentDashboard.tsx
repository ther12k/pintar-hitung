import { useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  SlidersHorizontal,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  getOverallMastery,
  getTopicMasteryPercent,
} from '../domain/adaptiveEngine';
import { CHAPTERS, LESSONS } from '../domain/curriculum';
import type { ChapterId, DifficultyLevel, LessonId, StudentProgressState } from '../domain/types';

interface ParentDashboardProps {
  progress: StudentProgressState;
  onSetTopicDifficulty: (lessonId: LessonId, difficulty: DifficultyLevel) => void;
  onUpdateDailyGoal: (goal: number) => void;
  onResetAllProgress: () => void;
}

function formatDateId(iso: string | null): string {
  if (!iso) return 'Belum dicoba';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return 'Baru saja';
  }
}

export function ParentDashboard({
  progress,
  onSetTopicDifficulty,
  onUpdateDailyGoal,
  onResetAllProgress,
}: ParentDashboardProps) {
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const summary = getOverallMastery(progress);
  const visibleLessons =
    chapterFilter === 'all'
      ? LESSONS
      : LESSONS.filter((lesson) => lesson.chapter === chapterFilter);

  // Determine strongest and needs-attention topic for concise parent insight
  const sortedByMastery = [...LESSONS].sort(
    (a, b) => getTopicMasteryPercent(progress.topics[b.id]) - getTopicMasteryPercent(progress.topics[a.id]),
  );
  const strongestLesson = sortedByMastery[0];
  const focusLesson = sortedByMastery[sortedByMastery.length - 1];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-sky-700">
            Pemantauan Belajar · {progress.profile.name} ({progress.profile.className})
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Portal Perkembangan Orang Tua
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Pantau penguasaan materi Bab 1 (Bilangan Cacah 1.000), Bab 2 (Pola Gambar &amp; Bilangan),
            dan Bab 3 (Operasi Hitung Ratusan), serta rekomendasi pendampingan belajar di rumah.
          </p>
        </div>

        {/* Daily Goal Quick Selector */}
        <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shrink-0">
          <Target className="w-5 h-5 text-sky-600 shrink-0" />
          <label htmlFor="daily-goal-select" className="text-xs font-semibold text-slate-600">
            Target Harian:
          </label>
          <select
            id="daily-goal-select"
            value={progress.profile.dailyGoalQuestions}
            onChange={(e) => onUpdateDailyGoal(Number(e.target.value))}
            className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none"
          >
            <option value={5}>5 soal / hari</option>
            <option value={10}>10 soal / hari</option>
            <option value={15}>15 soal / hari</option>
            <option value={20}>20 soal / hari</option>
          </select>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <section aria-label="Ringkasan capaian anak" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">Penguasaan Materi</p>
          <p className="font-mono text-3xl font-extrabold text-sky-700 tabular-nums">
            {summary.overallMasteryPercent}%
          </p>
          <p className="text-xs text-slate-500">
            {summary.completedLessonsCount}/{LESSONS.length} pelajaran selesai
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">Akurasi Jawaban</p>
          <p className="font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
            {summary.accuracyPercent}%
          </p>
          <p className="text-xs text-slate-500 tabular-nums">
            {summary.totalCorrect} benar dari {summary.totalAttempts} percobaan
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">Target Hari Ini</p>
          <p className="font-mono text-3xl font-extrabold text-slate-900 tabular-nums">
            {progress.todayQuestionsSolved}/{progress.profile.dailyGoalQuestions}
          </p>
          <p className="text-xs text-slate-500">Soal latihan & kuis</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1">
          <p className="text-xs font-semibold text-slate-500">Runtunan Terbaik</p>
          <p className="font-mono text-3xl font-extrabold text-amber-600 tabular-nums">
            {progress.bestStreak}x
          </p>
          <p className="text-xs text-slate-500 tabular-nums">
            Total {progress.xp} XP · {progress.stars} bintang
          </p>
        </div>
      </section>

      {/* Executive Parent Recommendation */}
      <section className="rounded-3xl bg-sky-50/70 border border-sky-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ringkasan & Fokus Pendampingan
            </h2>
            {summary.totalAttempts === 0 && progress.activityLog.length === 0 ? (
              <p className="text-sm text-slate-700 leading-relaxed">
                {progress.profile.name} siap memulai petualangan dari awal pada{' '}
                <strong>Bab 1 · Pelajaran 01 ({LESSONS[0].title})</strong>. Ajak anak bereksplorasi
                dengan Lab Kubus Satuan terlebih dahulu — ringkasan kekuatan dan fokus pendampingan
                akan terisi otomatis setelah sesi pertama selesai.
              </p>
            ) : (
              <p className="text-sm text-slate-700 leading-relaxed">
                Kekuatan utama {progress.profile.name} saat ini ada pada{' '}
                <strong>{strongestLesson.title}</strong> (
                {getTopicMasteryPercent(progress.topics[strongestLesson.id])}%). Untuk sesi belajar
                berikutnya, disarankan mendampingi materi <strong>{focusLesson.title}</strong> agar
                penguasaan Bab 1, Bab 2, dan Bab 3 merata.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Per-Competency Breakdown & Adaptive Level Control */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-sky-700" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Kompetensi & Tingkat Kesulitan Adaptif
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Level otomatis naik setelah 3 benar berturut-turut tanpa bantuan, atau dapat diatur manual.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter bab kompetensi"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={chapterFilter === 'all'}
              onClick={() => setChapterFilter('all')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                chapterFilter === 'all'
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua ({LESSONS.length})
            </button>
            {CHAPTERS.map((ch) => {
              const count = LESSONS.filter((l) => l.chapter === ch.id).length;
              const isSelected = chapterFilter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setChapterFilter(ch.id)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {ch.code} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-7">
          {CHAPTERS.filter((ch) => chapterFilter === 'all' || ch.id === chapterFilter).map((ch) => {
            const chapterLessons = visibleLessons.filter((l) => l.chapter === ch.id);
            const chMastery = Math.round(
              chapterLessons.reduce(
                (sum, l) => sum + getTopicMasteryPercent(progress.topics[l.id]),
                0,
              ) / Math.max(1, chapterLessons.length),
            );
            const chAccent =
              ch.id === 'bab-3'
                ? 'text-emerald-700'
                : ch.id === 'bab-2'
                  ? 'text-indigo-700'
                  : 'text-sky-700';

            return (
              <div key={ch.id} className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    <span className={chAccent}>{ch.code}:</span> {ch.title}
                  </h3>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    {ch.pageRange} · Penguasaan {chMastery}%
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapterLessons.map((lesson) => {
                    const perf = progress.topics[lesson.id];
                    const mastery = getTopicMasteryPercent(perf);
                    const acc = perf.attempts > 0 ? Math.round((perf.correct / perf.attempts) * 100) : 0;

                    return (
                      <div
                        key={lesson.id}
                        className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-semibold text-slate-500">
                              {lesson.code} · {ch.code} · Terakhir: {formatDateId(perf.lastPracticedAt)}
                            </p>
                            <h4 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                              {lesson.title}
                            </h4>
                          </div>
                          <span className="font-mono text-xl font-extrabold text-sky-700 tabular-nums">
                            {mastery}%
                          </span>
                        </div>

                        <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              mastery >= 80
                                ? 'bg-emerald-500'
                                : mastery >= 40
                                  ? 'bg-sky-500'
                                  : 'bg-amber-400'
                            }`}
                            style={{ width: `${Math.max(4, mastery)}%` }}
                          />
                        </div>

                        {/* Clean unboxed metrics */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 tabular-nums">
                          <span>Akurasi: {acc}%</span>
                          <span aria-hidden="true">·</span>
                          <span>Latihan: {perf.attempts} soal</span>
                          <span aria-hidden="true">·</span>
                          <span>Panduan dibuka: {perf.hintsUsed}x</span>
                          <span aria-hidden="true">·</span>
                          <span>Kuis terbaik: {perf.bestQuizScore}%</span>
                        </div>

                        {/* Manual Adaptive Tier Selector */}
                        <div className="space-y-1.5 pt-2 border-t border-slate-100">
                          <p className="text-xs font-semibold text-slate-600">
                            Tingkat Kesulitan Soal ({DIFFICULTY_LABELS[perf.difficulty].short}):
                          </p>
                          <div
                            role="group"
                            aria-label={`Tingkat kesulitan ${lesson.title}`}
                            className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl"
                          >
                            {([1, 2, 3] as DifficultyLevel[]).map((lvl) => (
                              <button
                                key={lvl}
                                type="button"
                                aria-label={`Atur ${lesson.title} ke ${DIFFICULTY_LABELS[lvl].short}`}
                                aria-pressed={perf.difficulty === lvl}
                                onClick={() => onSetTopicDifficulty(lesson.id, lvl)}
                                className={`min-h-[38px] px-2 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                                  perf.difficulty === lvl
                                    ? 'bg-white text-sky-800 shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                {DIFFICULTY_LABELS[lvl].short}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Parenting Home Tip */}
                        <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5 flex items-start gap-2.5">
                          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <p className="text-xs text-amber-950 leading-relaxed">
                            <strong>Saran di rumah:</strong> {lesson.parentHomeTip}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Activity Log */}
      <section className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Riwayat Latihan & Kuis Terbaru
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Catatan otomatis setiap kali anak menyelesaikan sesi latihan atau kuis.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Atur Ulang Data Belajar
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">Yakin reset progres?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[38px] px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        {progress.activityLog.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Belum ada riwayat aktivitas. Ajak anak mencoba Pelajaran 01 untuk mulai merekam perkembangan.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                  <th className="py-3 pl-5 pr-3">Aktivitas</th>
                  <th className="py-3 px-3">Waktu</th>
                  <th className="py-3 px-3">Level</th>
                  <th className="py-3 px-3 text-right">Nilai</th>
                  <th className="py-3 pl-3 pr-5 text-right">Hadiah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {progress.activityLog.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3.5 pl-5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <p className="font-semibold text-slate-900">{item.title}</p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {item.correctCount}/{item.totalCount} benar · {item.hintsUsed} panduan
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-slate-500 whitespace-nowrap">
                      {formatDateId(item.timestamp)}
                    </td>
                    <td className="py-3.5 px-3 text-xs font-semibold text-slate-700 whitespace-nowrap">
                      {DIFFICULTY_LABELS[item.difficulty].short}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-bold text-slate-900 tabular-nums">
                      {item.scorePercent}%
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right font-mono text-xs font-bold text-sky-700 tabular-nums whitespace-nowrap">
                      +{item.xpEarned} XP · {item.starsEarned} ★
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

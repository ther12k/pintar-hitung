import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Lightbulb,
  Lock,
  RefreshCw,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  getOverallMastery,
  getStudentRankTitle,
  getTopicMasteryPercent,
} from '../domain/adaptiveEngine';
import { CHAPTERS, LESSONS, SUBJECTS } from '../domain/curriculum';
import {
  DAILY_LEARNING_TIPS,
  getNextTipIndex,
  resolveSessionTipIndex,
} from '../domain/dailyTips';
import type { ChapterId, LessonId, StudentProgressState, SubjectInfo } from '../domain/types';
import { speakIndonesian } from '../utils/speech';
import { BaseTenBlocks } from './BaseTenBlocks';
import { TextbookPageGuide } from './TextbookPageGuide';

interface HomeDashboardProps {
  progress: StudentProgressState;
  onStartLesson: (lessonId: LessonId) => void;
  onStartQuiz: (target: LessonId | ChapterId) => void;
  onOpenLeaderboard: () => void;
  onOpenIpas: () => void;
}

export function HomeDashboard({
  progress,
  onStartLesson,
  onStartQuiz,
  onOpenLeaderboard,
  onOpenIpas,
}: HomeDashboardProps) {
  const [selectedChapter, setSelectedChapter] = useState<'all' | ChapterId>('all');
  const [subjectNotice, setSubjectNotice] = useState<string>('');
  const [sandboxOpen, setSandboxOpen] = useState<boolean>(false);
  const [sandboxBlocks, setSandboxBlocks] = useState({ ratusan: 2, puluhan: 4, satuan: 9 });
  const [tipIndex, setTipIndex] = useState<number>(() => resolveSessionTipIndex());

  const activeTip = DAILY_LEARNING_TIPS[tipIndex] ?? DAILY_LEARNING_TIPS[0];
  const bab1Count = LESSONS.filter((l) => l.chapter === 'bab-1').length;
  const bab2Count = LESSONS.filter((l) => l.chapter === 'bab-2').length;
  const bab3Count = LESSONS.filter((l) => l.chapter === 'bab-3').length;
  const chaptersToDisplay =
    selectedChapter === 'all'
      ? CHAPTERS
      : CHAPTERS.filter((ch) => ch.id === selectedChapter);
  const rank = getStudentRankTitle(progress.xp);
  const mastery = getOverallMastery(progress);
  const isFreshStart =
    mastery.totalAttempts === 0 &&
    mastery.completedLessonsCount === 0 &&
    progress.activityLog.length === 0;
  const dailyPercent = Math.min(
    100,
    Math.round((progress.todayQuestionsSolved / Math.max(1, progress.profile.dailyGoalQuestions)) * 100),
  );

  // Recommend first incomplete lesson, or lesson with lowest mastery
  const recommendedLesson =
    LESSONS.find((l) => progress.topics[l.id].lessonsCompleted === 0) ??
    [...LESSONS].sort(
      (a, b) => getTopicMasteryPercent(progress.topics[a.id]) - getTopicMasteryPercent(progress.topics[b.id]),
    )[0];

  const handleSubjectClick = (subject: SubjectInfo) => {
    if (!subject.available) {
      setSubjectNotice(
        `Mata pelajaran ${subject.name} akan segera hadir. Pada sesi belajar kali ini kita fokus pada Matematika SD Kelas 3 — Bilangan Cacah sampai 1.000.`,
      );
    } else if (subject.id === 'ipas') {
      onOpenIpas();
    } else {
      setSubjectNotice('');
    }
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Subject Switcher Strip */}
      <section aria-label="Pilihan mata pelajaran" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-600">Pilih Mata Pelajaran</p>
          <p className="text-xs text-slate-500">Sesi aktif · SD/MI Kelas III</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SUBJECTS.map((subject) => {
            const isActive = subject.id === 'matematika';
            return (
              <button
                key={subject.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSubjectClick(subject)}
                className={`min-h-[64px] p-3.5 sm:p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                    : subject.available
                      ? 'bg-white border-slate-200 text-slate-900 hover:border-sky-300'
                      : 'bg-slate-100/80 border-slate-200/80 text-slate-500 hover:bg-slate-100'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm sm:text-base leading-tight">
                    {subject.name}
                  </p>
                  <p
                    className={`text-xs truncate mt-0.5 ${
                      isActive ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    {subject.available ? `${subject.lessonCount} Pelajaran Aktif` : 'Segera Hadir'}
                  </p>
                </div>
                {subject.available ? (
                  <BookOpen className={`w-5 h-5 shrink-0 ${isActive ? 'text-sky-100' : 'text-sky-600'}`} />
                ) : (
                  <Lock className="w-4 h-4 shrink-0 text-slate-400" />
                )}
              </button>
            );
          })}
        </div>

        {subjectNotice && (
          <div
            role="status"
            className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-sm text-sky-900 flex items-center justify-between gap-4"
          >
            <span>{subjectNotice}</span>
            <button
              type="button"
              onClick={() => setSubjectNotice('')}
              className="text-xs font-bold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0"
            >
              Tutup
            </button>
          </div>
        )}
      </section>

      {/* Hero Progress & Focus Anchor (Tablet-first md:grid-cols-12 split) */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 lg:p-8 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-2 text-sm text-slate-600">
              <span className="font-semibold text-sky-700">Matematika SD Kelas 3</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>Bab 1 Bilangan Cacah · Bab 2 Pola Gambar &amp; Bilangan · Bab 3 Operasi Ratusan</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Halo, {progress.profile.name}! Siap jadi jagoan bilangan, pola &amp; hitung ratusan?
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Belajar bilangan cacah sampai 1.000, pola gambar dan pola bilangan, hingga penjumlahan,
              pengurangan, dan mencari nilai hilang ratusan dengan panduan langkah demi langkah.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartLesson(recommendedLesson.id)}
                className="min-h-[54px] px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white text-base font-bold inline-flex items-center gap-2.5 transition-all shadow-sm whitespace-nowrap shrink-0"
              >
                {isFreshStart ? 'Mulai Bab 1 · Pelajaran 01' : `Lanjut: ${recommendedLesson.shortTitle}`}
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSandboxOpen((prev) => !prev)}
                className="min-h-[54px] px-5 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Boxes className="w-5 h-5 text-amber-600" />
                {sandboxOpen ? 'Tutup Lab Kubus' : 'Main Lab Kubus Satuan'}
              </button>
            </div>
          </div>

          {/* Right Student Gamification Summary Panel */}
          <div className="md:col-span-5 rounded-2xl bg-slate-50 border border-slate-200/90 p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">Gelar Saat Ini</p>
                <p className="font-display text-lg font-bold text-slate-900">
                  Level {rank.level} · {rank.title}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="text-xs font-bold text-sky-700 hover:text-sky-900 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Lihat Peringkat
              </button>
            </div>

            {/* XP Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 tabular-nums">
                <span>{progress.xp} XP</span>
                <span>Target berikutnya: {rank.nextLevelXp} XP</span>
              </div>
              <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-300"
                  style={{ width: `${rank.progressPercent}%` }}
                />
              </div>
            </div>

            {/* 3 Clean Numeric Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-1 border-t border-slate-200/80">
              <div className="pt-2">
                <div className="flex items-center gap-1.5 text-amber-600">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                    {progress.stars}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Bintang</p>
              </div>

              <div className="pt-2">
                <div className="flex items-center gap-1.5 text-rose-500">
                  <Flame className="w-4 h-4 fill-rose-500" />
                  <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                    {progress.currentStreak}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Runtunan</p>
              </div>

              <div className="pt-2">
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <Award className="w-4 h-4" />
                  <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                    {progress.unlockedBadgeIds.length}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Lencana</p>
              </div>
            </div>

            {/* Daily Target Bar */}
            <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span className="font-semibold">Target Harian</span>
                <span>
                  {progress.todayQuestionsSolved}/{progress.profile.dailyGoalQuestions} soal ({dailyPercent}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${dailyPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Belajar Harian */}
      <section
        aria-label="Tips Belajar Harian"
        className="rounded-3xl bg-amber-50/70 border border-amber-200 p-5 sm:p-6 shadow-xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-800">
                <span>Tips Belajar Harian</span>
                <span aria-hidden="true">·</span>
                <span>{activeTip.topicTag}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {tipIndex + 1}/{DAILY_LEARNING_TIPS.length}
                </span>
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {activeTip.title}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                {activeTip.body}
              </p>
              <p className="text-xs sm:text-sm font-mono font-semibold text-amber-950 bg-white/80 border border-amber-200/80 rounded-xl px-3.5 py-2 inline-block tabular-nums">
                Contoh: {activeTip.example}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-label="Dengarkan tips belajar harian"
              onClick={() =>
                speakIndonesian(`${activeTip.title}. ${activeTip.body} Contoh: ${activeTip.example}`)
              }
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-amber-100/70 border border-amber-200 text-amber-950 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-amber-600" />
              Dengarkan
            </button>
            <button
              type="button"
              aria-label="Lihat tips belajar lainnya"
              onClick={() => setTipIndex((prev) => getNextTipIndex(prev, DAILY_LEARNING_TIPS.length))}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              Tips Lainnya
            </button>
          </div>
        </div>
      </section>

      {/* Expandable Interactive Base-10 Lab right on Home */}
      {sandboxOpen && (
        <section
          aria-label="Lab Kubus Satuan Interaktif"
          className="rounded-3xl bg-white border border-sky-200 p-6 sm:p-7 space-y-5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Lab Kubus Satuan Interaktif
              </h2>
              <p className="text-sm text-slate-600">
                Ketuk tombol + atau − untuk menyusun bilangan dari buku: 125, 249, 522, atau 1.000!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: '125 (Rak 1)', r: 1, p: 2, s: 5 },
                { label: '522 (Aktivitas 1.1)', r: 5, p: 2, s: 2 },
                { label: '707 (Nol Puluhan)', r: 7, p: 0, s: 7 },
                { label: '1.000 (Seribu)', r: 10, p: 0, s: 0 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSandboxBlocks({ ratusan: preset.r, puluhan: preset.p, satuan: preset.s })}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <BaseTenBlocks
            ratusan={sandboxBlocks.ratusan}
            puluhan={sandboxBlocks.puluhan}
            satuan={sandboxBlocks.satuan}
            interactive
            onChange={setSandboxBlocks}
          />
        </section>
      )}

      {/* 21 Progressive Lessons Grouped by Bab 1, Bab 2 & Bab 3 */}
      <section aria-label="Daftar pelajaran Bab 1, Bab 2, dan Bab 3" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Peta Belajar Per Bab ({LESSONS.length} Pelajaran)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Penguasaan total{' '}
              <span className="font-bold text-slate-900 tabular-nums">{mastery.overallMasteryPercent}%</span> ·{' '}
              {mastery.completedLessonsCount} dari {LESSONS.length} pelajaran selesai · Tersusun rapi dalam 3 Bab
            </p>
          </div>
        </div>

        {/* Interactive Chapter Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter bab pelajaran"
          className="flex flex-wrap items-center gap-2"
        >
          {[
            { id: 'all' as const, label: `Semua Bab (${LESSONS.length})` },
            { id: 'bab-1' as const, label: `Bab 1: Bilangan Cacah (${bab1Count})` },
            { id: 'bab-2' as const, label: `Bab 2: Pola Gambar & Bilangan (${bab2Count})` },
            { id: 'bab-3' as const, label: `Bab 3: Operasi Ratusan (${bab3Count})` },
          ].map((tab) => {
            const isActive = selectedChapter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedChapter(tab.id)}
                className={`min-h-[46px] px-4 py-2 rounded-2xl text-sm font-bold border transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-sky-50/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grouped Chapter Blocks */}
        <div className="space-y-8">
          {chaptersToDisplay.map((ch) => {
            const chapterLessons = LESSONS.filter((l) => l.chapter === ch.id);
            const chapterCompleted = chapterLessons.filter(
              (l) => progress.topics[l.id].lessonsCompleted > 0,
            ).length;
            const chapterMastery = Math.round(
              chapterLessons.reduce(
                (sum, l) => sum + getTopicMasteryPercent(progress.topics[l.id]),
                0,
              ) / Math.max(1, chapterLessons.length),
            );

            const theme =
              ch.id === 'bab-3'
                ? {
                    band: 'bg-emerald-50/75 border-emerald-200',
                    codeText: 'text-emerald-800',
                    metaTag: 'text-emerald-700',
                    quizBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
                  }
                : ch.id === 'bab-2'
                  ? {
                      band: 'bg-indigo-50/75 border-indigo-200',
                      codeText: 'text-indigo-800',
                      metaTag: 'text-indigo-700',
                      quizBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
                    }
                  : {
                      band: 'bg-sky-50/75 border-sky-200',
                      codeText: 'text-sky-800',
                      metaTag: 'text-sky-700',
                      quizBtn: 'bg-sky-600 hover:bg-sky-700 text-white',
                    };

            return (
              <div key={ch.id} className="space-y-4">
                {/* Chapter Header Band */}
                <div
                  className={`rounded-2xl border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${theme.band}`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold">
                      <span className={theme.codeText}>{ch.code}</span>
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span className="font-mono text-slate-600">{ch.pageRange}</span>
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span className="text-slate-600 tabular-nums">
                        {chapterLessons.length} Pelajaran ({chapterCompleted} selesai · {chapterMastery}%)
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                      {ch.code}: {ch.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                      {ch.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartQuiz(ch.id)}
                    className={`min-h-[48px] px-5 py-2.5 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-xs ${theme.quizBtn}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    Kuis Tantangan {ch.code}
                  </button>
                </div>

                {/* Chapter Lessons 2-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {chapterLessons.map((lesson, idx) => {
                    const perf = progress.topics[lesson.id];
                    const topicMastery = getTopicMasteryPercent(perf);
                    const diffInfo = DIFFICULTY_LABELS[perf.difficulty];
                    const isCompleted = perf.lessonsCompleted > 0;
                    const isNewLesson = lesson.updateStatus?.label === 'Materi Baru';
                    const spanFullOnOdd =
                      idx === chapterLessons.length - 1 && chapterLessons.length % 2 === 1;

                    return (
                      <article
                        key={lesson.id}
                        className={`rounded-3xl bg-white border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors ${
                          isNewLesson
                            ? 'border-sky-200 hover:border-sky-400'
                            : 'border-slate-200 hover:border-sky-300'
                        } ${spanFullOnOdd ? 'md:col-span-2' : ''}`}
                      >
                        <div className="space-y-3">
                          {/* Quiet unboxed metadata line */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span className="font-bold text-sky-700">{lesson.code}</span>
                              <span aria-hidden="true">·</span>
                              <span className={`font-semibold ${theme.metaTag}`}>{ch.code}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-slate-600">{lesson.pageRangeLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{lesson.estimatedMinutes} menit</span>
                              <span aria-hidden="true">·</span>
                              <span>Adaptif: {diffInfo.short}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              {lesson.updateStatus && (
                                <span
                                  title={lesson.updateStatus.note}
                                  className={`inline-flex items-center gap-1 font-bold ${
                                    isNewLesson ? 'text-emerald-700' : 'text-amber-700'
                                  }`}
                                >
                                  <Sparkles
                                    className={`w-3.5 h-3.5 ${
                                      isNewLesson ? 'text-emerald-500' : 'text-amber-500'
                                    }`}
                                  />
                                  {lesson.updateStatus.label}
                                </span>
                              )}
                              {isCompleted && (
                                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Selesai
                                </span>
                              )}
                            </div>
                          </div>

                          <h4 className="font-display text-xl font-bold text-slate-900 leading-snug">
                            {lesson.title}
                          </h4>

                          <p className="text-sm text-slate-600 leading-relaxed">{lesson.summary}</p>
                          {lesson.updateStatus && (
                            <p
                              className={`text-xs font-medium rounded-xl px-3 py-1.5 leading-snug border ${
                                isNewLesson
                                  ? 'text-emerald-950 bg-emerald-50/75 border-emerald-200/80'
                                  : 'text-amber-900 bg-amber-50/70 border-amber-200/80'
                              }`}
                            >
                              {isNewLesson ? 'Baru:' : 'Pembaruan:'} {lesson.updateStatus.note}
                            </p>
                          )}

                          {/* Mastery Progress Bar */}
                          <div className="space-y-1.5 pt-1">
                            <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                              <span>Penguasaan Materi</span>
                              <span className="font-bold text-slate-900">{topicMastery}%</span>
                            </div>
                            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  topicMastery >= 80
                                    ? 'bg-emerald-500'
                                    : topicMastery >= 40
                                      ? 'bg-sky-500'
                                      : 'bg-amber-400'
                                }`}
                                style={{ width: `${Math.max(4, topicMastery)}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Action Footer (Tablet-first 50px+ touch targets) */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            aria-label={`${isCompleted ? 'Ulangi' : 'Mulai'} ${lesson.title}`}
                            onClick={() => onStartLesson(lesson.id)}
                            className="flex-1 min-h-[50px] px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                          >
                            {isCompleted ? 'Ulangi Pelajaran' : 'Mulai Pelajaran'}
                            <ArrowRight className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            aria-label={`Kuis ${lesson.title}`}
                            onClick={() => onStartQuiz(lesson.id)}
                            className="min-h-[50px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                          >
                            <ClipboardCheck className="w-4 h-4 text-sky-700" />
                            Kuis{perf.bestQuizScore > 0 ? ` (${perf.bestQuizScore}%)` : ''}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Page-by-Page Textbook Guide (Hal. 4 - 59, 75 - 88 & 101 - 109) */}
      <TextbookPageGuide onStartLesson={onStartLesson} />
    </div>
  );
}

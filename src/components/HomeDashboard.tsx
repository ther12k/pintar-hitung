import { useId, useState, type ReactNode, type RefObject } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Boxes,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  Lightbulb,
  ListChecks,
  RefreshCw,
  Sparkles,
  Target,
  Volume2,
  type LucideIcon,
} from 'lucide-react';
import {
  getOverallMastery,
  getStudentRankTitle,
  getTopicMasteryPercent,
} from '../domain/adaptiveEngine';
import { CHAPTERS, LESSONS, ORDERED_TEXTBOOK_PAGES } from '../domain/curriculum';
import { DAILY_LEARNING_TIPS, getNextTipIndex, resolveSessionTipIndex } from '../domain/dailyTips';
import type { ChapterId, LessonDefinition, LessonId, StudentProgressState, TopicPerformance } from '../domain/types';
import { speakIndonesian } from '../utils/speech';
import { BaseTenBlocks } from './BaseTenBlocks';
import { TextbookPageGuide } from './TextbookPageGuide';
import { MathPostcardArt, SubjectStamp } from './ui/SubjectArt';
import { SubjectPostcard } from './ui/SubjectPostcard';

interface HomeDashboardProps {
  progress: StudentProgressState;
  selectedChapter: ChapterId | 'all';
  onChapterChange: (chapter: ChapterId | 'all') => void;
  onStartLesson: (lessonId: LessonId) => void;
  onStartQuiz: (target: LessonId | ChapterId) => void;
  onOpenLeaderboard: () => void;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

const chapterLabels: Record<ChapterId, string> = {
  'bab-1': 'Bilangan cacah',
  'bab-2': 'Pola gambar dan bilangan',
  'bab-3': 'Operasi ratusan',
};

const chapters = CHAPTERS.map((chapter, index) => ({
  ...chapter,
  number: index + 1,
  label: chapterLabels[chapter.id],
  lessons: LESSONS.filter((lesson) => lesson.chapter === chapter.id),
}));

const chapterFilters = [
  { id: 'all' as const, number: null, label: 'Semua bab', lessonCount: LESSONS.length },
  ...chapters.map(({ id, number, label, lessons }) => ({ id, number, label, lessonCount: lessons.length })),
];

const catalogHeading = 'math-catalog-heading';
const supportHeading = 'math-support-heading';
const sectionLink = 'inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-sm font-bold text-(--club-berry) underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--club-berry)';

function LessonCatalogRow({ lesson, performance, hasQuizScore, onStartLesson, onStartQuiz }: {
  lesson: LessonDefinition;
  performance: TopicPerformance;
  hasQuizScore: boolean;
  onStartLesson: HomeDashboardProps['onStartLesson'];
  onStartQuiz: HomeDashboardProps['onStartQuiz'];
}) {
  const rowId = useId();
  const completed = performance.lessonsCompleted > 0;
  const hasMastery = completed || performance.attempts > 0 || hasQuizScore;
  const hasStatus = hasMastery || Boolean(lesson.updateStatus);

  return (
    <li value={lesson.order} className="grid min-w-0 items-center gap-x-2 sm:grid-cols-[minmax(0,1fr)_auto]">
      <button
        id={`math-open-${lesson.id}`}
        type="button"
        aria-labelledby={`${rowId}-number ${rowId}-title`}
        aria-describedby={`${rowId}-summary ${rowId}-meta${hasStatus ? ` ${rowId}-status` : ''}`}
        onClick={() => onStartLesson(lesson.id)}
        className="club-lesson grid min-h-11 w-full min-w-0 scroll-my-16 grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 rounded-xl px-3 py-3 text-start sm:gap-x-4 sm:px-4 sm:py-3.5"
      >
        <span id={`${rowId}-number`} className="club-number grid size-8 shrink-0 place-items-center rounded-md font-mono text-sm leading-none font-bold tabular-nums sm:size-10">
          <span className="sr-only">Pelajaran </span>{String(lesson.order).padStart(2, '0')}
        </span>
        <span className="min-w-0">
          <span id={`${rowId}-title`} className="block font-display text-base leading-snug font-extrabold sm:text-lg">{lesson.title}</span>
          <span id={`${rowId}-summary`} className="mt-0.5 line-clamp-2 max-w-prose text-sm leading-relaxed text-(--club-muted)">{lesson.summary}</span>
          <span id={`${rowId}-meta`} className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm leading-relaxed text-(--club-muted)">
            <span>{lesson.pageRangeLabel}</span>
            <span>{lesson.estimatedMinutes} menit</span>
          </span>
          {hasStatus && (
            <span id={`${rowId}-status`} className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-relaxed">
              {completed && <span className="inline-flex items-center gap-1 font-bold text-(--club-teal)"><CircleCheck className="size-3.5 shrink-0" aria-hidden="true" /> Selesai</span>}
              {hasMastery && <span className="tabular-nums text-(--club-teal)">Penguasaan {getTopicMasteryPercent(performance)}%</span>}
              {lesson.updateStatus && <span className="inline-flex items-center gap-1 font-semibold text-(--club-muted)"><Sparkles className="size-3.5 shrink-0" aria-hidden="true" /> {lesson.updateStatus.label}</span>}
            </span>
          )}
        </span>
        <ChevronRight className="mt-1.5 size-4 shrink-0 text-(--club-berry) sm:size-5" aria-hidden="true" />
      </button>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pb-3.5 ps-14 pe-3 sm:flex-col sm:justify-center sm:px-0 sm:py-3.5 sm:pe-4">
        <button
          type="button"
          aria-labelledby={`${rowId}-quiz ${rowId}-title`}
          aria-describedby={hasQuizScore ? `${rowId}-score` : undefined}
          onClick={() => onStartQuiz(lesson.id)}
          className="club-button-secondary min-w-11 px-3"
        >
          <ClipboardCheck className="size-4 shrink-0" aria-hidden="true" />
          <span id={`${rowId}-quiz`}>Kuis</span>
        </button>
        {hasQuizScore && <span id={`${rowId}-score`} className="text-sm leading-relaxed tabular-nums text-(--club-teal)">Skor terbaik: {performance.bestQuizScore}%</span>}
      </div>
    </li>
  );
}

function DashboardDisclosure({ icon: Icon, title, hint, children }: {
  icon: LucideIcon;
  title: string;
  hint: ReactNode;
  children: ReactNode;
}) {
  return (
    <details className="group min-w-0">
      <summary className="club-lesson grid min-h-11 min-w-0 list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl p-3 sm:gap-4 sm:px-4 [&::-webkit-details-marker]:hidden">
        <span className="club-number grid size-9 shrink-0 place-items-center rounded-md"><Icon className="size-5" aria-hidden="true" /></span>
        <span className="min-w-0">
          <span className="block font-display text-base leading-snug font-extrabold">{title}</span>
          <span className="mt-0.5 block text-sm leading-relaxed text-(--club-muted)">{hint}</span>
        </span>
        <ChevronDown className="size-5 shrink-0 text-(--club-berry) group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="min-w-0 px-3 pt-2 pb-4 sm:px-4 sm:pb-5">{children}</div>
    </details>
  );
}

function LearningProgress({ progress, overallMastery, onOpenLeaderboard }: {
  progress: StudentProgressState;
  overallMastery: number;
  onOpenLeaderboard: () => void;
}) {
  const rank = getStudentRankTitle(progress.xp);
  const dailyGoal = Math.max(1, progress.profile.dailyGoalQuestions);
  const goalReached = progress.todayQuestionsSolved >= dailyGoal;
  const atTopRank = rank.progressPercent === 100 && progress.xp >= rank.nextLevelXp;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div className="min-w-0 space-y-1.5">
          <h3 className="text-base font-bold">Target harian</h3>
          <p className="text-sm tabular-nums text-(--club-muted)">{progress.todayQuestionsSolved} dari {dailyGoal} soal</p>
          <progress aria-label="Target harian" value={Math.min(dailyGoal, progress.todayQuestionsSolved)} max={dailyGoal} className="block h-2.5 w-full accent-(--club-teal)" />
          {goalReached && <p className="inline-flex items-center gap-1.5 text-sm font-bold text-(--club-teal)"><CircleCheck className="size-4 shrink-0" aria-hidden="true" /> Target tercapai</p>}
        </div>
        <div className="min-w-0 space-y-1.5">
          <h3 className="text-base font-bold">Level {rank.level} · {rank.title}</h3>
          <p className="text-sm tabular-nums text-(--club-muted)">{progress.xp} XP · {atTopRank ? 'Level tertinggi' : `Level berikutnya: ${rank.nextLevelXp} XP`}</p>
          <progress aria-label="Progres level" value={rank.progressPercent} max={100} className="block h-2.5 w-full accent-(--club-teal)" />
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
        {[
          { label: 'Bintang', value: progress.stars },
          { label: 'Jawaban benar beruntun', value: progress.currentStreak },
          { label: 'Lencana', value: progress.unlockedBadgeIds.length },
          { label: 'Penguasaan total', value: `${overallMastery}%` },
        ].map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-(--club-muted)">{label}</dt>
            <dd className="font-display text-lg font-extrabold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className="club-button-secondary" onClick={onOpenLeaderboard}>Lihat peringkat <ChevronRight className="size-4 shrink-0" aria-hidden="true" /></button>
    </div>
  );
}

function LearningTip() {
  const [tipIndex, setTipIndex] = useState(resolveSessionTipIndex);
  const [audioFailed, setAudioFailed] = useState(false);
  const activeTip = DAILY_LEARNING_TIPS[tipIndex] ?? DAILY_LEARNING_TIPS[0];
  const supportsSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  return (
    <div className="space-y-3">
      <div aria-live="polite" className="max-w-prose space-y-2">
        <p className="text-xs font-bold tabular-nums text-(--club-teal)">{activeTip.topicTag} · {tipIndex + 1} dari {DAILY_LEARNING_TIPS.length} tips</p>
        <h3 className="font-display text-lg leading-snug font-extrabold">{activeTip.title}</h3>
        <p className="text-sm leading-relaxed">{activeTip.body}</p>
        <p className="rounded-lg border border-(--club-edge) bg-slate-50 px-3 py-2 font-mono text-sm leading-relaxed tabular-nums">Contoh: {activeTip.example}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="club-button-secondary" onClick={() => {
          setTipIndex((prev) => getNextTipIndex(prev, DAILY_LEARNING_TIPS.length));
          setAudioFailed(false);
        }}>
          <RefreshCw className="size-4 shrink-0" aria-hidden="true" /> Tips lainnya
        </button>
        {supportsSpeech && (
          <button type="button" className="club-button-secondary" onClick={() => {
            setAudioFailed(!speakIndonesian(`${activeTip.title}. ${activeTip.body} Contoh: ${activeTip.example}`));
          }}>
            <Volume2 className="size-4 shrink-0" aria-hidden="true" /> Dengarkan tips
          </button>
        )}
      </div>
      <p role="status" className={audioFailed ? 'text-sm text-(--club-muted)' : 'sr-only'}>{audioFailed && 'Audio tidak dapat diputar. Kamu masih bisa membaca tips di atas.'}</p>
    </div>
  );
}

const blockPresets = [
  { label: '125 (Rak 1)', ratusan: 1, puluhan: 2, satuan: 5 },
  { label: '522 (Aktivitas 1.1)', ratusan: 5, puluhan: 2, satuan: 2 },
  { label: '707 (Nol puluhan)', ratusan: 7, puluhan: 0, satuan: 7 },
  { label: '1.000 (Seribu)', ratusan: 10, puluhan: 0, satuan: 0 },
];

function CubeSandbox() {
  const [blocks, setBlocks] = useState({ ratusan: 2, puluhan: 4, satuan: 9 });

  return (
    <div className="space-y-3 [&_button]:min-h-11">
      <p className="max-w-prose text-sm leading-relaxed">Pilih contoh, atau gunakan tombol + dan − untuk menyusun ratusan, puluhan, dan satuan.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Contoh bilangan untuk lab kubus">
        {blockPresets.map(({ label, ...preset }) => (
          <button key={label} type="button" className="club-button-secondary px-3 font-mono tabular-nums" onClick={() => setBlocks(preset)}>{label}</button>
        ))}
      </div>
      <BaseTenBlocks {...blocks} interactive onChange={setBlocks} />
      <p role="status" className="sr-only">Bilangan di lab: {blocks.ratusan * 100 + blocks.puluhan * 10 + blocks.satuan}</p>
    </div>
  );
}

export function HomeDashboard({ progress, selectedChapter, onChapterChange, onStartLesson, onStartQuiz, onOpenLeaderboard, headingRef }: HomeDashboardProps) {
  const filterId = useId();
  const resultsId = `${filterId}-lessons`;
  const chaptersToDisplay = selectedChapter === 'all' ? chapters : chapters.filter(({ id }) => id === selectedChapter);
  const mastery = getOverallMastery(progress);
  const dailyGoal = Math.max(1, progress.profile.dailyGoalQuestions);
  const isFreshStart = mastery.totalAttempts === 0 && mastery.completedLessonsCount === 0 && progress.activityLog.length === 0;
  const name = progress.profile.name.trim();
  const triedQuizzes = new Set(progress.activityLog.filter(({ type }) => type === 'kuis').map(({ lessonId }) => lessonId));

  // Continue the first unfinished lesson; when all are done, revisit the one with the lowest mastery.
  const recommendedLesson = LESSONS.find(({ id }) => progress.topics[id].lessonsCompleted === 0) ??
    [...LESSONS].sort((a, b) => getTopicMasteryPercent(progress.topics[a.id]) - getTopicMasteryPercent(progress.topics[b.id]))[0];
  const recommendationAction = progress.topics[recommendedLesson.id].lessonsCompleted > 0 ? 'Ulangi' : isFreshStart ? 'Mulai' : 'Lanjut ke';

  return (
    <div lang="id" className="club-catalog min-w-0 space-y-7 wrap-anywhere sm:space-y-9">
      <SubjectPostcard
        headingId="math-home-heading"
        headingRef={headingRef}
        kicker="Kartu pos · Kelas 3"
        title={<span className="club-swash">Matematika</span>}
        description={<><strong>Halo{name && <>, <bdi>{name}</bdi></>}!</strong> Kenali bilangan sampai 1.000, cari pola, lalu coba berhitung.</>}
        stamp={<SubjectStamp subject="matematika" className="size-9" />}
        art={<MathPostcardArt className="h-auto w-full" />}
        actionLabel={`${recommendationAction} ${recommendedLesson.code}`}
        actionTitle={recommendedLesson.title}
        onAction={() => onStartLesson(recommendedLesson.id)}
      />

      <section aria-labelledby={catalogHeading} className="min-w-0">
        <p className="club-kicker flex items-center gap-2"><span aria-hidden="true" className="h-px w-6 shrink-0 bg-current" /> Album pelajaran</p>
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <h2 id={catalogHeading} tabIndex={-1} className="scroll-my-16 font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl lg:scroll-mt-20">Pilih bab</h2>
          <a href={`#${supportHeading}`} className={sectionLink}>Progres dan alat bantu <ArrowDown className="size-4 shrink-0" aria-hidden="true" /></a>
        </div>
        {selectedChapter === 'all' && (
          <p className="flex items-start gap-2 text-sm leading-relaxed tabular-nums text-(--club-muted)">
            <ListChecks className="size-5 shrink-0 text-(--club-teal)" aria-hidden="true" />
            <span><strong>{mastery.completedLessonsCount} dari {LESSONS.length}</strong> pelajaran selesai</span>
          </p>
        )}

        <fieldset className="mt-2 min-w-0 sm:mt-4">
          <legend className="sr-only">Filter bab pelajaran</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {chapterFilters.map(({ id, number, label, lessonCount }) => {
              const selected = selectedChapter === id;
              return (
                <label key={id} className="relative min-w-0 cursor-pointer">
                  <input type="radio" name={`${filterId}-chapter`} value={id} checked={selected} onChange={() => onChapterChange(id)} aria-controls={resultsId} className="club-choice sr-only" />
                  <span className="club-topic-card relative flex h-full min-h-11 min-w-0 flex-col items-start gap-1.5 rounded-xl px-2.5 py-2.5 sm:px-3 sm:py-3 lg:flex-row lg:gap-3 lg:px-4">
                    <span aria-hidden="true" className="club-number grid size-7 shrink-0 place-items-center rounded-md font-mono text-sm font-bold tabular-nums lg:size-9">
                      {number === null ? <BookOpen className="size-4" /> : String(number).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-sm leading-snug font-extrabold lg:text-base">
                        {number !== null && <span className="sr-only">Bab {number}: </span>}{label}
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug tabular-nums text-(--club-muted)">{lessonCount} pelajaran</span>
                    </span>
                    <span aria-hidden="true" className="club-choice-mark absolute end-2.5 top-2.5 grid size-3.5 shrink-0 place-items-center rounded-full sm:size-4 lg:static lg:mt-0.5">
                      {selected && <Check className="size-2.5 sm:size-3" strokeWidth={3} />}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div id={resultsId} className="mt-5 min-w-0 space-y-7 sm:space-y-9">
          {chaptersToDisplay.map((chapter) => {
            const chapterHeading = `${filterId}-${chapter.id}`;
            const chapterCompleted = chapter.lessons.filter(({ id }) => progress.topics[id].lessonsCompleted > 0).length;
            const chapterMastery = Math.round(chapter.lessons.reduce((total, { id }) => total + getTopicMasteryPercent(progress.topics[id]), 0) / Math.max(1, chapter.lessons.length));

            return (
              <section key={chapter.id} aria-labelledby={chapterHeading} className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2.5">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs leading-relaxed tabular-nums text-(--club-muted)">
                      <span className="club-kicker">{chapter.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.pageRange}</span>
                    </p>
                    <h3 id={chapterHeading} className="mt-0.5 font-display text-xl leading-snug font-extrabold sm:text-2xl">{chapter.title}</h3>
                    <p className="mt-0.5 max-w-prose text-sm leading-relaxed text-(--club-muted)">{chapter.description}</p>
                    {(chapterCompleted > 0 || chapterMastery > 0) && (
                      <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-sm leading-relaxed tabular-nums text-(--club-teal)">
                        <span><strong>{chapterCompleted} dari {chapter.lessons.length}</strong> pelajaran selesai</span>
                        <span>Penguasaan {chapterMastery}%</span>
                      </p>
                    )}
                  </div>
                  <button type="button" onClick={() => onStartQuiz(chapter.id)} className="club-button-secondary">
                    <ClipboardCheck className="size-4 shrink-0" aria-hidden="true" /> Kuis {chapter.code}
                  </button>
                </div>
                <ol role="list" aria-labelledby={chapterHeading} className="club-index rounded-xl">
                  {chapter.lessons.map((lesson) => {
                    const performance = progress.topics[lesson.id];
                    return <LessonCatalogRow key={lesson.id} lesson={lesson} performance={performance} hasQuizScore={performance.bestQuizScore > 0 || triedQuizzes.has(lesson.id)} onStartLesson={onStartLesson} onStartQuiz={onStartQuiz} />;
                  })}
                </ol>
              </section>
            );
          })}
        </div>
      </section>

      <section aria-labelledby={supportHeading} className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-x-5">
          <h2 id={supportHeading} tabIndex={-1} className="scroll-my-16 font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl lg:scroll-mt-20">Progres dan alat bantu</h2>
          <a href={`#${catalogHeading}`} className={sectionLink}>Ke daftar pelajaran <ArrowUp className="size-4 shrink-0" aria-hidden="true" /></a>
        </div>
        <ul role="list" className="club-index rounded-xl">
          <li>
            <DashboardDisclosure icon={Target} title="Progres belajar" hint={<span className="tabular-nums">Target harian: {progress.todayQuestionsSolved} dari {dailyGoal} soal{progress.todayQuestionsSolved >= dailyGoal && ' · Tercapai'}</span>}>
              <LearningProgress progress={progress} overallMastery={mastery.overallMasteryPercent} onOpenLeaderboard={onOpenLeaderboard} />
            </DashboardDisclosure>
          </li>
          <li>
            <DashboardDisclosure icon={Lightbulb} title="Tips belajar harian" hint="Cara singkat untuk mengingat materi.">
              <LearningTip />
            </DashboardDisclosure>
          </li>
          <li>
            <DashboardDisclosure icon={Boxes} title="Lab kubus satuan" hint="Susun bilangan dengan papan, batang, dan kubus.">
              <CubeSandbox />
            </DashboardDisclosure>
          </li>
          <li>
            <DashboardDisclosure icon={BookOpen} title="Panduan buku per halaman" hint={`Penjelasan dan contoh dari ${ORDERED_TEXTBOOK_PAGES.length} halaman buku.`}>
              <TextbookPageGuide onStartLesson={onStartLesson} />
            </DashboardDisclosure>
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-(--club-muted)">Segera hadir: Bahasa Indonesia dan Seni Budaya</p>
      </section>
    </div>
  );
}

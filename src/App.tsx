import { useCallback, useEffect, useRef, useState } from 'react';
import { CelebrationOverlay } from './components/CelebrationOverlay';
import { EnglishWorkspace } from './components/EnglishWorkspace';
import { HomeDashboard } from './components/HomeDashboard';
import { IpasWorkspace } from './components/IpasWorkspace';
import { LeaderboardView } from './components/LeaderboardView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { ParentDashboard } from './components/ParentDashboard';
import { QuizCenter } from './components/QuizCenter';
import { TopNav } from './components/TopNav';
import { SubjectNav } from './components/ui/SubjectNav';
import {
  appendActivityLog,
  applyQuizRecordsToTopics,
  calculateAnswerReward,
  computeUnlockedBadges,
  evaluateAdaptiveDifficulty,
  getLocalDateKey,
} from './domain/adaptiveEngine';
import { detectCelebrationEvent, type CelebrationPayload } from './domain/celebration';
import { getLessonById, LESSONS } from './domain/curriculum';
import { loadProgressState, resetProgressState, saveProgressState } from './domain/storage';
import type {
  ActiveSubjectId,
  AdaptiveAdjustment,
  AppView,
  ChapterId,
  DifficultyLevel,
  LessonId,
  StudentProfile,
  StudentProgressState,
} from './domain/types';
import { fireCelebrationConfetti } from './utils/confetti';

function getLocationSubject(): ActiveSubjectId {
  if (typeof window === 'undefined') return 'matematika';
  const subject = new URLSearchParams(window.location.search).get('subject');
  return subject === 'ipas' || subject === 'bahasa-inggris' ? subject : 'matematika';
}

const subjectTitles: Record<ActiveSubjectId, string> = {
  matematika: 'Matematika',
  ipas: 'Jelajah IPAS',
  'bahasa-inggris': 'Bahasa Inggris',
};

function getSubjectHref(subject: ActiveSubjectId): string {
  const url = new URL(window.location.href);
  if (subject === 'matematika') url.searchParams.delete('subject');
  else url.searchParams.set('subject', subject);
  url.searchParams.delete('autostart');
  return `${url.pathname}${url.search}`;
}

export default function App() {
  const [activeSubject, setActiveSubject] = useState(getLocationSubject);
  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgressState());
  const [activeView, setActiveView] = useState<AppView>('belajar');
  const [activeLessonId, setActiveLessonId] = useState<LessonId>('kubus-nilai-tempat');
  const [selectedChapter, setSelectedChapter] = useState<ChapterId | 'all'>(() =>
    LESSONS.find((lesson) => progress.topics[lesson.id].lessonsCompleted === 0)?.chapter ?? 'bab-1',
  );
  const [pendingQuizTarget, setPendingQuizTarget] = useState<LessonId | ChapterId | null>(null);
  const [celebration, setCelebration] = useState<CelebrationPayload | null>(null);
  const pendingFocus = useRef<'heading' | 'lesson-button' | null>(null);

  useEffect(() => {
    saveProgressState(progress);
  }, [progress]);

  // Support optional ?autostart=1 query param to jump right into Math Lesson 1.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (getLocationSubject() === 'matematika' && params.get('autostart') === '1') {
      setActiveLessonId('kubus-nilai-tempat');
      setActiveView('pelajaran');
    }

    const syncSubject = () => setActiveSubject(getLocationSubject());
    window.addEventListener('popstate', syncSubject);
    return () => window.removeEventListener('popstate', syncSubject);
  }, []);

  useEffect(() => {
    document.title = `${subjectTitles[activeSubject]} — PintarHitung`;
  }, [activeSubject]);

  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target === 'lesson-button') {
      const lessonButton = document.getElementById(`math-open-${activeLessonId}`);
      if (lessonButton) {
        lessonButton.focus({ preventScroll: true });
        lessonButton.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        return;
      }
    }
    const main = document.getElementById('main-content');
    (main?.querySelector<HTMLElement>('h1[tabindex="-1"]') ?? main)?.focus({ preventScroll: true });
  }, [activeSubject, activeView, activeLessonId]);

  const handleSwitchSubject = (subject: ActiveSubjectId) => {
    if (subject === activeSubject) return;
    pendingFocus.current = 'heading';
    if (subject === 'matematika') setActiveView('belajar');

    window.history.pushState(window.history.state, '', getSubjectHref(subject));
    setActiveSubject(subject);
    window.scrollTo(0, 0);
  };

  const triggerCelebrationIfEarned = useCallback(
    (previousBadgeIds: string[], nextBadgeIds: string[], studentName: string, quizScorePercent?: number) => {
      const event = detectCelebrationEvent({
        previousBadgeIds,
        nextBadgeIds,
        quizScorePercent,
        studentName,
      });
      if (event) {
        setCelebration(event);
        fireCelebrationConfetti(event.kind);
      }
    },
    [],
  );

  const handleDismissCelebration = useCallback(() => {
    setCelebration(null);
  }, []);

  const handleNavigate = (view: AppView, focus: 'heading' | 'lesson-button' = 'heading') => {
    if (view !== activeView) pendingFocus.current = focus;
    setActiveView(view);
    window.scrollTo(0, 0);
  };

  const handleStartLesson = (lessonId: LessonId) => {
    if (selectedChapter !== 'all') setSelectedChapter(getLessonById(lessonId).chapter);
    setActiveLessonId(lessonId);
    handleNavigate('pelajaran');
  };

  const handleStartQuiz = (target: LessonId | ChapterId) => {
    setPendingQuizTarget(target);
    handleNavigate('kuis');
  };

  const handleRecordPracticeAnswer = (params: {
    lessonId: LessonId;
    isCorrect: boolean;
    usedHint: boolean;
  }): {
    adjustment: AdaptiveAdjustment;
    xpEarned: number;
    starsEarned: number;
    nextDifficulty: DifficultyLevel;
  } => {
    const currentTopic = progress.topics[params.lessonId];
    const { updatedTopic, adjustment } = evaluateAdaptiveDifficulty(
      currentTopic,
      params.isCorrect,
      params.usedHint,
    );
    const nextStreak = params.isCorrect ? progress.currentStreak + 1 : 0;
    const reward = calculateAnswerReward(
      currentTopic.difficulty,
      params.isCorrect,
      params.usedHint,
      nextStreak,
    );

    const prevBadges = progress.unlockedBadgeIds;
    const nextState: StudentProgressState = {
      ...progress,
      xp: progress.xp + reward.xp,
      weeklyXp: progress.weeklyXp + reward.xp,
      stars: progress.stars + reward.stars,
      currentStreak: nextStreak,
      bestStreak: Math.max(progress.bestStreak, nextStreak),
      todayQuestionsSolved: progress.todayQuestionsSolved + 1,
      lastActiveDate: getLocalDateKey(),
      topics: {
        ...progress.topics,
        [params.lessonId]: updatedTopic,
      },
    };
    nextState.unlockedBadgeIds = computeUnlockedBadges(nextState);
    setProgress(nextState);
    triggerCelebrationIfEarned(prevBadges, nextState.unlockedBadgeIds, nextState.profile.name);

    return {
      adjustment,
      xpEarned: reward.xp,
      starsEarned: reward.stars,
      nextDifficulty: updatedTopic.difficulty,
    };
  };

  const handleCompleteLesson = (params: {
    lessonId: LessonId;
    correctCount: number;
    totalCount: number;
    xpEarned: number;
    starsEarned: number;
    hintsUsed: number;
    difficulty: DifficultyLevel;
  }) => {
    const lesson = getLessonById(params.lessonId);
    const scorePercent = Math.round((params.correctCount / Math.max(1, params.totalCount)) * 100);
    const prevBadges = progress.unlockedBadgeIds;
    const topic = progress.topics[params.lessonId];
    const nextState: StudentProgressState = {
      ...progress,
      topics: {
        ...progress.topics,
        [params.lessonId]: {
          ...topic,
          lessonsCompleted: topic.lessonsCompleted + 1,
          lastPracticedAt: new Date().toISOString(),
        },
      },
      activityLog: appendActivityLog(progress.activityLog, {
        id: `latihan-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: 'latihan',
        lessonId: params.lessonId,
        title: `Latihan ${lesson.code}: ${lesson.shortTitle}`,
        scorePercent,
        correctCount: params.correctCount,
        totalCount: params.totalCount,
        xpEarned: params.xpEarned,
        starsEarned: params.starsEarned,
        difficulty: params.difficulty,
        hintsUsed: params.hintsUsed,
      }),
    };
    nextState.unlockedBadgeIds = computeUnlockedBadges(nextState);
    setProgress(nextState);
    triggerCelebrationIfEarned(prevBadges, nextState.unlockedBadgeIds, nextState.profile.name);
  };

  const handleCompleteQuiz = (params: {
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
  }) => {
    const prevBadges = progress.unlockedBadgeIds;
    const updatedTopics = applyQuizRecordsToTopics(
      progress.topics,
      params.questionRecords,
      params.target,
      params.scorePercent,
    );

    const nextState: StudentProgressState = {
      ...progress,
      xp: progress.xp + params.xpEarned,
      weeklyXp: progress.weeklyXp + params.xpEarned,
      stars: progress.stars + params.starsEarned,
      todayQuestionsSolved: progress.todayQuestionsSolved + params.totalCount,
      lastActiveDate: getLocalDateKey(),
      topics: updatedTopics,
      activityLog: appendActivityLog(progress.activityLog, {
        id: `kuis-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: 'kuis',
        lessonId: params.target,
        title: params.title,
        scorePercent: params.scorePercent,
        correctCount: params.correctCount,
        totalCount: params.totalCount,
        xpEarned: params.xpEarned,
        starsEarned: params.starsEarned,
        difficulty: params.difficulty,
        hintsUsed: params.hintsUsed,
      }),
    };
    nextState.unlockedBadgeIds = computeUnlockedBadges(nextState);
    setProgress(nextState);
    triggerCelebrationIfEarned(
      prevBadges,
      nextState.unlockedBadgeIds,
      nextState.profile.name,
      params.scorePercent,
    );
  };

  const handleUpdateProfile = (patch: Partial<StudentProfile>) => {
    setProgress((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
      },
    }));
  };

  const handleSetTopicDifficulty = (lessonId: LessonId, difficulty: DifficultyLevel) => {
    setProgress((prev) => {
      const nextState: StudentProgressState = {
        ...prev,
        topics: {
          ...prev.topics,
          [lessonId]: {
            ...prev.topics[lessonId],
            difficulty,
            consecutiveCorrect: 0,
            consecutiveWrong: 0,
          },
        },
      };
      nextState.unlockedBadgeIds = computeUnlockedBadges(nextState);
      return nextState;
    });
  };

  const handleResetAll = () => {
    const fresh = resetProgressState();
    setProgress(fresh);
    setCelebration(null);
  };

  return (
    <div className={`club-surface flex min-h-screen flex-col text-slate-900 ${activeSubject === 'matematika' ? 'club-math' : ''}`}>
      <SubjectNav active={activeSubject} getHref={getSubjectHref} onSelect={handleSwitchSubject} />
      {activeSubject === 'ipas' ? (
        <IpasWorkspace studentName={progress.profile.name} />
      ) : activeSubject === 'bahasa-inggris' ? (
        <EnglishWorkspace studentName={progress.profile.name} />
      ) : (
        <>
          <TopNav activeView={activeView} onNavigate={handleNavigate} />
          <CelebrationOverlay celebration={celebration} onDismiss={handleDismissCelebration} />

          <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-12 sm:px-6 sm:pt-7">
            {activeView === 'belajar' && (
              <HomeDashboard
                progress={progress}
                selectedChapter={selectedChapter}
                onChapterChange={setSelectedChapter}
                onStartLesson={handleStartLesson}
                onStartQuiz={handleStartQuiz}
                onOpenLeaderboard={() => handleNavigate('peringkat')}
              />
            )}

            {activeView === 'pelajaran' && (
              <LessonWorkspace
                key={activeLessonId}
                lessonId={activeLessonId}
                progress={progress}
                onBack={() => handleNavigate('belajar', 'lesson-button')}
                onRecordPracticeAnswer={handleRecordPracticeAnswer}
                onCompleteLesson={handleCompleteLesson}
                onLaunchLessonQuiz={handleStartQuiz}
              />
            )}

            {activeView === 'kuis' && (
              <QuizCenter
                progress={progress}
                initialTarget={pendingQuizTarget}
                onClearInitialTarget={() => setPendingQuizTarget(null)}
                onCompleteQuiz={handleCompleteQuiz}
                onOpenLeaderboard={() => handleNavigate('peringkat')}
              />
            )}

            {activeView === 'peringkat' && <LeaderboardView progress={progress} onUpdateProfile={handleUpdateProfile} />}

            {activeView === 'orang-tua' && (
              <ParentDashboard
                progress={progress}
                onSetTopicDifficulty={handleSetTopicDifficulty}
                onUpdateDailyGoal={(goal) => handleUpdateProfile({ dailyGoalQuestions: goal })}
                onResetAllProgress={handleResetAll}
              />
            )}
          </main>

          <footer className="club-chrome hidden border-t lg:block">
            <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6 py-4 text-xs text-(--club-muted)">
              <span>PintarHitung · Matematika kelas 3</span>
              <span>Data belajar Matematika tersimpan di perangkat ini.</span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

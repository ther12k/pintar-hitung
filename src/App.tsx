import { useEffect, useState } from 'react';
import { HomeDashboard } from './components/HomeDashboard';
import { LeaderboardView } from './components/LeaderboardView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { ParentDashboard } from './components/ParentDashboard';
import { QuizCenter } from './components/QuizCenter';
import { TopNav } from './components/TopNav';
import {
  appendActivityLog,
  calculateAnswerReward,
  computeUnlockedBadges,
  evaluateAdaptiveDifficulty,
} from './domain/adaptiveEngine';
import { getLessonById, LESSONS } from './domain/curriculum';
import { loadProgressState, resetProgressState, saveProgressState } from './domain/storage';
import type {
  AdaptiveAdjustment,
  AppView,
  DifficultyLevel,
  LessonId,
  StudentProfile,
  StudentProgressState,
} from './domain/types';

export default function App() {
  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgressState());
  const [activeView, setActiveView] = useState<AppView>('belajar');
  const [activeLessonId, setActiveLessonId] = useState<LessonId>('kubus-nilai-tempat');
  const [pendingQuizTarget, setPendingQuizTarget] = useState<LessonId | 'bab-1' | null>(null);

  useEffect(() => {
    saveProgressState(progress);
  }, [progress]);

  // Support optional ?autostart=1 query param to jump right into Lesson 1
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      setActiveLessonId('kubus-nilai-tempat');
      setActiveView('pelajaran');
    }
  }, []);

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLesson = (lessonId: LessonId) => {
    setActiveLessonId(lessonId);
    setActiveView('pelajaran');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (target: LessonId | 'bab-1') => {
    setPendingQuizTarget(target);
    setActiveView('kuis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickStart = () => {
    const nextLesson =
      LESSONS.find((l) => progress.topics[l.id].lessonsCompleted === 0) ?? LESSONS[0];
    handleStartLesson(nextLesson.id);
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

    setProgress((prev) => {
      const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
      const nextState: StudentProgressState = {
        ...prev,
        xp: prev.xp + reward.xp,
        weeklyXp: prev.weeklyXp + reward.xp,
        stars: prev.stars + reward.stars,
        currentStreak: nextStreak,
        bestStreak: nextBestStreak,
        todayQuestionsSolved: prev.todayQuestionsSolved + 1,
        topics: {
          ...prev.topics,
          [params.lessonId]: updatedTopic,
        },
      };
      nextState.unlockedBadgeIds = computeUnlockedBadges(nextState);
      return nextState;
    });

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
    setProgress((prev) => {
      const topic = prev.topics[params.lessonId];
      const nextState: StudentProgressState = {
        ...prev,
        topics: {
          ...prev.topics,
          [params.lessonId]: {
            ...topic,
            lessonsCompleted: topic.lessonsCompleted + 1,
            lastPracticedAt: new Date().toISOString(),
          },
        },
        activityLog: appendActivityLog(prev.activityLog, {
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
      return nextState;
    });
  };

  const handleCompleteQuiz = (params: {
    target: LessonId | 'bab-1';
    title: string;
    correctCount: number;
    totalCount: number;
    scorePercent: number;
    xpEarned: number;
    starsEarned: number;
    hintsUsed: number;
    difficulty: DifficultyLevel;
  }) => {
    setProgress((prev) => {
      const updatedTopics = { ...prev.topics };
      if (params.target !== 'bab-1') {
        const existing = updatedTopics[params.target];
        updatedTopics[params.target] = {
          ...existing,
          bestQuizScore: Math.max(existing.bestQuizScore, params.scorePercent),
          lastPracticedAt: new Date().toISOString(),
        };
      }

      const nextState: StudentProgressState = {
        ...prev,
        xp: prev.xp + params.xpEarned,
        weeklyXp: prev.weeklyXp + params.xpEarned,
        stars: prev.stars + params.starsEarned,
        todayQuestionsSolved: prev.todayQuestionsSolved + params.totalCount,
        topics: updatedTopics,
        activityLog: appendActivityLog(prev.activityLog, {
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
      return nextState;
    });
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
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopNav
        activeView={activeView}
        onNavigate={handleNavigate}
        studentName={progress.profile.name}
        xp={progress.xp}
        stars={progress.stars}
        onQuickStartLesson={handleQuickStart}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-24 md:pb-12">
        {activeView === 'belajar' && (
          <HomeDashboard
            progress={progress}
            onStartLesson={handleStartLesson}
            onStartQuiz={handleStartQuiz}
            onOpenLeaderboard={() => handleNavigate('peringkat')}
          />
        )}

        {activeView === 'pelajaran' && (
          <LessonWorkspace
            lessonId={activeLessonId}
            progress={progress}
            onBack={() => handleNavigate('belajar')}
            onRecordPracticeAnswer={handleRecordPracticeAnswer}
            onCompleteLesson={handleCompleteLesson}
            onLaunchLessonQuiz={(id) => handleStartQuiz(id)}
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

        {activeView === 'peringkat' && (
          <LeaderboardView
            progress={progress}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeView === 'orang-tua' && (
          <ParentDashboard
            progress={progress}
            onSetTopicDifficulty={handleSetTopicDifficulty}
            onUpdateDailyGoal={(goal) => handleUpdateProfile({ dailyGoalQuestions: goal })}
            onResetAllProgress={handleResetAll}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-slate-500">
          <span>PintarHitung · Matematika SD/MI Kelas III — Bilangan Cacah Sampai dengan 1.000</span>
          <span>Data belajar tersimpan otomatis di perangkat ini</span>
        </div>
      </footer>
    </div>
  );
}

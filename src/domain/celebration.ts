import { BADGES } from './curriculum';
import type { BadgeDefinition } from './types';

export type CelebrationKind = 'perfect-and-badge' | 'perfect-quiz' | 'new-badge';

export interface CelebrationPayload {
  id: string;
  kind: CelebrationKind;
  title: string;
  message: string;
  unlockedBadges: BadgeDefinition[];
}

/**
 * Menentukan secara murni apakah aksi siswa memicu efek perayaan (confetti + banner),
 * yaitu ketika membuka minimal satu lencana baru dan/atau meraih skor kuis sempurna 100%.
 */
export function detectCelebrationEvent(params: {
  previousBadgeIds: string[];
  nextBadgeIds: string[];
  quizScorePercent?: number | null;
  studentName: string;
}): CelebrationPayload | null {
  const prevSet = new Set(params.previousBadgeIds);
  const newlyUnlockedIds = params.nextBadgeIds.filter((id) => !prevSet.has(id));
  const unlockedBadges = newlyUnlockedIds
    .map((id) => BADGES.find((b) => b.id === id))
    .filter((b): b is BadgeDefinition => Boolean(b));

  const isPerfectQuiz = params.quizScorePercent === 100;
  const hasNewBadges = unlockedBadges.length > 0;

  if (!isPerfectQuiz && !hasNewBadges) {
    return null;
  }

  const badgeNames = unlockedBadges.map((b) => b.title).join(', ');

  if (isPerfectQuiz && hasNewBadges) {
    return {
      id: `cel-${Date.now()}`,
      kind: 'perfect-and-badge',
      title: `Sempurna 100% & Lencana Baru!`,
      message: `Luar biasa, ${params.studentName}! Kamu meraih nilai 100% dan membuka lencana: ${badgeNames}.`,
      unlockedBadges,
    };
  }

  if (isPerfectQuiz) {
    return {
      id: `cel-${Date.now()}`,
      kind: 'perfect-quiz',
      title: 'Skor Kuis Sempurna 100%!',
      message: `Hebat sekali, ${params.studentName}! Semua soal kuis terjawab benar tanpa cela!`,
      unlockedBadges: [],
    };
  }

  return {
    id: `cel-${Date.now()}`,
    kind: 'new-badge',
    title:
      unlockedBadges.length === 1
        ? `Lencana Baru: ${unlockedBadges[0].title}!`
        : `${unlockedBadges.length} Lencana Baru Terbuka!`,
    message:
      unlockedBadges.length === 1
        ? `Selamat, ${params.studentName}! ${unlockedBadges[0].description}`
        : `Selamat, ${params.studentName}! Kamu membuka lencana: ${badgeNames}.`,
    unlockedBadges,
  };
}

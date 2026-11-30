import { createInitialProgressState, getLocalDateKey } from './adaptiveEngine';
import type { StudentProgressState } from './types';

const STORAGE_KEY = 'pintarhitung_sd3_progress_v2';

export function loadProgressState(now: Date = new Date()): StudentProgressState {
  if (typeof window === 'undefined') {
    return createInitialProgressState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialProgressState();
    }
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    const fallback = createInitialProgressState();
    if (!parsed || !parsed.profile || !parsed.topics) {
      return fallback;
    }
    const migratedName =
      !parsed.profile.name || parsed.profile.name === 'Rafi'
        ? fallback.profile.name
        : parsed.profile.name;

    const mergedTopics = { ...fallback.topics };
    for (const key of Object.keys(fallback.topics) as Array<keyof typeof fallback.topics>) {
      if (parsed.topics[key]) {
        mergedTopics[key] = { ...fallback.topics[key], ...parsed.topics[key] };
      }
    }

    const todayKey = getLocalDateKey(now);
    const isSameDay = !parsed.lastActiveDate || parsed.lastActiveDate === todayKey;

    return {
      ...fallback,
      ...parsed,
      todayQuestionsSolved: isSameDay ? (parsed.todayQuestionsSolved ?? 0) : 0,
      lastActiveDate: todayKey,
      profile: {
        ...fallback.profile,
        ...parsed.profile,
        name: migratedName,
      },
      topics: mergedTopics,
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds
        : fallback.unlockedBadgeIds,
      activityLog: Array.isArray(parsed.activityLog)
        ? parsed.activityLog
        : fallback.activityLog,
    };
  } catch {
    return createInitialProgressState();
  }
}

export function saveProgressState(state: StudentProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan kuota penyimpanan penuh tanpa mengganggu pembelajaran
  }
}

export function resetProgressState(): StudentProgressState {
  const fresh = createInitialProgressState();
  saveProgressState(fresh);
  return fresh;
}

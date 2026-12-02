import { IPAS_LESSONS } from './curriculum';

export const IPAS_PROGRESS_STORAGE_KEY = 'pintarhitung_ipas_progress_v1';

export interface IpasQuizRecord {
  attempts: number;
  bestCorrect: number;
}

export type IpasProgress = Partial<Record<string, IpasQuizRecord>>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseIpasProgress(raw: string | null): IpasProgress {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (!isRecord(data)) return {};

    const progress: IpasProgress = {};
    for (const lesson of IPAS_LESSONS) {
      const record = data[lesson.id];
      if (!isRecord(record)) continue;
      const { attempts, bestCorrect } = record;
      if (typeof attempts !== 'number' || !Number.isSafeInteger(attempts) || attempts < 1) continue;
      if (typeof bestCorrect !== 'number' || !Number.isSafeInteger(bestCorrect) || bestCorrect < 0 || bestCorrect > lesson.quiz.length) continue;
      progress[lesson.id] = { attempts, bestCorrect };
    }
    return progress;
  } catch {
    return {};
  }
}

export function recordIpasQuiz(progress: IpasProgress, lessonId: string, correct: number): IpasProgress {
  const lesson = IPAS_LESSONS.find((entry) => entry.id === lessonId);
  if (!lesson || !Number.isSafeInteger(correct) || correct < 0 || correct > lesson.quiz.length) return progress;

  const previous = progress[lessonId];
  return {
    ...progress,
    [lessonId]: {
      attempts: (previous?.attempts ?? 0) + 1,
      bestCorrect: Math.max(previous?.bestCorrect ?? 0, correct),
    },
  };
}

export function loadIpasProgress(): IpasProgress {
  try {
    return parseIpasProgress(window.localStorage.getItem(IPAS_PROGRESS_STORAGE_KEY));
  } catch {
    return {};
  }
}

export function saveIpasProgress(progress: IpasProgress): void {
  try {
    window.localStorage.setItem(IPAS_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Keep this session playable when browser storage is unavailable.
  }
}

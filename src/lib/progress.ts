// Client-side lesson progress storage using localStorage
export type LessonKey = { moduleId: string; lessonId: string };

const STORAGE_KEY = 'iaprende_progress_v1';

type ProgressMap = Record<string, boolean>; // key: `${moduleId}:${lessonId}` => completed

function safeGetStorage(): ProgressMap {
  if (typeof window === 'undefined') return {} as ProgressMap;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {} as ProgressMap;
  }
}

function safeSetStorage(map: ProgressMap) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {}
}

export function markLessonCompleted(moduleId: string, lessonId: string) {
  const map = safeGetStorage();
  map[`${moduleId}:${lessonId}`] = true;
  safeSetStorage(map);
}

export function isLessonCompleted(moduleId: string, lessonId: string): boolean {
  const map = safeGetStorage();
  return !!map[`${moduleId}:${lessonId}`];
}

export function getModuleProgress(moduleId: string, lessonIds: string[]) {
  const map = safeGetStorage();
  const completed = lessonIds.filter(id => map[`${moduleId}:${id}`]).length;
  return { completed, total: lessonIds.length, percent: lessonIds.length ? Math.round((completed / lessonIds.length) * 100) : 0 };
}

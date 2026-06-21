import type { ChapterId, Progress, QuestionResult } from "./types";

const STORAGE_KEY = "gkentei-progress-v1";

const emptyProgress = (): Progress => ({ results: {}, studied: [] });

function isProgress(value: unknown): value is Progress {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  const results = v["results"];
  return (
    typeof results === "object" &&
    results !== null &&
    !Array.isArray(results) &&
    Array.isArray(v["studied"])
  );
}

export function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return emptyProgress();
    const parsed: unknown = JSON.parse(raw);
    return isProgress(parsed) ? parsed : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage may be unavailable (private mode); the app still works in-memory.
  }
}

export function recordAnswer(
  progress: Progress,
  questionId: string,
  correct: boolean,
): Progress {
  const result: QuestionResult = { correct, answeredAt: Date.now() };
  return { ...progress, results: { ...progress.results, [questionId]: result } };
}

export function toggleSectionRead(
  progress: Progress,
  chapterId: ChapterId,
  sectionTitle: string,
): Progress {
  const all = progress.readSections ?? {};
  const current = all[chapterId] ?? [];
  const next = current.includes(sectionTitle)
    ? current.filter((t) => t !== sectionTitle)
    : [...current, sectionTitle];
  return { ...progress, readSections: { ...all, [chapterId]: next } };
}

export function readSectionsOf(
  progress: Progress,
  chapterId: ChapterId,
): readonly string[] {
  return progress.readSections?.[chapterId] ?? [];
}

export function toggleStudied(progress: Progress, chapterId: ChapterId): Progress {
  const studied = progress.studied.includes(chapterId)
    ? progress.studied.filter((id) => id !== chapterId)
    : [...progress.studied, chapterId];
  return { ...progress, studied };
}

export function resetProgress(): Progress {
  const next = emptyProgress();
  saveProgress(next);
  return next;
}

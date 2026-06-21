import type { ChapterId, Progress, Question } from "./types";
import { allQuestions, findChapter } from "./data";

export type QuizMode =
  | { type: "chapter"; chapterId: ChapterId }
  | { type: "mock"; size: number }
  | { type: "review" };

export const QUICK_MOCK_SIZE = 32;
export const FULL_MOCK_SIZE = 160;

/** Real exam pace: 160 questions in 120 minutes = 45 seconds per question. */
const SECONDS_PER_QUESTION = 45;

export function timeLimitSeconds(mode: QuizMode): number | null {
  return mode.type === "mock" ? mode.size * SECONDS_PER_QUESTION : null;
}

function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = arr[i];
    const b = arr[j];
    if (a !== undefined && b !== undefined) {
      arr[i] = b;
      arr[j] = a;
    }
  }
  return arr;
}

export function wrongQuestions(progress: Progress): readonly Question[] {
  return allQuestions.filter((q) => progress.results[q.id]?.correct === false);
}

export function buildQuiz(mode: QuizMode, progress: Progress): Question[] {
  switch (mode.type) {
    case "chapter": {
      const chapter = findChapter(mode.chapterId);
      return chapter === undefined ? [] : shuffle(chapter.questions);
    }
    case "mock":
      return shuffle(allQuestions).slice(0, mode.size);
    case "review":
      return shuffle(wrongQuestions(progress));
  }
}

export function quizTitle(mode: QuizMode): string {
  switch (mode.type) {
    case "chapter":
      return findChapter(mode.chapterId)?.title ?? "クイズ";
    case "mock":
      return mode.size >= FULL_MOCK_SIZE ? "本番模試" : "クイック模試";
    case "review":
      return "弱点復習";
  }
}

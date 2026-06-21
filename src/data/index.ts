import type { ChapterContent, Question } from "../types";
import { chapter as aiBasics } from "./ai-basics";
import { chapter as ml } from "./ml";
import { chapter as dlOverview } from "./dl-overview";
import { chapter as dlTech } from "./dl-tech";
import { chapter as dlApplications } from "./dl-applications";
import { chapter as implementation } from "./implementation";
import { chapter as lawEthics } from "./law-ethics";
import { chapter as mathStats } from "./math-stats";

export const chapters: readonly ChapterContent[] = [
  aiBasics,
  ml,
  dlOverview,
  dlTech,
  dlApplications,
  implementation,
  lawEthics,
  mathStats,
];

export const allQuestions: readonly Question[] = chapters.flatMap(
  (c) => c.questions,
);

export function findChapter(id: string): ChapterContent | undefined {
  return chapters.find((c) => c.id === id);
}

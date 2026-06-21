export type ChapterId =
  | "ai-basics"
  | "ml"
  | "dl-overview"
  | "dl-tech"
  | "dl-applications"
  | "implementation"
  | "law-ethics"
  | "math-stats";

export interface Question {
  id: string;
  chapterId: ChapterId;
  question: string;
  choices: readonly [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface StudySection {
  title: string;
  points: readonly string[];
  /** Exam-focused 2-3 sentence recap rendered at the end of the section. */
  summary?: string;
}

export interface Term {
  term: string;
  definition: string;
}

export interface ContrastSide {
  label: string;
  traits: readonly string[];
}

/** A frequently-confused pair rendered side by side for comparison. */
export interface Contrast {
  title: string;
  left: ContrastSide;
  right: ContrastSide;
  /** One-line tip on how to tell the two apart. */
  point: string;
}

export interface ChapterContent {
  id: ChapterId;
  number: number;
  title: string;
  subtitle: string;
  sections: readonly StudySection[];
  terms: readonly Term[];
  questions: readonly Question[];
  contrasts?: readonly Contrast[];
}

export interface QuestionResult {
  correct: boolean;
  answeredAt: number;
}

export interface Progress {
  /** questionId -> latest result */
  results: Record<string, QuestionResult>;
  /** chapterIds the user marked as studied */
  studied: ChapterId[];
  /** chapterId -> section titles the user marked as read */
  readSections?: Record<string, readonly string[]>;
}

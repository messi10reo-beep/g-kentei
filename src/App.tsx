import { useCallback, useState } from "react";
import type { ChapterId, Progress, Question } from "./types";
import { findChapter } from "./data";
import {
  buildQuiz,
  quizTitle,
  timeLimitSeconds,
  type QuizMode,
} from "./quiz-modes";
import {
  loadProgress,
  readSectionsOf,
  recordAnswer,
  resetProgress,
  saveProgress,
  toggleSectionRead,
} from "./storage";
import { Home } from "./components/Home";
import { Study } from "./components/Study";
import { Quiz } from "./components/Quiz";

type View =
  | { kind: "home" }
  | { kind: "study"; chapterId: ChapterId }
  | {
      kind: "quiz";
      title: string;
      questions: readonly Question[];
      seq: number;
      timeLimit: number | null;
    };

let quizSeq = 0;

export function App(): JSX.Element {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [view, setView] = useState<View>({ kind: "home" });

  const startQuiz = (mode: QuizMode): void => {
    quizSeq += 1;
    setView({
      kind: "quiz",
      title: quizTitle(mode),
      questions: buildQuiz(mode, progress),
      seq: quizSeq,
      timeLimit: timeLimitSeconds(mode),
    });
  };

  const handleAnswer = useCallback((questionId: string, correct: boolean): void => {
    setProgress((prev) => {
      const next = recordAnswer(prev, questionId, correct);
      saveProgress(next);
      return next;
    });
  }, []);

  const handleToggleRead = useCallback(
    (chapterId: ChapterId, sectionTitle: string): void => {
      setProgress((prev) => {
        const next = toggleSectionRead(prev, chapterId, sectionTitle);
        saveProgress(next);
        return next;
      });
    },
    [],
  );

  const handleReset = useCallback((): void => {
    setProgress(resetProgress());
  }, []);

  const goHome = useCallback((): void => setView({ kind: "home" }), []);

  return (
    <>
      <div className="ambient" />
      <div className="shell">
        <nav className="topbar">
          <div className="wordmark">
            G検<span>Trainer</span>
          </div>
          {view.kind === "home" ? null : (
            <button type="button" className="back-button" onClick={goHome}>
              ← ホーム
            </button>
          )}
        </nav>
        <ViewBody
          view={view}
          progress={progress}
          onStudy={(chapterId) => setView({ kind: "study", chapterId })}
          onToggleRead={handleToggleRead}
          onQuizMode={startQuiz}
          onRetry={(questions) => {
            quizSeq += 1;
            setView({
              kind: "quiz",
              title: "やり直し",
              questions,
              seq: quizSeq,
              timeLimit: null,
            });
          }}
          onAnswer={handleAnswer}
          onHome={goHome}
          onReset={handleReset}
        />
      </div>
    </>
  );
}

function ViewBody({
  view,
  progress,
  onStudy,
  onToggleRead,
  onQuizMode,
  onRetry,
  onAnswer,
  onHome,
  onReset,
}: {
  view: View;
  progress: Progress;
  onStudy: (chapterId: ChapterId) => void;
  onToggleRead: (chapterId: ChapterId, sectionTitle: string) => void;
  onQuizMode: (mode: QuizMode) => void;
  onRetry: (questions: readonly Question[]) => void;
  onAnswer: (questionId: string, correct: boolean) => void;
  onHome: () => void;
  onReset: () => void;
}): JSX.Element {
  if (view.kind === "study") {
    const chapter = findChapter(view.chapterId);
    if (chapter === undefined) {
      return <div className="empty">章が見つかりません。</div>;
    }
    return (
      <Study
        chapter={chapter}
        readSections={readSectionsOf(progress, chapter.id)}
        onToggleRead={(sectionTitle) => onToggleRead(chapter.id, sectionTitle)}
        onQuiz={() => onQuizMode({ type: "chapter", chapterId: chapter.id })}
      />
    );
  }
  if (view.kind === "quiz") {
    return (
      <Quiz
        key={view.seq}
        title={view.title}
        questions={view.questions}
        timeLimitSeconds={view.timeLimit}
        onAnswer={onAnswer}
        onExit={onHome}
        onRetry={onRetry}
      />
    );
  }
  return (
    <Home
      progress={progress}
      onStudy={onStudy}
      onChapterQuiz={(chapterId) => onQuizMode({ type: "chapter", chapterId })}
      onMock={(size) => onQuizMode({ type: "mock", size })}
      onReview={() => onQuizMode({ type: "review" })}
      onReset={onReset}
    />
  );
}

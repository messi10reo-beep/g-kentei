import { useEffect, useMemo, useRef, useState } from "react";
import type { Question } from "../types";
import { findChapter } from "../data";

interface QuizProps {
  title: string;
  questions: readonly Question[];
  timeLimitSeconds: number | null;
  onAnswer: (questionId: string, correct: boolean) => void;
  onExit: () => void;
  onRetry: (questions: readonly Question[]) => void;
}

function formatTime(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const minutes = Math.floor(s / 60);
  const seconds = s % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

interface Answered {
  question: Question;
  selected: number;
}

const KEYS = ["A", "B", "C", "D"] as const;

function choiceClass(
  index: number,
  selected: number | null,
  answerIndex: number,
): string {
  if (selected === null) return "choice";
  if (index === answerIndex) return "choice correct";
  if (index === selected) return "choice wrong";
  return "choice dim";
}

function Explanation({
  question,
  selected,
  isLast,
  onNext,
}: {
  question: Question;
  selected: number;
  isLast: boolean;
  onNext: () => void;
}): JSX.Element {
  const correct = selected === question.answerIndex;
  return (
    <div className="explanation">
      <div className={correct ? "verdict ok" : "verdict ng"}>
        {correct ? "正解" : "不正解"}
        {correct ? null : (
          <span style={{ fontWeight: 600, fontSize: 13 }}>
            — 正解は {KEYS[question.answerIndex]}
          </span>
        )}
      </div>
      <div className="explanation-label">解説</div>
      <p>{question.explanation}</p>
      <div className="quiz-next">
        <button type="button" className="big-button fill" onClick={onNext}>
          {isLast ? "結果を見る" : "次の問題 →"}
        </button>
      </div>
    </div>
  );
}

function resultMessage(ratio: number): string {
  if (ratio >= 0.9) return "完璧です。本番も安心。";
  if (ratio >= 0.7) return "合格ライン突破。";
  if (ratio >= 0.5) return "あと一歩。復習で伸びます。";
  return "まずはインプットから固めよう。";
}

function ScoreRing({ ratio }: { ratio: number }): JSX.Element {
  const size = 168;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  return (
    <div className="score-ring">
      <svg width={size} height={size}>
        <circle
          className="ring-track"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={ratio >= 0.7 ? "var(--green)" : "var(--accent)"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="score-value">
        {Math.round(ratio * 100)}
        <em>%</em>
      </div>
    </div>
  );
}

function Result({
  title,
  answers,
  total,
  timedOut,
  onExit,
  onRetry,
}: {
  title: string;
  answers: readonly Answered[];
  total: number;
  timedOut: boolean;
  onExit: () => void;
  onRetry: (questions: readonly Question[]) => void;
}): JSX.Element {
  const wrong = answers.filter((a) => a.selected !== a.question.answerIndex);
  const ratio = answers.length === 0 ? 0 : 1 - wrong.length / answers.length;
  return (
    <div>
      <div className="result-hero rise">
        <ScoreRing ratio={ratio} />
        <div className="result-message">
          {timedOut && answers.length < total ? "時間切れ。" : resultMessage(ratio)}
        </div>
        <div className="result-note">
          {title} — {answers.length}問中{answers.length - wrong.length}問正解
          {timedOut && answers.length < total
            ? `(${total}問中${answers.length}問回答)`
            : ""}
        </div>
      </div>
      <div className="result-actions rise" style={{ animationDelay: "0.1s" }}>
        <button type="button" className="big-button ghost" onClick={onExit}>
          ホームへ
        </button>
        {wrong.length > 0 ? (
          <button
            type="button"
            className="big-button fill"
            onClick={() => onRetry(wrong.map((a) => a.question))}
          >
            間違えた{wrong.length}問をやり直す
          </button>
        ) : null}
      </div>
      <div className="rise" style={{ animationDelay: "0.16s" }}>
        <div className="section-heading">振り返り</div>
        {answers.map((a, i) => {
          const ok = a.selected === a.question.answerIndex;
          return (
            <div key={`${a.question.id}-${i}`} className="review-item">
              <div className="review-q">
                <span className={ok ? "review-mark ok" : "review-mark ng"}>
                  {ok ? "○" : "×"}
                </span>
                {a.question.question}
              </div>
              <div className="review-a">
                正解: {a.question.choices[a.question.answerIndex]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Quiz({
  title,
  questions,
  timeLimitSeconds,
  onAnswer,
  onExit,
  onRetry,
}: QuizProps): JSX.Element {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<readonly Answered[]>([]);
  const [finished, setFinished] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(timeLimitSeconds);

  useEffect(() => {
    if (timeLimitSeconds === null || finished) return;
    const timer = window.setInterval(() => {
      setRemaining((r) => (r === null ? null : r - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timeLimitSeconds, finished]);

  const timedOut = remaining !== null && remaining <= 0;

  useEffect(() => {
    if (timedOut && !finished) setFinished(true);
  }, [timedOut, finished]);

  const question = questions[index];
  const chapterTitle = useMemo(
    () => (question === undefined ? "" : (findChapter(question.chapterId)?.title ?? "")),
    [question],
  );

  // Synchronous turn lock: React 18 batches state updates within a task, so
  // the `selected` guard alone cannot stop duplicate answers/advances when
  // multiple events fire before a re-render. The ref flips immediately.
  const phaseRef = useRef<"answer" | "next">("answer");

  const select = (choiceIndex: number): void => {
    if (phaseRef.current !== "answer") return;
    if (selected !== null || question === undefined) return;
    phaseRef.current = "next";
    setSelected(choiceIndex);
    setAnswers((prev) => [...prev, { question, selected: choiceIndex }]);
    onAnswer(question.id, choiceIndex === question.answerIndex);
  };

  const next = (): void => {
    if (phaseRef.current !== "next") return;
    phaseRef.current = "answer";
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (finished || question === undefined) return;
      if (selected === null) {
        const byNumber = ["1", "2", "3", "4"].indexOf(e.key);
        const byLetter = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
        const idx = byNumber !== -1 ? byNumber : byLetter;
        if (idx !== -1) select(idx);
      } else if (e.key === "Enter") {
        // Suppress native button activation so next() fires exactly once
        // even when the "next" button itself has keyboard focus.
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (questions.length === 0 || question === undefined) {
    return <div className="empty">出題できる問題がありません。</div>;
  }

  if (finished) {
    return (
      <Result
        title={title}
        answers={answers}
        total={questions.length}
        timedOut={timedOut}
        onExit={onExit}
        onRetry={onRetry}
      />
    );
  }

  return (
    <div>
      <div className="quiz-meta rise">
        <span className="quiz-chapter-tag">{chapterTitle}</span>
        <span className="quiz-meta-right">
          {remaining !== null ? (
            <span className={remaining <= 60 ? "timer low" : "timer"}>
              {formatTime(remaining)}
            </span>
          ) : null}
          {index + 1} / {questions.length}
        </span>
      </div>
      <div className="progress-track rise">
        <div
          className="progress-bar"
          style={{ width: `${((index + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>
      <div className="question-text rise" key={question.id}>
        {question.question}
      </div>
      <div className="choices">
        {question.choices.map((choice, i) => (
          <button
            key={i}
            type="button"
            className={choiceClass(i, selected, question.answerIndex)}
            disabled={selected !== null}
            onClick={() => select(i)}
          >
            <span className="choice-key">{KEYS[i]}</span>
            {choice}
          </button>
        ))}
      </div>
      {selected === null ? (
        <div className="key-hint">
          <kbd>1</kbd>–<kbd>4</kbd> または <kbd>A</kbd>–<kbd>D</kbd> で回答
        </div>
      ) : (
        <>
          <Explanation
            question={question}
            selected={selected}
            isLast={index + 1 >= questions.length}
            onNext={next}
          />
          <div className="key-hint">
            <kbd>Enter</kbd> で次へ
          </div>
        </>
      )}
    </div>
  );
}

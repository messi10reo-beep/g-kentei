import { useState } from "react";
import type { ChapterContent, ChapterId, Progress } from "../types";
import { allQuestions, chapters } from "../data";
import { FULL_MOCK_SIZE, QUICK_MOCK_SIZE, wrongQuestions } from "../quiz-modes";
import { Ring } from "./Ring";

interface HomeProps {
  progress: Progress;
  onStudy: (chapterId: ChapterId) => void;
  onChapterQuiz: (chapterId: ChapterId) => void;
  onMock: (size: number) => void;
  onReview: () => void;
  onReset: () => void;
}

const INTRO_KEY = "gkentei-intro-seen-v1";

function introWasSeen(): boolean {
  try {
    return window.localStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return true;
  }
}

function markIntroSeen(): void {
  try {
    window.localStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Ignore storage failures; the intro simply shows again next time.
  }
}

function isInstallable(): boolean {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in window.navigator &&
      (window.navigator as { standalone?: boolean }).standalone === true);
  const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  return touch && !standalone;
}

function Intro({ onClose }: { onClose: () => void }): JSX.Element {
  const steps = [
    { n: "1", t: "学ぶ", d: "要点ノートと用語カードでインプット" },
    { n: "2", t: "解く", d: "章ごとの演習と模試でアウトプット" },
    { n: "3", t: "復習", d: "間違えた問題だけ弱点復習で定着" },
  ];
  return (
    <div className="intro-card rise">
      <button
        type="button"
        className="intro-close"
        aria-label="閉じる"
        onClick={onClose}
      >
        ✕
      </button>
      <div className="intro-title">3ステップで合格へ</div>
      <div className="intro-steps">
        {steps.map((s) => (
          <div key={s.n} className="intro-step">
            <span className="intro-step-num">{s.n}</span>
            <div>
              <div className="intro-step-title">{s.t}</div>
              <div className="intro-step-desc">{s.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SiteFooter({ onReset }: { onReset: () => void }): JSX.Element {
  const reset = (): void => {
    if (
      window.confirm(
        "学習データ(正答・進捗・読了)をすべて消去します。よろしいですか?",
      )
    ) {
      onReset();
    }
  };
  return (
    <footer className="site-footer rise">
      {isInstallable() ? (
        <p className="install-hint">
          ヒント: 共有ボタンから「ホーム画面に追加」すると、アプリのように全画面・オフラインで使えます。
        </p>
      ) : null}
      <p className="footer-disclaimer">
        本アプリは非公式の学習ツールです。一般社団法人日本ディープラーニング協会(JDLA)とは関係ありません。内容はG検定シラバス2024に基づき作成していますが、正確性・合格を保証するものではありません。学習データはお使いの端末内にのみ保存されます。
      </p>
      <div className="footer-row">
        <button type="button" className="footer-reset" onClick={reset}>
          学習データをリセット
        </button>
        <span className="footer-meta">完全無料・登録不要</span>
      </div>
    </footer>
  );
}

function masteredCount(progress: Progress, chapter: ChapterContent): number {
  return chapter.questions.filter((q) => progress.results[q.id]?.correct === true)
    .length;
}

function overallStats(progress: Progress): {
  answered: number;
  accuracy: number;
  mastered: number;
} {
  const entries = Object.values(progress.results);
  const correct = entries.filter((r) => r.correct).length;
  return {
    answered: entries.length,
    accuracy: entries.length === 0 ? 0 : Math.round((correct / entries.length) * 100),
    mastered: allQuestions.filter((q) => progress.results[q.id]?.correct === true)
      .length,
  };
}

function StatStrip({ progress }: { progress: Progress }): JSX.Element {
  const stats = overallStats(progress);
  return (
    <div className="stats rise" style={{ animationDelay: "0.08s" }}>
      <div className="stat">
        <div className="stat-value">
          {stats.mastered}
          <em>/ {allQuestions.length}</em>
        </div>
        <div className="stat-label">習得した問題</div>
      </div>
      <div className="stat">
        <div className="stat-value">
          {stats.accuracy}
          <em>%</em>
        </div>
        <div className="stat-label">正答率</div>
      </div>
      <div className="stat">
        <div className="stat-value">{stats.answered}</div>
        <div className="stat-label">総回答数</div>
      </div>
    </div>
  );
}

function ChapterRow({
  chapter,
  progress,
  onStudy,
  onQuiz,
}: {
  chapter: ChapterContent;
  progress: Progress;
  onStudy: () => void;
  onQuiz: () => void;
}): JSX.Element {
  const ratio = masteredCount(progress, chapter) / chapter.questions.length;
  return (
    <div className="chapter-row">
      <div className="chapter-num">{String(chapter.number).padStart(2, "0")}</div>
      <Ring ratio={ratio} />
      <div className="chapter-info">
        <div className="chapter-title">{chapter.title}</div>
        <div className="chapter-sub">{chapter.subtitle}</div>
      </div>
      <div className="chapter-buttons">
        <button type="button" className="pill" onClick={onStudy}>
          学ぶ
        </button>
        <button type="button" className="pill accent" onClick={onQuiz}>
          解く
        </button>
      </div>
    </div>
  );
}

export function Home({
  progress,
  onStudy,
  onChapterQuiz,
  onMock,
  onReview,
  onReset,
}: HomeProps): JSX.Element {
  const wrongCount = wrongQuestions(progress).length;
  const [showIntro, setShowIntro] = useState(() => !introWasSeen());
  const closeIntro = (): void => {
    markIntroSeen();
    setShowIntro(false);
  };
  return (
    <div>
      <header className="rise">
        <div className="hero-label">G検定 Personal Trainer</div>
        <h1 className="hero-title">
          合格まで、
          <br />
          最短距離で。
        </h1>
        <p className="hero-sub">
          シラバス準拠の8章で要点をインプットし、{allQuestions.length}
          問の演習でアウトプット。解説を読むたびに知識が定着します。
        </p>
      </header>

      {showIntro ? <Intro onClose={closeIntro} /> : null}

      <StatStrip progress={progress} />

      <div className="actions rise" style={{ animationDelay: "0.14s" }}>
        <button
          type="button"
          className="action-card primary"
          onClick={() => onMock(QUICK_MOCK_SIZE)}
        >
          <div className="action-kicker">Quick</div>
          <div className="action-title">クイック模試</div>
          <div className="action-desc">全章からランダム{QUICK_MOCK_SIZE}問。</div>
        </button>
        <button
          type="button"
          className="action-card"
          onClick={() => onMock(FULL_MOCK_SIZE)}
        >
          <div className="action-kicker">Exam</div>
          <div className="action-title">本番模試</div>
          <div className="action-desc">本番と同じ{FULL_MOCK_SIZE}問に挑戦。</div>
        </button>
        <button
          type="button"
          className="action-card"
          onClick={onReview}
          disabled={wrongCount === 0}
        >
          <div className="action-kicker">Review</div>
          <div className="action-title">弱点復習</div>
          <div className="action-desc">
            {wrongCount === 0
              ? "間違えた問題はありません"
              : `間違えた${wrongCount}問をやり直す`}
          </div>
        </button>
      </div>

      <div className="rise" style={{ animationDelay: "0.2s" }}>
        <div className="section-heading">Chapters</div>
        <div className="chapter-list">
          {chapters.map((chapter) => (
            <ChapterRow
              key={chapter.id}
              chapter={chapter}
              progress={progress}
              onStudy={() => onStudy(chapter.id)}
              onQuiz={() => onChapterQuiz(chapter.id)}
            />
          ))}
        </div>
      </div>

      <SiteFooter onReset={onReset} />
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import type { ChapterContent, Contrast, StudySection, Term } from "../types";
import { highlightTerms } from "../highlight";
import { getChapterDiagrams, type Diagram } from "../diagrams";
import { Flashcards } from "./Flashcards";

interface StudyProps {
  chapter: ChapterContent;
  readSections: readonly string[];
  onToggleRead: (sectionTitle: string) => void;
  onQuiz: () => void;
}

function useReadProgress(): { ratio: number; ref: React.RefObject<HTMLDivElement> } {
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(0);
  useEffect(() => {
    const onScroll = (): void => {
      const el = ref.current;
      if (el === null) return;
      const total = el.scrollHeight - window.innerHeight;
      const passed = window.scrollY - el.offsetTop;
      setRatio(total <= 0 ? 1 : Math.min(1, Math.max(0, passed / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return { ratio, ref };
}

function Toc({
  sections,
  readSections,
}: {
  sections: readonly StudySection[];
  readSections: readonly string[];
}): JSX.Element {
  const jump = (title: string): void => {
    const el = document.getElementById(`sec-${title}`);
    if (el !== null) {
      window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
    }
  };
  return (
    <div className="toc rise">
      {sections.map((section, i) => {
        const read = readSections.includes(section.title);
        return (
          <button
            key={section.title}
            type="button"
            className={read ? "toc-chip read" : "toc-chip"}
            onClick={() => jump(section.title)}
          >
            <span className="toc-num">{read ? "✓" : i + 1}</span>
            {section.title}
          </button>
        );
      })}
    </div>
  );
}

function SectionCard({
  section,
  terms,
  read,
  onToggleRead,
  onTermClick,
  delay,
}: {
  section: StudySection;
  terms: readonly Term[];
  read: boolean;
  onToggleRead: () => void;
  onTermClick: (term: Term) => void;
  delay: number;
}): JSX.Element {
  return (
    <section
      id={`sec-${section.title}`}
      className={read ? "study-section done rise" : "study-section rise"}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="section-head">
        <h3>{section.title}</h3>
        <button
          type="button"
          className={read ? "read-check on" : "read-check"}
          onClick={onToggleRead}
        >
          {read ? "✓ 読んだ" : "読んだら ✓"}
        </button>
      </div>
      <ul>
        {section.points.map((point, j) => (
          <li key={j}>{highlightTerms(point, terms, onTermClick)}</li>
        ))}
      </ul>
      {section.summary !== undefined ? (
        <div className="summary-box">
          <div className="summary-label">ここだけ押さえる</div>
          <p>{section.summary}</p>
        </div>
      ) : null}
    </section>
  );
}

function ContrastCard({ item }: { item: Contrast }): JSX.Element {
  return (
    <div className="contrast-card">
      <div className="contrast-title">{item.title}</div>
      <div className="contrast-grid">
        {[item.left, item.right].map((side) => (
          <div key={side.label} className="contrast-side">
            <div className="contrast-label">{side.label}</div>
            <ul>
              {side.traits.map((trait, i) => (
                <li key={i}>{trait}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="contrast-point">💡 {item.point}</div>
    </div>
  );
}

function DiagramBlock({ diagrams }: { diagrams: readonly Diagram[] }): JSX.Element {
  return (
    <div className="rise" style={{ margin: "4px 0 26px" }}>
      <div className="section-heading">図解で全体像をつかむ</div>
      <div className="diagram-grid">
        {diagrams.map((d) => (
          <figure key={d.title} className="diagram-card">
            <div className="diagram-title">{d.title}</div>
            <div className="diagram-canvas">{d.svg}</div>
            <figcaption className="diagram-caption">{d.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Glossary({ terms }: { terms: readonly Term[] }): JSX.Element {
  const [mode, setMode] = useState<"list" | "cards">("list");
  return (
    <div className="rise" style={{ margin: "32px 0 14px" }}>
      <div className="glossary-head">
        <div className="section-heading" style={{ margin: 0 }}>
          重要用語 {terms.length}語
        </div>
        <div className="seg">
          <button
            type="button"
            className={mode === "list" ? "seg-btn on" : "seg-btn"}
            onClick={() => setMode("list")}
          >
            一覧
          </button>
          <button
            type="button"
            className={mode === "cards" ? "seg-btn on" : "seg-btn"}
            onClick={() => setMode("cards")}
          >
            暗記カード
          </button>
        </div>
      </div>
      {mode === "list" ? (
        <div className="term-grid">
          {terms.map((item) => (
            <TermCard key={item.term} item={item} />
          ))}
        </div>
      ) : (
        <Flashcards terms={terms} />
      )}
    </div>
  );
}

function TermCard({ item }: { item: Term }): JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className={open ? "term-card open" : "term-card"}
      onClick={() => setOpen((v) => !v)}
    >
      <div className="term-name">{item.term}</div>
      {open ? (
        <div className="term-def">{item.definition}</div>
      ) : (
        <div className="term-hint">タップして意味を表示</div>
      )}
    </button>
  );
}

function TermPeek({
  term,
  onClose,
}: {
  term: Term;
  onClose: () => void;
}): JSX.Element {
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <>
      <div className="peek-overlay" onClick={onClose} />
      <div className="peek-sheet" role="dialog" aria-label={term.term}>
        <div className="peek-term">{term.term}</div>
        <p className="peek-def">{term.definition}</p>
        <button type="button" className="peek-close" onClick={onClose}>
          閉じる
        </button>
      </div>
    </>
  );
}

export function Study({
  chapter,
  readSections,
  onToggleRead,
  onQuiz,
}: StudyProps): JSX.Element {
  const { ratio, ref } = useReadProgress();
  const [peek, setPeek] = useState<Term | null>(null);
  const diagrams = getChapterDiagrams(chapter.id);
  const readCount = chapter.sections.filter((s) =>
    readSections.includes(s.title),
  ).length;
  return (
    <div ref={ref}>
      <div className="read-progress" style={{ transform: `scaleX(${ratio})` }} />
      <header className="rise" style={{ marginBottom: 18 }}>
        <div className="hero-label">
          Chapter {String(chapter.number).padStart(2, "0")} — Input
        </div>
        <h1 className="hero-title">{chapter.title}</h1>
        <p className="hero-sub">
          {chapter.subtitle} ・ 読了 {readCount}/{chapter.sections.length}
        </p>
      </header>

      <Toc sections={chapter.sections} readSections={readSections} />

      {diagrams.length > 0 ? <DiagramBlock diagrams={diagrams} /> : null}

      {chapter.sections.map((section, i) => (
        <SectionCard
          key={section.title}
          section={section}
          terms={chapter.terms}
          read={readSections.includes(section.title)}
          onToggleRead={() => onToggleRead(section.title)}
          onTermClick={setPeek}
          delay={0.05 * (i + 1)}
        />
      ))}

      {chapter.contrasts !== undefined && chapter.contrasts.length > 0 ? (
        <div className="rise" style={{ margin: "32px 0 14px" }}>
          <div className="section-heading">対比で覚える</div>
          {chapter.contrasts.map((item) => (
            <ContrastCard key={item.title} item={item} />
          ))}
        </div>
      ) : null}

      <Glossary terms={chapter.terms} />

      <div className="study-footer">
        <button type="button" className="big-button fill" onClick={onQuiz}>
          この章の問題を解く →
        </button>
      </div>

      {peek !== null ? <TermPeek term={peek} onClose={() => setPeek(null)} /> : null}
    </div>
  );
}

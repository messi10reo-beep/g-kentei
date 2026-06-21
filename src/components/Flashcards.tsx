import { useMemo, useState } from "react";
import type { Term } from "../types";

interface FlashcardsProps {
  terms: readonly Term[];
}

function shuffleIndices(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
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

export function Flashcards({ terms }: FlashcardsProps): JSX.Element {
  const [order, setOrder] = useState<number[]>(() => shuffleIndices(terms.length));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<readonly number[]>([]);

  const currentTerm = useMemo(() => {
    const termIndex = order[pos];
    return termIndex === undefined ? undefined : terms[termIndex];
  }, [order, pos, terms]);

  const restart = (deck: number[]): void => {
    setOrder(deck);
    setPos(0);
    setFlipped(false);
    setKnown([]);
  };

  const advance = (markKnown: boolean): void => {
    const termIndex = order[pos];
    if (markKnown && termIndex !== undefined) {
      setKnown((prev) => [...prev, termIndex]);
    }
    setFlipped(false);
    setPos((p) => p + 1);
  };

  if (pos >= order.length || currentTerm === undefined) {
    const unknown = order.filter((i) => !known.includes(i));
    return (
      <div className="deck-done rise">
        <div className="deck-done-score">
          {known.length}
          <em> / {order.length}</em>
        </div>
        <div className="deck-done-label">覚えた用語</div>
        <div className="deck-actions">
          <button
            type="button"
            className="big-button ghost"
            onClick={() => restart(shuffleIndices(terms.length))}
          >
            最初から
          </button>
          {unknown.length > 0 ? (
            <button
              type="button"
              className="big-button fill"
              onClick={() => restart(unknown)}
            >
              まだの{unknown.length}枚を復習
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="deck">
      <div className="deck-meta">
        <span>
          {pos + 1} / {order.length}
        </span>
        <span className="deck-known">覚えた {known.length}</span>
      </div>
      <div className="deck-track">
        <div
          className="deck-bar"
          style={{ width: `${(pos / order.length) * 100}%` }}
        />
      </div>
      <button
        type="button"
        className={flipped ? "flashcard flipped" : "flashcard"}
        onClick={() => setFlipped((v) => !v)}
      >
        {flipped ? (
          <>
            <div className="flashcard-tag">意味</div>
            <div className="flashcard-def">{currentTerm.definition}</div>
          </>
        ) : (
          <>
            <div className="flashcard-tag">用語</div>
            <div className="flashcard-term">{currentTerm.term}</div>
            <div className="flashcard-hint">タップして意味を確認</div>
          </>
        )}
      </button>
      <div className="deck-judge">
        <button type="button" className="judge-btn again" onClick={() => advance(false)}>
          まだ
        </button>
        <button type="button" className="judge-btn got" onClick={() => advance(true)}>
          覚えた
        </button>
      </div>
    </div>
  );
}

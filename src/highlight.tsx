import type { ReactNode } from "react";
import type { Term } from "./types";

/**
 * Wrap the first occurrence of each glossary term inside a text point so key
 * concepts stand out while reading. When onTermClick is given, matches become
 * tappable buttons that reveal the definition in place. Matches are kept
 * non-overlapping and only the longest applicable term wins at each position.
 */
export function highlightTerms(
  text: string,
  terms: readonly Term[],
  onTermClick?: (term: Term) => void,
): ReactNode {
  const names = terms
    .map((t) => t.term)
    .filter((name) => name.length >= 2)
    .sort((a, b) => b.length - a.length);

  const used: boolean[] = new Array(text.length).fill(false);
  const ranges: Array<[number, number]> = [];
  const isWordChar = (ch: string | undefined): boolean =>
    ch !== undefined && /[A-Za-z0-9]/.test(ch);

  for (const name of names) {
    const asciiOnly = /^[A-Za-z0-9]+$/.test(name);
    let idx = text.indexOf(name);
    // For pure-ASCII terms (e.g. "AI"), skip matches inside larger words
    // such as "OpenAI" by requiring non-alphanumeric neighbours.
    while (
      idx !== -1 &&
      asciiOnly &&
      (isWordChar(text[idx - 1]) || isWordChar(text[idx + name.length]))
    ) {
      idx = text.indexOf(name, idx + 1);
    }
    if (idx === -1) continue;
    let overlap = false;
    for (let i = idx; i < idx + name.length; i += 1) {
      if (used[i]) {
        overlap = true;
        break;
      }
    }
    if (overlap) continue;
    for (let i = idx; i < idx + name.length; i += 1) used[i] = true;
    ranges.push([idx, idx + name.length]);
  }

  if (ranges.length === 0) return text;
  ranges.sort((a, b) => a[0] - b[0]);

  const byName = new Map(terms.map((t) => [t.term, t]));
  const nodes: ReactNode[] = [];
  let cursor = 0;
  ranges.forEach(([start, end], i) => {
    if (start > cursor) nodes.push(text.slice(cursor, start));
    const matched = text.slice(start, end);
    const term = byName.get(matched);
    if (onTermClick !== undefined && term !== undefined) {
      nodes.push(
        <button
          key={i}
          type="button"
          className="kw kw-btn"
          onClick={() => onTermClick(term)}
        >
          {matched}
        </button>,
      );
    } else {
      nodes.push(
        <strong key={i} className="kw">
          {matched}
        </strong>,
      );
    }
    cursor = end;
  });
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

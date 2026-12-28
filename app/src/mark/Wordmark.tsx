import { WORDMARK_LETTERS, WORDMARK_VIEW_BOX } from "./markPaths";

interface WordmarkProps {
  className?: string;
}

/** DESIGN.md "Mark": the word, in the current text colour. */
export const Wordmark = ({ className }: WordmarkProps) => (
  <svg className={className} viewBox={WORDMARK_VIEW_BOX} role="img" aria-label="Quincy">
    {WORDMARK_LETTERS.map(({ d, letter, x }) => (
      <path d={d} fill="currentColor" key={letter} transform={`translate(${x} 0)`} />
    ))}
  </svg>
);

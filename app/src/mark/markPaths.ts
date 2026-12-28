/**
 * The mark's outlines, on a 100-unit letter height. Drawn by `source/a2-variants.js` in
 * docs/reviews/2026-12-27-1348-mark-sketches/ (Q 1, the wider "i", spacing by eye); never edited by hand.
 */

/** A disc with one square corner, and the cut that runs into it. */
export const Q_PATH =
  "M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z";

export const Q_VIEW_BOX = "0 0 100 100";

export const WORDMARK_VIEW_BOX = "0 -8 525 138";

interface LetterPath {
  d: string;
  letter: string;
  x: number;
}

/** The word's letters, each at its own offset; the "i" has its dot in the same path. */
export const WORDMARK_LETTERS: readonly LetterPath[] = [
  { d: Q_PATH, letter: "Q", x: 0 },
  { d: "M0 0 H39 V50 H51 V0 H90 V55 A45 45 0 0 1 0 55 Z", letter: "u", x: 107 },
  { d: "M0 41 H33 V100 H0 Z M0 14.5 a16.5 16.5 0 1 1 33 0 a16.5 16.5 0 1 1 -33 0 Z", letter: "i", x: 205 },
  { d: "M0 100 H39 V50 H51 V100 H90 V45 A45 45 0 0 0 0 45 Z", letter: "n", x: 247 },
  { d: "M80 0 H50 A50 50 0 0 0 50 100 H80 V56 H36 V44 H80 Z", letter: "c", x: 343 },
  { d: "M0 0 H40 V34 H52 V0 H94 L42 126 H12 L32 78 Z", letter: "y", x: 429 },
];

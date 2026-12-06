import { MARK_PATHS } from "../markPaths";

/** Direction B mark geometry, in Nunito units (1000 per em, x-height 484, baseline at y 0, y down). */

const [dotLeft, dotTop, dotRight, dotBottom] = MARK_PATHS.b.dot.box;
const dotDiameter = (dotRight - dotLeft + (dotBottom - dotTop)) / 2;

/** The i's dot becomes the lamp: a lit circle 1.25× the dot, a halo 2.2× it (directions.ts). */
export const LAMP = {
  cx: (dotLeft + dotRight) / 2,
  cy: (dotTop + dotBottom) / 2,
  haloRadius: (dotDiameter * 2.2) / 2,
  radius: (dotDiameter * 1.25) / 2,
};

/** Wide enough for the halo above the dot and the q's and y's descenders below the baseline. */
export const WORDMARK_VIEW_BOX = `0 -870 ${MARK_PATHS.b.word.advance + 20} 1090`;

/** The q centred in a square. */
export const SMALL_MARK_VIEW_BOX = "-71 -527 740 740";

const [counterLeft, counterTop, counterRight, counterBottom] = MARK_PATHS.b.counter.box;

/** The bowl's centre is the counter's; the bowl reaches from the x-height (−503) to just under the baseline. */
export const BOWL = {
  cx: (counterLeft + counterRight) / 2,
  cy: (counterTop + counterBottom) / 2,
  radius: 257,
};

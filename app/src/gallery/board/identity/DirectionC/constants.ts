import { MARK_PATHS } from "../markPaths";

/** Direction C mark geometry, in Overpass units (1000 per em, baseline at y 0, y down). */

interface Rect {
  height: number;
  radius: number;
  width: number;
  x: number;
  y: number;
}

export interface SignGeometry {
  plate: Rect;
  /** The rim's centre line; stroked rimWidth wide. */
  rim: Rect;
  rimWidth: number;
}

/**
 * The spec's sign units: cap height = 100 units, so one unit is capHeight / 100 font units.
 * Plate radius 18, rim inset 7, rim 4 wide, rim radius 11 (directions.ts).
 */
const buildSign = (plate: Omit<Rect, "radius">, unit: number): SignGeometry => {
  const rimInset = 7 * unit + (4 * unit) / 2;
  return {
    plate: { ...plate, radius: 18 * unit },
    rim: {
      height: plate.height - 2 * rimInset,
      radius: 11 * unit,
      width: plate.width - 2 * rimInset,
      x: plate.x + rimInset,
      y: plate.y + rimInset,
    },
    rimWidth: 4 * unit,
  };
};

const SIGN_UNIT = MARK_PATHS.c.capHeight / 100;

/**
 * Padding 28 units around the word's ink, not only its x-height: the i's dot and the q's and y's descenders
 * would otherwise cross the rim (the spec's wording left this open).
 */
const PADDING = 28 * SIGN_UNIT;
const [wordLeft, wordTop, wordRight, wordBottom] = MARK_PATHS.c.word.box;

export const WORDMARK_SIGN = buildSign(
  {
    height: wordBottom - wordTop + 2 * PADDING,
    width: wordRight - wordLeft + 2 * PADDING,
    x: wordLeft - PADDING,
    y: wordTop - PADDING,
  },
  SIGN_UNIT,
);

export const WORDMARK_VIEW_BOX = `${WORDMARK_SIGN.plate.x} ${WORDMARK_SIGN.plate.y} ${WORDMARK_SIGN.plate.width} ${WORDMARK_SIGN.plate.height}`;

/** The q's ink fills 60 % of the square's height, centred on its ink box. */
const [qLeft, qTop, qRight, qBottom] = MARK_PATHS.c.q.box;
const SMALL_SIDE = (qBottom - qTop) / 0.6;

export const SMALL_MARK_SIGN = buildSign(
  {
    height: SMALL_SIDE,
    width: SMALL_SIDE,
    x: (qLeft + qRight) / 2 - SMALL_SIDE / 2,
    y: (qTop + qBottom) / 2 - SMALL_SIDE / 2,
  },
  SMALL_SIDE / 100,
);

export const SMALL_MARK_VIEW_BOX = `${SMALL_MARK_SIGN.plate.x} ${SMALL_MARK_SIGN.plate.y} ${SMALL_SIDE} ${SMALL_SIDE}`;

import type { CSSProperties } from "react";
import { MARK_PATHS } from "../markPaths";
import { SMALL_MARK_SIGN, SMALL_MARK_VIEW_BOX } from "./constants";
import { SignPlate } from "./SignPlate";

interface SmallMarkCProps {
  className?: string;
  style?: CSSProperties;
}

/** Under this size the rim would be under a pixel wide, so it drops (directions.ts allows it at 16 px). */
const MIN_SIZE_WITH_RIM = 24;

/** Direction C small mark: the q on its square plate. */
export const SmallMarkC = ({ className, style }: SmallMarkCProps) => {
  const hasRim = typeof style?.height !== "number" || style.height >= MIN_SIZE_WITH_RIM;
  return (
    <svg className={className} style={style} viewBox={SMALL_MARK_VIEW_BOX} role="img" aria-label="Quincy">
      <SignPlate cutId="small-mark-c-cut" glyphs={MARK_PATHS.c.q.d} hasRim={hasRim} sign={SMALL_MARK_SIGN} />
    </svg>
  );
};

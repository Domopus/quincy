import type { CSSProperties } from "react";
import { SMALL_MARK_VIEW_BOX } from "./constants";
import { FittingQ } from "./FittingQ";

interface SmallMarkDProps {
  className?: string;
  style?: CSSProperties;
}

/** Direction D small mark: the two-piece q. */
export const SmallMarkD = ({ className, style }: SmallMarkDProps) => (
  <svg className={className} style={style} viewBox={SMALL_MARK_VIEW_BOX} role="img" aria-label="Quincy">
    <FittingQ isAlone />
  </svg>
);

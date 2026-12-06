import type { CSSProperties } from "react";
import { MARK_PATHS } from "../markPaths";
import { SMALL_MARK_VIEW_BOX } from "./constants";

interface SmallMarkBProps {
  className?: string;
  style?: CSSProperties;
}

/** Direction B small mark: the q, its counter lit like a window at night. */
export const SmallMarkB = ({ className, style }: SmallMarkBProps) => (
  <svg className={className} style={style} viewBox={SMALL_MARK_VIEW_BOX} role="img" aria-label="Quincy">
    <path d={MARK_PATHS.b.counter.d} fill="var(--mark-light)" />
    <path d={MARK_PATHS.b.q.d} fill="var(--mark-ink)" />
  </svg>
);

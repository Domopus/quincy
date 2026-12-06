import type { CSSProperties } from "react";
import { MARK_PATHS } from "../markPaths";
import { CURL_PATH, SMALL_MARK_VIEW_BOX } from "./constants";

interface SmallMarkAProps {
  className?: string;
  style?: CSSProperties;
}

/** Direction A small mark: the q and the start of its signature. */
export const SmallMarkA = ({ className, style }: SmallMarkAProps) => (
  <svg className={className} style={style} viewBox={SMALL_MARK_VIEW_BOX} role="img" aria-label="Quincy">
    <path d={MARK_PATHS.a.q.d} fill="var(--mark-ink)" />
    <path d={CURL_PATH} fill="var(--mark-stroke)" />
  </svg>
);

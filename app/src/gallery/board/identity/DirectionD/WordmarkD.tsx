import { MARK_PATHS } from "../markPaths";
import { WORDMARK_VIEW_BOX } from "./constants";
import { FittingQ } from "./FittingQ";

interface WordmarkDProps {
  className?: string;
}

/** Direction D wordmark: “quincy” whose q is a hollowed stem and the ring it receives. */
export const WordmarkD = ({ className }: WordmarkDProps) => (
  <svg className={className} viewBox={WORDMARK_VIEW_BOX} role="img" aria-label="Quincy">
    <FittingQ />
    <path d={MARK_PATHS.d.rest.d} fill="var(--mark-ink)" transform={`translate(${MARK_PATHS.d.restX} 0)`} />
  </svg>
);

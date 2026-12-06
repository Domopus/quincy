import { MARK_PATHS } from "../markPaths";
import { LAMP, WORDMARK_VIEW_BOX } from "./constants";

interface WordmarkBProps {
  className?: string;
}

/** Direction B wordmark: “quincy” with the i's dot lit. Letters take --mark-ink, the lamp --mark-light, its halo --mark-halo. */
export const WordmarkB = ({ className }: WordmarkBProps) => (
  <svg className={className} viewBox={WORDMARK_VIEW_BOX} role="img" aria-label="Quincy">
    <defs>
      {/* Round 2: a flat 25 % disc read as a hard-edged badge, not light; the halo now fades out. */}
      <radialGradient id="wordmark-b-halo">
        <stop offset={LAMP.radius / LAMP.haloRadius} stopColor="var(--mark-light)" stopOpacity="0.4" />
        <stop offset="1" stopColor="var(--mark-light)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx={LAMP.cx} cy={LAMP.cy} r={LAMP.haloRadius} fill="var(--mark-halo)" />
    <path d={MARK_PATHS.b.word.d} fill="var(--mark-ink)" />
    <circle cx={LAMP.cx} cy={LAMP.cy} r={LAMP.radius} fill="var(--mark-light)" />
  </svg>
);

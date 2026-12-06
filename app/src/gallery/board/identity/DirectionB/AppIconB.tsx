import { MARK_PATHS } from "../markPaths";
import { BOWL, SMALL_MARK_VIEW_BOX } from "./constants";

interface AppIconBProps {
  className?: string;
  /** Draws the maskable safe circle (radius 40 %) over the icon. */
  hasSafeZone?: boolean;
}

/** The small mark sits in a 58-unit box (740 font units), so 6 icon units are 77 font units. */
const HALO_SPILL = (6 * 740) / 58;

/** Maskable app icon: dark tile, the q inside the safe circle, its counter lit, the light spilling past the bowl. */
export const AppIconB = ({ className, hasSafeZone = false }: AppIconBProps) => (
  <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Quincy app icon">
    <defs>
      <radialGradient id="app-icon-b-halo">
        <stop offset="0" stopColor="var(--mark-light)" stopOpacity="0.35" />
        <stop offset={BOWL.radius / (BOWL.radius + HALO_SPILL)} stopColor="var(--mark-light)" stopOpacity="0.2" />
        <stop offset="1" stopColor="var(--mark-light)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="100" height="100" fill="var(--mark-tile)" />
    <svg x="21" y="21" width="58" height="58" viewBox={SMALL_MARK_VIEW_BOX} overflow="visible">
      <circle cx={BOWL.cx} cy={BOWL.cy} r={BOWL.radius + HALO_SPILL} fill="var(--mark-icon-halo)" />
      <path d={MARK_PATHS.b.counter.d} fill="var(--mark-light)" />
      <path d={MARK_PATHS.b.q.d} fill="var(--mark-ink)" />
    </svg>
    {hasSafeZone && (
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--mark-guide)" strokeDasharray="2 2" strokeWidth="0.6" />
    )}
  </svg>
);

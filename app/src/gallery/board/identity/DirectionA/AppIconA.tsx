import { MARK_PATHS } from "../markPaths";
import { CURL_PATH, SMALL_MARK_VIEW_BOX } from "./constants";

interface AppIconAProps {
  className?: string;
  /** Draws the maskable safe circle (radius 40 %) over the icon. */
  hasSafeZone?: boolean;
}

/** Maskable app icon: a tile, the small mark inside the safe circle (its inscribed square is 56.6 of 100). */
export const AppIconA = ({ className, hasSafeZone = false }: AppIconAProps) => (
  <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Quincy app icon">
    <rect width="100" height="100" fill="var(--mark-tile)" />
    <svg x="21" y="21" width="58" height="58" viewBox={SMALL_MARK_VIEW_BOX}>
      <path d={MARK_PATHS.a.q.d} fill="var(--mark-ink)" />
      <path d={CURL_PATH} fill="var(--mark-stroke)" />
    </svg>
    {hasSafeZone && (
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--mark-guide)" strokeDasharray="2 2" strokeWidth="0.6" />
    )}
  </svg>
);

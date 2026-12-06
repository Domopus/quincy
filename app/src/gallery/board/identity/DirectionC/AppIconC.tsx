import { MARK_PATHS } from "../markPaths";
import { SMALL_MARK_SIGN, SMALL_MARK_VIEW_BOX } from "./constants";
import { SignPlate } from "./SignPlate";

interface AppIconCProps {
  className?: string;
  /** Draws the maskable safe circle (radius 40 %) over the icon. */
  hasSafeZone?: boolean;
}

/** Maskable app icon: the tile is the plate; the rim and q sit in an 18–82 box, so the rim's corners stay in the safe circle. */
export const AppIconC = ({ className, hasSafeZone = false }: AppIconCProps) => (
  <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Quincy app icon">
    <rect width="100" height="100" fill="var(--mark-plate)" />
    <svg x="18" y="18" width="64" height="64" viewBox={SMALL_MARK_VIEW_BOX}>
      <SignPlate cutId="app-icon-c-cut" glyphs={MARK_PATHS.c.q.d} hasPlate={false} sign={SMALL_MARK_SIGN} />
    </svg>
    {hasSafeZone && (
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--mark-guide)" strokeDasharray="2 2" strokeWidth="0.6" />
    )}
  </svg>
);

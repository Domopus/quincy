import { APP_ICON_VIEW_BOX } from "./constants";
import { FittingQ } from "./FittingQ";

interface AppIconDProps {
  className?: string;
  /** Draws the maskable safe circle (radius 40 %) over the icon. */
  hasSafeZone?: boolean;
}

/** Maskable app icon: a graphite tile, the q inside the safe circle. */
export const AppIconD = ({ className, hasSafeZone = false }: AppIconDProps) => (
  <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Quincy app icon">
    <rect width="100" height="100" fill="var(--mark-tile)" />
    <svg width="100" height="100" viewBox={APP_ICON_VIEW_BOX}>
      <FittingQ isAlone />
    </svg>
    {hasSafeZone && (
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--mark-guide)" strokeDasharray="2 2" strokeWidth="0.6" />
    )}
  </svg>
);

import { Q_PATH, Q_VIEW_BOX } from "./markPaths";

interface QMarkProps {
  className?: string;
}

/** DESIGN.md "Mark": the Q alone, in the current text colour. Decorative: the text beside it names the state. */
export const QMark = ({ className }: QMarkProps) => (
  <svg className={className} viewBox={Q_VIEW_BOX} aria-hidden="true">
    <path d={Q_PATH} fill="currentColor" />
  </svg>
);

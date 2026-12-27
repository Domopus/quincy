import { MARK_PATHS } from "../markPaths";

interface FittingQProps {
  /** The q alone has a straight stem: with the wordmark's hooked tail it reads as “ol”. */
  isAlone?: boolean;
}

/** The two-piece q: the fixed stem (--mark-stem) and the ring that fits into it (--mark-ink). */
export const FittingQ = ({ isAlone = false }: FittingQProps) => (
  <>
    <path d={isAlone ? MARK_PATHS.d.iconStem : MARK_PATHS.d.stem} fill="var(--mark-stem)" />
    <path d={MARK_PATHS.d.bowl} fill="var(--mark-ink)" fillRule="evenodd" />
  </>
);

import { MARK_PATHS } from "../markPaths";
import { SIGNATURE_PATH } from "./constants";

interface WordmarkAProps {
  className?: string;
}

/** Direction A wordmark: italic “quincy” signed with the q's tail. Letters take --mark-ink, the stroke --mark-stroke. */
export const WordmarkA = ({ className }: WordmarkAProps) => (
  <svg className={className} viewBox="0 -720 2540 990" role="img" aria-label="Quincy">
    <path d={MARK_PATHS.a.word.d} fill="var(--mark-ink)" />
    <path d={SIGNATURE_PATH} fill="var(--mark-stroke)" />
  </svg>
);

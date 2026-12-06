import { MARK_PATHS } from "../markPaths";
import { WORDMARK_SIGN, WORDMARK_VIEW_BOX } from "./constants";
import { SignPlate } from "./SignPlate";

interface WordmarkCProps {
  className?: string;
}

/** Direction C wordmark: “quincy” on a sign plate with its rim. */
export const WordmarkC = ({ className }: WordmarkCProps) => (
  <svg className={className} viewBox={WORDMARK_VIEW_BOX} role="img" aria-label="Quincy">
    <SignPlate cutId="wordmark-c-cut" glyphs={MARK_PATHS.c.word.d} sign={WORDMARK_SIGN} />
  </svg>
);

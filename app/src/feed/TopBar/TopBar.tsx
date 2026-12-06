import type { ReactNode } from "react";
import "./TopBar.css";

interface TopBarProps {
  /** Replaces the wordmark; the Board's identity directions draw their own (visual-identity step 4). */
  wordmark?: ReactNode;
}

/** DESIGN.md "Top bar": the wordmark, left. */
export const TopBar = ({ wordmark }: TopBarProps) => (
  <header className="top-bar">
    {wordmark ?? (
      <span className="top-bar__wordmark">
        <span className="top-bar__wordmark-q">Q</span>uincy
      </span>
    )}
  </header>
);

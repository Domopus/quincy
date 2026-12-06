import type { ReactNode } from "react";
import { BottomNav } from "../BottomNav/BottomNav";
import { TopBar } from "../TopBar/TopBar";
import "./FeedScreen.css";

interface FeedScreenProps {
  /** A quiet bar under the top bar (Can't reach, WhatsApp disconnected), if any. */
  bar?: ReactNode;
  children: ReactNode;
  /** The filter row; hidden on Empty — First Run. */
  filters?: ReactNode;
  /** Replaces the top bar's wordmark (identity directions on the Board). */
  wordmark?: ReactNode;
}

/** The Feed screen's frame (DESIGN.md "Layout"): top bar, bar, filter row, content, bottom nav. */
export const FeedScreen = ({ bar, children, filters, wordmark }: FeedScreenProps) => (
  <div className="feed-screen">
    <TopBar wordmark={wordmark} />
    {bar}
    {filters}
    <main className="feed-screen__content">{children}</main>
    <BottomNav active="feed" />
  </div>
);

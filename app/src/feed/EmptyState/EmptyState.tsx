import type { ReactNode } from "react";
import { MusicNoteIcon } from "../FeedCard/MusicNoteIcon";
import "./EmptyState.css";

interface EmptyStateProps {
  /** An optional action under the body, such as "Try again". */
  action?: ReactNode;
  body: string;
  title: string;
}

/** DESIGN.md "EmptyState": icon circle, title, body, centred. */
export const EmptyState = ({ action, body, title }: EmptyStateProps) => (
  <section className="empty-state">
    <span className="empty-state__icon" aria-hidden="true">
      <MusicNoteIcon className="icon icon--empty" />
    </span>
    <h2 className="empty-state__title">{title}</h2>
    <p className="empty-state__body">{body}</p>
    {action}
  </section>
);

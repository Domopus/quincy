import type { ReactNode } from "react";
import { QMark } from "../../mark/QMark";
import "./EmptyState.css";

interface EmptyStateProps {
  /** An optional action under the body, such as "Try again". */
  action?: ReactNode;
  body: string;
  title: string;
}

/** DESIGN.md "EmptyState": the Q, title, body, centred. */
export const EmptyState = ({ action, body, title }: EmptyStateProps) => (
  <section className="empty-state">
    <QMark className="empty-state__mark" />
    <h2 className="empty-state__title">{title}</h2>
    <p className="empty-state__body">{body}</p>
    {action}
  </section>
);

import type { ReactNode } from "react";
import "./PixelFrame.css";

interface PixelFrameProps {
  children: ReactNode;
}

/**
 * Gallery chrome, not the app: a Google Pixel 7a at 412×915 CSS px. Android draws the status bar and the
 * gesture bar; the app gets the viewport between them. Bar heights are estimates until measured on the phone.
 */
export const PixelFrame = ({ children }: PixelFrameProps) => (
  <div className="pixel-frame">
    <div className="pixel-frame__status" aria-hidden="true">
      <span>14:32</span>
      <span className="pixel-frame__camera" />
      <span className="pixel-frame__system-icons">
        <svg viewBox="0 0 16 12">
          <path d="M8 11.5 0 2.6A11.5 11.5 0 0 1 16 2.6Z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 12 12">
          <path d="M0 12 12 0v12Z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 8 14">
          <rect x="0" y="1" width="8" height="13" rx="1.5" fill="currentColor" />
          <rect x="2.5" y="0" width="3" height="1.5" fill="currentColor" />
        </svg>
      </span>
    </div>
    <div className="pixel-frame__viewport">{children}</div>
    <div className="pixel-frame__gesture" aria-hidden="true">
      <span className="pixel-frame__handle" />
    </div>
  </div>
);

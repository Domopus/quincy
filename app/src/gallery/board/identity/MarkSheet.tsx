import type { ComponentType, CSSProperties } from "react";

const SMALL_SIZES = [16, 32, 48];

interface MarkProps {
  className?: string;
  style?: CSSProperties;
}

interface AppIconProps {
  className?: string;
  /** Draws the maskable safe circle (radius 40 %) over the icon. */
  hasSafeZone?: boolean;
}

interface MarkSheetProps {
  AppIcon: ComponentType<AppIconProps>;
  SmallMark: ComponentType<MarkProps>;
  Wordmark: ComponentType<MarkProps>;
}

/** A direction's marks as MARK.md asks: wordmark, small mark at 16/32/48, one colour, reversed, app icon. */
export const MarkSheet = ({ AppIcon, SmallMark, Wordmark }: MarkSheetProps) => (
  <div className="mark-sheet">
    <p className="board__screen-label">Wordmark</p>
    <div className="mark-sheet__tile mark--colour">
      <Wordmark className="mark-sheet__wordmark" />
    </div>
    <p className="board__screen-label">Small mark · 16, 32, 48 px</p>
    <div className="mark-sheet__tile mark-sheet__row mark--colour">
      {SMALL_SIZES.map((size) => (
        <SmallMark className="mark-sheet__small" key={size} style={{ height: size, width: size }} />
      ))}
    </div>
    <p className="board__screen-label">One colour · reversed</p>
    <div className="mark-sheet__row">
      <div className="mark-sheet__tile mark--mono">
        <Wordmark className="mark-sheet__wordmark mark-sheet__wordmark--half" />
      </div>
      <div className="mark-sheet__tile mark--reversed">
        <Wordmark className="mark-sheet__wordmark mark-sheet__wordmark--half" />
      </div>
    </div>
    <p className="board__screen-label">App icon · safe zone, masked, 48 px, monochrome</p>
    <div className="mark-sheet__row mark-sheet__row--icons">
      <AppIcon className="mark-sheet__icon mark--colour" hasSafeZone />
      <AppIcon className="mark-sheet__icon mark-sheet__icon--masked mark--colour" />
      <AppIcon className="mark-sheet__icon mark-sheet__icon--small mark-sheet__icon--masked mark--colour" />
      <span className="mark-sheet__themed">
        <AppIcon className="mark-sheet__icon mark-sheet__icon--small mark--monochrome" />
      </span>
    </div>
  </div>
);

import type { ComponentType, ReactNode } from "react";
import { buildDirectionStyle } from "./buildDirectionStyle";
import { WordmarkA } from "./DirectionA/WordmarkA";
import { WordmarkB } from "./DirectionB/WordmarkB";
import { WordmarkC } from "./DirectionC/WordmarkC";
import { WordmarkD } from "./DirectionD/WordmarkD";
import type { Direction } from "./directions";
import { CantReachFrame, EmptyFrame, FeedFrame } from "./IdentityScreens";
import { MixedFeedFrame } from "./MixedFeed/MixedFeedFrame";

interface IdentityComparisonProps {
  directions: readonly Direction[];
}

const WORDMARKS: Record<string, ComponentType<{ className?: string }>> = { a: WordmarkA, b: WordmarkB, c: WordmarkC, d: WordmarkD };

const SCREENS: readonly { label: string; Frame: ComponentType<{ wordmark: ReactNode }> }[] = [
  { Frame: MixedFeedFrame, label: "Mixed Feed · two Plugins" },
  { Frame: FeedFrame, label: "Feed · Not listened" },
  { Frame: EmptyFrame, label: "Empty — First Run" },
  { Frame: CantReachFrame, label: "Can't reach, nothing shown" },
];

/** Divergence check (visual-identity step 4): one row per screen, the directions side by side. */
export const IdentityComparison = ({ directions }: IdentityComparisonProps) => (
  <div className="identity-comparison">
    {SCREENS.map(({ Frame, label }) => (
      <div className="identity-comparison__row" key={label}>
        {directions.map((direction) => {
          const Wordmark = WORDMARKS[direction.id];
          return (
            <figure
              className={`identity identity--${direction.id} identity-comparison__cell`}
              data-theme={direction.id}
              key={direction.id}
              style={buildDirectionStyle(direction)}
            >
              <figcaption className="board__screen-label">
                {direction.id.toUpperCase()} · {label}
              </figcaption>
              <Frame wordmark={Wordmark === undefined ? null : <Wordmark className="identity__wordmark mark--colour" />} />
            </figure>
          );
        })}
      </div>
    ))}
  </div>
);

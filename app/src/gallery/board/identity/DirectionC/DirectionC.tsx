import { buildDirectionStyle } from "../buildDirectionStyle";
import type { Direction } from "../directions";
import { IdentityScreens } from "../IdentityScreens";
import { MarkSheet } from "../MarkSheet";
import { AppIconC } from "./AppIconC";
import { SmallMarkC } from "./SmallMarkC";
import { WordmarkC } from "./WordmarkC";
import "./DirectionC.css";

interface DirectionCProps {
  direction: Direction;
}

/** Direction C "Signalétique" rendered as the app, with its mark sheet. */
export const DirectionC = ({ direction }: DirectionCProps) => (
  <article className="identity identity--c" data-theme="c" style={buildDirectionStyle(direction)}>
    <header className="identity__header">
      <h3 className="identity__name">C · {direction.name}</h3>
      <p className="identity__mechanism">{direction.mechanism}</p>
    </header>
    <div className="identity__screens">
      <IdentityScreens wordmark={<WordmarkC className="identity__wordmark mark--colour" />} />
      <MarkSheet AppIcon={AppIconC} SmallMark={SmallMarkC} Wordmark={WordmarkC} />
    </div>
  </article>
);

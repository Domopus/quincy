import { buildDirectionStyle } from "../buildDirectionStyle";
import type { Direction } from "../directions";
import { IdentityScreens } from "../IdentityScreens";
import { MarkSheet } from "../MarkSheet";
import { AppIconA } from "./AppIconA";
import { SmallMarkA } from "./SmallMarkA";
import { WordmarkA } from "./WordmarkA";
import "./DirectionA.css";

interface DirectionAProps {
  direction: Direction;
}

/** Direction A "Correspondance" rendered as the app, with its mark sheet. */
export const DirectionA = ({ direction }: DirectionAProps) => (
  <article className="identity identity--a" data-theme="a" style={buildDirectionStyle(direction)}>
    <header className="identity__header">
      <h3 className="identity__name">A · {direction.name}</h3>
      <p className="identity__mechanism">{direction.mechanism}</p>
    </header>
    <div className="identity__screens">
      <IdentityScreens wordmark={<WordmarkA className="identity__wordmark mark--colour" />} />
      <MarkSheet AppIcon={AppIconA} SmallMark={SmallMarkA} Wordmark={WordmarkA} />
    </div>
  </article>
);

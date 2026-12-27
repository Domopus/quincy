import { buildDirectionStyle } from "../buildDirectionStyle";
import type { Direction } from "../directions";
import { IdentityScreens } from "../IdentityScreens";
import { MarkSheet } from "../MarkSheet";
import { AppIconD } from "./AppIconD";
import "./DirectionD.css";
import { SmallMarkD } from "./SmallMarkD";
import { WordmarkD } from "./WordmarkD";

interface DirectionDProps {
  direction: Direction;
}

/** Direction D "Raccord" rendered as the app, with its mark sheet. */
export const DirectionD = ({ direction }: DirectionDProps) => (
  <article className="identity identity--d" data-theme="d" style={buildDirectionStyle(direction)}>
    <header className="identity__header">
      <h3 className="identity__name">D · {direction.name}</h3>
      <p className="identity__mechanism">{direction.mechanism}</p>
    </header>
    <div className="identity__screens">
      <IdentityScreens wordmark={<WordmarkD className="identity__wordmark mark--colour" />} />
      <MarkSheet AppIcon={AppIconD} SmallMark={SmallMarkD} Wordmark={WordmarkD} />
    </div>
  </article>
);

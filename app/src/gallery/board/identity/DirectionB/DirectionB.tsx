import { buildDirectionStyle } from "../buildDirectionStyle";
import type { Direction } from "../directions";
import { IdentityScreens } from "../IdentityScreens";
import { MarkSheet } from "../MarkSheet";
import { AppIconB } from "./AppIconB";
import { SmallMarkB } from "./SmallMarkB";
import { WordmarkB } from "./WordmarkB";
import "./DirectionB.css";

interface DirectionBProps {
  direction: Direction;
}

/** Direction B "Veilleuse" rendered as the app, with its mark sheet. */
export const DirectionB = ({ direction }: DirectionBProps) => (
  <article className="identity identity--b" data-theme="b" style={buildDirectionStyle(direction)}>
    <header className="identity__header">
      <h3 className="identity__name">B · {direction.name}</h3>
      <p className="identity__mechanism">{direction.mechanism}</p>
    </header>
    <div className="identity__screens">
      <IdentityScreens wordmark={<WordmarkB className="identity__wordmark mark--colour" />} />
      <MarkSheet AppIcon={AppIconB} SmallMark={SmallMarkB} Wordmark={WordmarkB} />
    </div>
  </article>
);

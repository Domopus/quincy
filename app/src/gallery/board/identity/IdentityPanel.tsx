import { DirectionA } from "./DirectionA/DirectionA";
import { DirectionB } from "./DirectionB/DirectionB";
import { DirectionC } from "./DirectionC/DirectionC";
import { DirectionD } from "./DirectionD/DirectionD";
import { DIRECTIONS } from "./directions";
import { IdentityComparison } from "./IdentityComparison";
import "./IdentityPanel.css";

const findDirection = (id: string) => {
  const direction = DIRECTIONS.find((candidate) => candidate.id === id);
  if (direction === undefined) throw new Error(`No direction “${id}”`);
  return direction;
};

/** visual-identity step 4: each direction drawn as the app, same content, tokens overridden on its frame. */
export const IdentityPanel = () => (
  <section className="board__decision">
    <h2 className="board__decision-title">Identity · directions</h2>
    <p className="board__question">
      Type, mark and palette chosen together. Each direction overrides the tokens on its own frames; DESIGN.md is
      untouched until one is chosen. Same content everywhere, hard cases included.
    </p>
    <h3 className="board__screen-label">Side by side (divergence check)</h3>
    <IdentityComparison directions={DIRECTIONS} />
    <DirectionA direction={findDirection("a")} />
    <DirectionB direction={findDirection("b")} />
    <DirectionC direction={findDirection("c")} />
    <DirectionD direction={findDirection("d")} />
  </section>
);

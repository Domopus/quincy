import "../board/Board.css";
import "../board/identity/IdentityPanel.css";
import { buildDirectionStyle } from "../board/identity/buildDirectionStyle";
import "../board/identity/DirectionD/DirectionD.css";
import { DIRECTIONS } from "../board/identity/directions";
import { FeedFrame } from "../board/identity/IdentityScreens";
import { FINALISTS, type MarkDrawing } from "./finalists";
import "./MarksPage.css";

/** The User's other apps, as plain discs in the colours measured in docs/identity-brief.md "Shelf". */
const SHELF = [
  { name: "WhatsApp", colour: "#24cc60" },
  { name: "Deezer", colour: "#9c30fc" },
  { name: "Reddit", colour: "#fc3c00" },
  { name: "Proton", colour: "#6c48fc" },
  { name: "YouTube", colour: "#fc0030" },
];

const findDirection = (id: string) => {
  const direction = DIRECTIONS.find((candidate) => candidate.id === id);
  if (direction === undefined) throw new Error(`No identity direction “${id}”`);
  return direction;
};

const DIRECTION = findDirection("d");

interface DrawingProps {
  className: string;
  drawing: MarkDrawing;
}

const Drawing = ({ className, drawing }: DrawingProps) => (
  <svg
    aria-label="Quincy"
    className={className}
    // Our own generated paths, never user input.
    dangerouslySetInnerHTML={{ __html: drawing.svg }}
    role="img"
    viewBox={drawing.viewBox}
  />
);

/** Room for the tail to turn around the disc's centre (50, 50) without being clipped. */
const LOADER_VIEW_BOX = "-24 -24 148 148";
const LOADER_SIZES = [24, 48, 96];

/** The User's idea (2026-12-27): A2's Q turns while something loads, and settles as the logo at each turn. */
const Loaders = ({ drawing }: { drawing: MarkDrawing }) => (
  <div className="marks__loaders">
    {LOADER_SIZES.map((size) => (
      <svg aria-hidden="true" height={size} key={size} viewBox={LOADER_VIEW_BOX} width={size}>
        <g className="marks__turn" dangerouslySetInnerHTML={{ __html: drawing.svg }} />
      </svg>
    ))}
  </div>
);

/** A2's candidate words side by side: on a home screen, turning, and in the real Feed (visual-identity step 4). */
export const MarksPage = () => (
  <main className="marks identity--d" data-theme="d" style={buildDirectionStyle(DIRECTION)}>
    {FINALISTS.map(({ id, label, small, word }) => (
      <section className="marks__column" id={id} key={id}>
        <h2 className="marks__label">{label}</h2>
        <div className="marks__large">
          <Drawing className="marks__large-word" drawing={word} />
        </div>
        <div className="marks__home">
          <span className="marks__app">
            <span className="marks__icon marks__icon--quincy">
              <Drawing className="marks__small" drawing={small} />
            </span>
            Quincy
          </span>
          {SHELF.map(({ colour, name }) => (
            <span className="marks__app" key={name}>
              <span className="marks__icon" style={{ background: colour }} />
              {name}
            </span>
          ))}
        </div>
        <Loaders drawing={small} />
        <FeedFrame wordmark={<Drawing className="marks__word" drawing={word} />} />
      </section>
    ))}
  </main>
);

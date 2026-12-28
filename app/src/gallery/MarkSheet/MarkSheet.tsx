import { Wordmark } from "../../mark/Wordmark";
import "./MarkSheet.css";

const FAVICON_SIZES = [16, 32, 48];

/** DESIGN.md "Mark": the word, the favicon at its real sizes, reversed, and the manifest's icons. */
export const MarkSheet = () => (
  <div className="mark-sheet">
    <p className="mark-sheet__label">Word · reversed</p>
    <div className="mark-sheet__row">
      <div className="mark-sheet__tile">
        <Wordmark className="mark-sheet__wordmark" />
      </div>
      <div className="mark-sheet__tile mark-sheet__tile--reversed">
        <Wordmark className="mark-sheet__wordmark" />
      </div>
    </div>
    <p className="mark-sheet__label">Favicon · 16, 32, 48 px</p>
    <div className="mark-sheet__row">
      {FAVICON_SIZES.map((size) => (
        <img alt="" height={size} key={size} src="/favicon.svg" width={size} />
      ))}
    </div>
    <p className="mark-sheet__label">App icon · any, maskable (masked), monochrome (themed)</p>
    <div className="mark-sheet__row">
      <img alt="" className="mark-sheet__icon" src="/icons/any-192.png" />
      <img alt="" className="mark-sheet__icon mark-sheet__icon--masked" src="/icons/maskable-192.png" />
      <img alt="" className="mark-sheet__icon mark-sheet__icon--themed" src="/icons/monochrome-192.png" />
    </div>
  </div>
);

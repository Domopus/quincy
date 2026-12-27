import "../board/identity/IdentityPanel.css";
import { buildDirectionStyle } from "../board/identity/buildDirectionStyle";
import { AppIconD } from "../board/identity/DirectionD/AppIconD";
import "../board/identity/DirectionD/DirectionD.css";
import { SmallMarkD } from "../board/identity/DirectionD/SmallMarkD";
import { WordmarkD } from "../board/identity/DirectionD/WordmarkD";
import { DIRECTIONS } from "../board/identity/directions";
import { EmptyScreen, NotListenedFeedScreen } from "../board/identity/IdentityScreens";
import { MarkSheet } from "../board/identity/MarkSheet";
import { MixedFeedScreen } from "../board/identity/MixedFeed/MixedFeedFrame";
import "./PhonePage.css";

const findDirection = (id: string) => {
  const direction = DIRECTIONS.find((candidate) => candidate.id === id);
  if (direction === undefined) throw new Error(`No identity direction “${id}”`);
  return direction;
};

const DIRECTION = findDirection("d");

const SCREENS = [
  { id: "mixed", label: "Mixed Feed", Screen: MixedFeedScreen },
  { id: "feed", label: "Feed", Screen: NotListenedFeedScreen },
  { id: "empty", label: "Empty", Screen: EmptyScreen },
];

/**
 * Direction D alone, for the look on the real device (visual-identity step 6): one screen per page, swiped
 * sideways, with no gallery chrome around the app. The mark sheet comes last.
 */
export const PhonePage = () => (
  <div className="phone identity--d" data-theme="d" style={buildDirectionStyle(DIRECTION)}>
    {SCREENS.map(({ id, label, Screen }) => (
      <section aria-label={label} className="phone__page" id={id} key={id}>
        <Screen wordmark={<WordmarkD className="identity__wordmark mark--colour" />} />
      </section>
    ))}
    <section aria-label="Marks" className="phone__page phone__page--marks" id="marks">
      <MarkSheet AppIcon={AppIconD} SmallMark={SmallMarkD} Wordmark={WordmarkD} />
    </section>
  </div>
);

import { MixedFeedScreen } from "./MixedFeed/MixedFeedScreen";
import "./PhonePage.css";
import { EmptyScreen, NotListenedFeedScreen } from "./PhoneScreens";

const SCREENS = [
  { id: "mixed", label: "Mixed Feed", Screen: MixedFeedScreen },
  { id: "feed", label: "Feed", Screen: NotListenedFeedScreen },
  { id: "empty", label: "Empty", Screen: EmptyScreen },
];

/** The app's screens for a look on the real device: one per page, swiped sideways, with no gallery chrome. */
export const PhonePage = () => (
  <div className="phone">
    {SCREENS.map(({ id, label, Screen }) => (
      <section aria-label={label} className="phone__page" id={id} key={id}>
        <Screen />
      </section>
    ))}
  </div>
);

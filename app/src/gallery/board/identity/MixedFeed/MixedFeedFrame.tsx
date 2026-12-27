import type { ReactNode } from "react";
import { FeedCard } from "../../../../feed/FeedCard/FeedCard";
import { MusicNoteIcon } from "../../../../feed/FeedCard/MusicNoteIcon";
import { FeedScreen } from "../../../../feed/FeedScreen/FeedScreen";
import { GALLERY_NOW } from "../../../cardEntries";
import { PixelFrame } from "../../../PixelFrame/PixelFrame";
import { ACCENT_SHARE, LONG_TITLE_SHARE } from "../identityShares";
import { CalendarIcon } from "./CalendarIcon";
import { EventCard } from "./EventCard";
import "./MixedFeed.css";

interface MixedItemProps {
  children: ReactNode;
  icon: ReactNode;
  plugin: string;
}

const MixedItem = ({ children, icon, plugin }: MixedItemProps) => (
  <div className="mixed-feed__item">
    <p className="mixed-feed__origin">
      {icon}
      <span>
        <span className="mixed-feed__plugin">{plugin}</span> · WhatsApp
      </span>
    </p>
    {children}
  </div>
);

interface MixedFeedProps {
  wordmark: ReactNode;
}

const noop = () => undefined;

/** The Feed with cards from two Plugins (brief of 2026-12-27). No filter row: Listened only means something for songs. */
export const MixedFeedScreen = ({ wordmark }: MixedFeedProps) => {
  const songIcon = <MusicNoteIcon className="icon icon--button" />;
  return (
    <FeedScreen wordmark={wordmark}>
      <MixedItem icon={songIcon} plugin="Shared songs">
        <FeedCard isNotSaved={false} now={GALLERY_NOW} onToggleListened={noop} preferred="deezer" share={ACCENT_SHARE} />
      </MixedItem>
      <MixedItem icon={<CalendarIcon className="icon icon--button" />} plugin="Invitations">
        <EventCard />
      </MixedItem>
      <MixedItem icon={songIcon} plugin="Shared songs">
        <FeedCard
          isNotSaved={false}
          now={GALLERY_NOW}
          onToggleListened={noop}
          preferred="deezer"
          share={LONG_TITLE_SHARE}
        />
      </MixedItem>
    </FeedScreen>
  );
};

export const MixedFeedFrame = ({ wordmark }: MixedFeedProps) => (
  <PixelFrame>
    <MixedFeedScreen wordmark={wordmark} />
  </PixelFrame>
);

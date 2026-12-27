import { type ReactNode, useState } from "react";
import { EmptyState } from "../../../feed/EmptyState/EmptyState";
import { FeedCard } from "../../../feed/FeedCard/FeedCard";
import { FeedScreen } from "../../../feed/FeedScreen/FeedScreen";
import { FilterRow } from "../../../feed/FilterRow/FilterRow";
import type { FeedFilter } from "../../../feed/types";
import { GALLERY_NOW } from "../../cardEntries";
import { PixelFrame } from "../../PixelFrame/PixelFrame";
import { ACCENT_SHARE, LISTENED_SHARE, LONG_TITLE_SHARE } from "./identityShares";

const SHARES = [ACCENT_SHARE, LONG_TITLE_SHARE, LISTENED_SHARE];
/** A two-digit count, a hard case for the filter row. */
const NOT_LISTENED_COUNT = 12;

const noop = () => undefined;

interface IdentityScreensProps {
  wordmark: ReactNode;
}

/** The screens without the Pixel frame: the phone page (phone.html) shows them on the real device. */
export const NotListenedFeedScreen = ({ wordmark }: IdentityScreensProps) => {
  const [filter, setFilter] = useState<FeedFilter>("notListened");
  return (
    <FeedScreen
      filters={<FilterRow active={filter} notListenedCount={NOT_LISTENED_COUNT} onSelect={setFilter} />}
      wordmark={wordmark}
    >
      {SHARES.map((share) => (
        <FeedCard
          isNotSaved={false}
          key={share.id}
          now={GALLERY_NOW}
          onToggleListened={noop}
          preferred="deezer"
          share={share}
        />
      ))}
    </FeedScreen>
  );
};

export const EmptyScreen = ({ wordmark }: IdentityScreensProps) => (
  <FeedScreen wordmark={wordmark}>
    <EmptyState
      body="When friends share songs with you on WhatsApp, they'll show up here."
      title="Nothing here yet"
    />
  </FeedScreen>
);

export const FeedFrame = ({ wordmark }: IdentityScreensProps) => (
  <PixelFrame>
    <NotListenedFeedScreen wordmark={wordmark} />
  </PixelFrame>
);

export const EmptyFrame = ({ wordmark }: IdentityScreensProps) => (
  <PixelFrame>
    <EmptyScreen wordmark={wordmark} />
  </PixelFrame>
);

export const CantReachFrame = ({ wordmark }: IdentityScreensProps) => (
  <PixelFrame>
    <FeedScreen wordmark={wordmark}>
      <EmptyState
        action={
          <button className="button button--primary" type="button">
            Try again
          </button>
        }
        body="Your phone or the Quincy server is offline. Quincy keeps trying."
        title="Can't reach Quincy"
      />
    </FeedScreen>
  </PixelFrame>
);

/** One direction's screens with the real components: Feed, Empty — First Run, Can't reach (nothing shown). */
export const IdentityScreens = ({ wordmark }: IdentityScreensProps) => (
  <>
    <figure className="identity__screen">
      <figcaption className="board__screen-label">Feed · Not listened</figcaption>
      <FeedFrame wordmark={wordmark} />
    </figure>
    <figure className="identity__screen">
      <figcaption className="board__screen-label">Empty — First Run</figcaption>
      <EmptyFrame wordmark={wordmark} />
    </figure>
    <figure className="identity__screen">
      <figcaption className="board__screen-label">Can't reach, nothing shown</figcaption>
      <CantReachFrame wordmark={wordmark} />
    </figure>
  </>
);

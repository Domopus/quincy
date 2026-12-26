import { type ReactNode, useState } from "react";
import { EmptyState } from "../../../feed/EmptyState/EmptyState";
import { FeedCard } from "../../../feed/FeedCard/FeedCard";
import { FeedScreen } from "../../../feed/FeedScreen/FeedScreen";
import { FilterRow } from "../../../feed/FilterRow/FilterRow";
import type { FeedFilter, FeedShare } from "../../../feed/types";
import { CARD_ENTRIES, GALLERY_NOW } from "../../cardEntries";
import { PixelFrame } from "../../PixelFrame/PixelFrame";

const findShare = (state: string): FeedShare => {
  const entry = CARD_ENTRIES.find((candidate) => candidate.state === state);
  if (entry === undefined) throw new Error(`No gallery card state “${state}”`);
  return entry.share;
};

const normalShare = findShare("Normal");
/** Same content in every direction, hard cases included: accents, a long title, a two-digit count. */
const accentShare: FeedShare = {
  ...normalShare,
  conversation: { kind: "group", name: "Coloc’ du 11e" },
  id: "identity-accents",
  message: "écoute le refrain à 1:12, ça m’a tué",
  senderName: "Zoé",
  sentAt: new Date(GALLERY_NOW.getTime() - 42 * 60_000),
};
const SHARES = [accentShare, findShare("Closest version — long title"), findShare("Listened")];
const NOT_LISTENED_COUNT = 12;

const noop = () => undefined;

interface IdentityScreensProps {
  wordmark: ReactNode;
}

export const FeedFrame = ({ wordmark }: IdentityScreensProps) => {
  const [filter, setFilter] = useState<FeedFilter>("notListened");
  return (
    <PixelFrame>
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
    </PixelFrame>
  );
};

export const EmptyFrame = ({ wordmark }: IdentityScreensProps) => (
  <PixelFrame>
    <FeedScreen wordmark={wordmark}>
      <EmptyState
        body="When friends share songs with you on WhatsApp, they'll show up here."
        title="Nothing here yet"
      />
    </FeedScreen>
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

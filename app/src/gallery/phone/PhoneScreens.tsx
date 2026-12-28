import { useState } from "react";
import { EmptyState } from "../../feed/EmptyState/EmptyState";
import { FeedCard } from "../../feed/FeedCard/FeedCard";
import { FeedScreen } from "../../feed/FeedScreen/FeedScreen";
import { FilterRow } from "../../feed/FilterRow/FilterRow";
import type { FeedFilter } from "../../feed/types";
import { GALLERY_NOW } from "../cardEntries";
import { ACCENT_SHARE, LISTENED_SHARE, LONG_TITLE_SHARE } from "./phoneShares";

const SHARES = [ACCENT_SHARE, LONG_TITLE_SHARE, LISTENED_SHARE];
/** A two-digit count, a hard case for the filter row. */
const NOT_LISTENED_COUNT = 12;

const noop = () => undefined;

export const NotListenedFeedScreen = () => {
  const [filter, setFilter] = useState<FeedFilter>("notListened");
  return (
    <FeedScreen filters={<FilterRow active={filter} notListenedCount={NOT_LISTENED_COUNT} onSelect={setFilter} />}>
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

export const EmptyScreen = () => (
  <FeedScreen>
    <EmptyState
      body="When friends share songs with you on WhatsApp, they'll show up here."
      title="Nothing here yet"
    />
  </FeedScreen>
);

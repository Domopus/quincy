import { useState } from "react";
import { FeedCard } from "../feed/FeedCard/FeedCard";
import { CARD_ENTRIES, GALLERY_NOW } from "./cardEntries";
import "./Gallery.css";
import { MarkSheet } from "./MarkSheet/MarkSheet";

/** The mark, then every FeedCard state on fake data, beside its DESIGN.md row (ADR-0015). */
export const Gallery = () => {
  const [listenedIds, setListenedIds] = useState(
    () => new Set(CARD_ENTRIES.filter((entry) => entry.share.isListened).map((entry) => entry.share.id)),
  );

  const handleToggleListened = (shareId: string) =>
    setListenedIds((current) => {
      const next = new Set(current);
      if (next.has(shareId)) next.delete(shareId);
      else next.add(shareId);
      return next;
    });

  return (
    <main className="gallery">
      <h1 className="gallery__title">Mark</h1>
      <MarkSheet />
      <h1 className="gallery__title">FeedCard states</h1>
      {CARD_ENTRIES.map((entry) => (
        <section className="gallery__entry" key={entry.share.id} data-state={entry.state}>
          <h2 className="gallery__state">{entry.state}</h2>
          <p className="gallery__spec">{entry.spec}</p>
          <FeedCard
            isNotSaved={entry.isNotSaved === true}
            now={GALLERY_NOW}
            onToggleListened={handleToggleListened}
            preferred="deezer"
            share={{ ...entry.share, isListened: listenedIds.has(entry.share.id) }}
          />
        </section>
      ))}
    </main>
  );
};

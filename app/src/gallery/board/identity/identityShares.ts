import type { FeedShare } from "../../../feed/types";
import { CARD_ENTRIES, GALLERY_NOW } from "../../cardEntries";

const findShare = (state: string): FeedShare => {
  const entry = CARD_ENTRIES.find((candidate) => candidate.state === state);
  if (entry === undefined) throw new Error(`No gallery card state “${state}”`);
  return entry.share;
};

/** Same content in every direction, hard cases included: accents, a long title. */
export const ACCENT_SHARE: FeedShare = {
  ...findShare("Normal"),
  conversation: { kind: "group", name: "Coloc’ du 11e" },
  id: "identity-accents",
  message: "écoute le refrain à 1:12, ça m’a tué",
  senderName: "Zoé",
  sentAt: new Date(GALLERY_NOW.getTime() - 42 * 60_000),
};

export const LONG_TITLE_SHARE = findShare("Closest version — long title");

export const LISTENED_SHARE = findShare("Listened");

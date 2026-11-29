import type { FeedShare, LinkDetails } from "../feed/types";
import oceanCover from "./covers/ocean.svg";
import wishCover from "./covers/wish.svg";

interface CardEntry {
  /** The DESIGN.md "Card states" row, shown beside the render. */
  spec: string;
  share: FeedShare;
  /** The DESIGN.md state name, or "<state> — <stress variant>". */
  state: string;
}

export const GALLERY_NOW = new Date("2026-11-24T18:00:00");

const minutesAgo = (minutes: number) => new Date(GALLERY_NOW.getTime() - minutes * 60_000);

const wishLink: LinkDetails = { artist: "Pink Floyd", coverUrl: wishCover, id: "l1", title: "Wish You Were Here" };

const baseShare: FeedShare = {
  closestVersion: null,
  conversation: { kind: "group", name: "Running club" },
  id: "s1",
  isListened: false,
  link: wishLink,
  match: { confidence: "exact", url: "https://www.deezer.com/track/1" },
  message: "the solo at 3:10 😭",
  originalUrl: "https://open.spotify.com/track/abc",
  senderName: "Eve",
  sentAt: minutesAgo(5),
  sharedService: "spotify",
};

export const CARD_ENTRIES: CardEntry[] = [
  {
    share: baseShare,
    spec: "Match ≥ high, or the shared link is on the Preferred service · cover, title, artist · “Open in Deezer” opens the matched link, marks Listened · toggle on the opened link",
    state: "Normal",
  },
  {
    share: { ...baseShare, id: "s2", isListened: true, sentAt: minutesAgo(180) },
    spec: "a listened row on that link · as Normal; whole card at 60% opacity; “✓ Listened” after the time · “Mark as not listened”",
    state: "Listened",
  },
  {
    share: {
      ...baseShare,
      id: "s3",
      link: { artist: "Nils Frahm", coverUrl: oceanCover, id: "l3", title: "Says" },
      match: { confidence: "low", url: "https://www.deezer.com/track/3" },
      message: null,
      sentAt: minutesAgo(60 * 20),
    },
    spec: "Match none, low, or not attempted yet · as Normal · “Search on Deezer”: search with title + artist · toggle on the shared link",
    state: "No Match",
  },
  {
    share: {
      ...baseShare,
      closestVersion: { title: "Side 4, Pt. 4: Louder Than Words", url: "https://www.deezer.com/track/77" },
      id: "s10",
      link: { artist: "Pink Floyd", coverUrl: oceanCover, id: "l10", title: "Louder Than Words" },
      match: { confidence: "low", url: "https://www.deezer.com/track/77" },
      message: "best track of the album imo",
      sentAt: minutesAgo(45),
    },
    spec: "The shared recording is missing on Deezer, another Song of the same piece is there · hero keeps the shared title and artist · “≈ On Deezer: <Closest version title>” (text-secondary, up to two lines, then ellipsis) above the actions · “Open closest version” opens it, Listened goes on it · toggle · text link “Search”",
    state: "Closest version",
  },
  {
    share: {
      ...baseShare,
      closestVersion: {
        title: "Shine On You Crazy Diamond (Parts I-V) [Live at Knebworth 1990, 2019 Remix]",
        url: "https://www.deezer.com/track/78",
      },
      id: "s11",
      link: { artist: "Pink Floyd", coverUrl: oceanCover, id: "l11", title: "Shine On You Crazy Diamond" },
      match: { confidence: "low", url: "https://www.deezer.com/track/78" },
      message: null,
      sentAt: minutesAgo(90),
    },
    spec: "Stress: long Closest version title, wraps to two lines, then an ellipsis",
    state: "Closest version — long title",
  },
  {
    share: {
      ...baseShare,
      id: "s4",
      link: { artist: null, coverUrl: null, id: "l4", title: null },
      match: null,
      message: null,
    },
    spec: "as No Match, and title NULL · as Unknown · “Open in <shared service>”: opens original_url",
    state: "No Match, no metadata",
  },
  {
    share: {
      ...baseShare,
      id: "s5",
      link: null,
      match: null,
      message: null,
      originalUrl: "https://link.deezer.com/s/abc",
      sentAt: minutesAgo(0),
      sharedService: "deezer",
    },
    spec: "link_id NULL · placeholder thumb; “Deezer link”; “Loading song details…” · “Open”: opens original_url · toggle disabled",
    state: "Unresolved short link",
  },
  {
    share: { ...baseShare, id: "s6", link: { ...wishLink, artist: null, id: "l6", title: null } },
    spec: "title NULL · “Unknown song”; no artist line · per Match",
    state: "Unknown",
  },
  {
    share: { ...baseShare, id: "s7", link: { ...wishLink, coverUrl: null, id: "l7" } },
    spec: "cover_url NULL · placeholder thumb, no blur, fallback gradient-hero · per Match",
    state: "No cover",
  },
  {
    share: {
      ...baseShare,
      conversation: { kind: "group", name: "Les copains du dimanche soir à la campagne" },
      id: "s8",
      link: {
        ...wishLink,
        artist: "Godspeed You! Black Emperor, Thierry Amar, Efrim Menuck",
        id: "l8",
        title: "Sleep (Live at the Royal Festival Hall, London, 2022 Remaster)",
      },
      message:
        "ok this one is long but trust me, put headphones on and wait for the part around minute 9, it changes everything",
      senderName: "Maximilien-Alexandre",
    },
    spec: "stress: long title, artist, Contact, Conversation and message",
    state: "Normal — long text",
  },
  {
    share: { ...baseShare, conversation: { kind: "direct", name: "Eve" }, id: "s9", senderName: null },
    spec: "Sender: no name → Conversation name only, music-note avatar",
    state: "Normal — no Contact name",
  },
];

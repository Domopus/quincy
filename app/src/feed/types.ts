import type { MATCH_CONFIDENCES, SERVICES } from "./constants";

export type Service = (typeof SERVICES)[number];

export type MatchConfidence = (typeof MATCH_CONFIDENCES)[number];

/** A link's display metadata; every field may be NULL (ADR-0012). */
export interface LinkDetails {
  artist: string | null;
  coverUrl: string | null;
  id: string;
  title: string | null;
}

/** One Share as the Feed reads it: Share → link → Match → Listened (ADR-0012). */
export interface FeedShare {
  /**
   * Another Song of the same piece on the Preferred service, opened when the shared recording is missing.
   * ? Provisional: how it is stored is open (docs/research/matching.md, product decision 2).
   */
  closestVersion: { title: string; url: string } | null;
  conversation: { kind: "direct" | "group"; name: string | null };
  id: string;
  isListened: boolean;
  /** NULL while a short link is unresolved. */
  link: LinkDetails | null;
  /** The Match to the Preferred service; NULL when not attempted yet. */
  match: { confidence: MatchConfidence; url: string } | null;
  message: string | null;
  originalUrl: string;
  /** The Contact's name; NULL until known. */
  senderName: string | null;
  sentAt: Date;
  sharedService: Service;
}

/** What a FeedCard shows (DESIGN.md "Card states"). */
export interface CardView {
  /** NULL hides the artist line. */
  artist: string | null;
  /** The line above the actions, NULL when the card opens the shared Song itself. */
  closestNote: string | null;
  coverUrl: string | null;
  isListened: boolean;
  primary: { href: string; label: string };
  /** A text link beside the buttons, e.g. a search when a Closest version is offered. */
  secondary: { href: string; label: string } | null;
  title: string;
  /** `widestLabel` sizes the button, so a tap never reflows the actions row. */
  toggle: { isDisabled: boolean; label: string; widestLabel: string };
}

/** The Feed's three filters (DESIGN.md "Filter row"). */
export type FeedFilter = "notListened" | "listened" | "all";

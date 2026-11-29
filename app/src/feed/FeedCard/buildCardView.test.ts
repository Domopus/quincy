import { describe, expect, it } from "vitest";
import type { FeedShare, LinkDetails } from "../types";
import { buildCardView } from "./buildCardView";

const baseLink: LinkDetails = { artist: "Pink Floyd", coverUrl: "cover.jpg", id: "l1", title: "Louder Than Words" };

const baseShare: FeedShare = {
  closestVersion: null,
  conversation: { kind: "group", name: "Running club" },
  id: "s1",
  link: baseLink,
  isListened: false,
  match: { confidence: "high", url: "https://www.deezer.com/track/1" },
  message: null,
  originalUrl: "https://open.spotify.com/track/abc",
  senderName: "Eve",
  sentAt: new Date("2026-11-24T10:00:00"),
  sharedService: "spotify",
};

const view = (overrides: Partial<FeedShare>) =>
  buildCardView({ preferred: "deezer", share: { ...baseShare, ...overrides } });

describe("buildCardView", () => {
  it("opens the matched link when the Match is high", () => {
    expect(view({}).primary).toEqual({ href: "https://www.deezer.com/track/1", label: "Open in Deezer" });
  });

  it("opens the shared link when it is already on the Preferred service, whatever the Match", () => {
    const shared = view({ match: null, originalUrl: "https://www.deezer.com/track/9", sharedService: "deezer" });
    expect(shared.primary).toEqual({ href: "https://www.deezer.com/track/9", label: "Open in Deezer" });
  });

  it.each(["none", "low"] as const)("searches the Preferred service when the Match is %s", (confidence) => {
    const primary = view({ match: { confidence, url: "x" } }).primary;
    expect(primary.label).toBe("Search on Deezer");
    expect(primary.href).toBe("https://www.deezer.com/search/Louder%20Than%20Words%20Pink%20Floyd");
  });

  it("offers the Closest version, with a search, when the Match is not the same Song", () => {
    const card = view({
      closestVersion: { title: "Side 4, Pt. 4: Louder Than Words", url: "https://www.deezer.com/track/77" },
      match: { confidence: "low", url: "https://www.deezer.com/track/77" },
    });
    expect(card.primary).toEqual({ href: "https://www.deezer.com/track/77", label: "Open closest version" });
    expect(card.secondary?.href).toBe("https://www.deezer.com/search/Louder%20Than%20Words%20Pink%20Floyd");
    expect(card.title).toBe("Louder Than Words");
  });

  it("ignores a Closest version when the same Song is on the Preferred service", () => {
    const card = view({ closestVersion: { title: "Other take", url: "https://www.deezer.com/track/77" } });
    expect(card.primary.href).toBe("https://www.deezer.com/track/1");
    expect(card.closestNote).toBeNull();
  });

  it("opens the shared service when there is no Match and no title to search", () => {
    const card = view({ link: { ...baseLink, title: null }, match: null });
    expect(card.primary).toEqual({ href: baseShare.originalUrl, label: "Open in Spotify" });
    expect(card.title).toBe("Unknown song");
    expect(card.artist).toBeNull();
  });

  it("disables the Listened toggle on an unresolved short link", () => {
    const card = view({ link: null, sharedService: "deezer" });
    expect(card.title).toBe("Deezer link");
    expect(card.toggle.isDisabled).toBe(true);
    expect(card.primary).toEqual({ href: baseShare.originalUrl, label: "Open" });
  });
});

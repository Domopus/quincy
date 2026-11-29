import { describe, expect, it } from "vitest";
import type { FeedShare } from "../types";
import { buildSenderLine } from "./buildSenderLine";

const share = (overrides: Partial<FeedShare>): FeedShare => ({
  closestVersion: null,
  conversation: { kind: "group", name: "Running club" },
  id: "s1",
  link: null,
  isListened: false,
  match: null,
  message: null,
  originalUrl: "https://deezer.page.link/x",
  senderName: "Eve",
  sentAt: new Date("2026-11-24T10:00:00"),
  sharedService: "deezer",
  ...overrides,
});

describe("buildSenderLine", () => {
  it("shows the Contact and the group", () => {
    expect(buildSenderLine(share({}))).toEqual({ conversation: "Running club", name: "Eve" });
  });

  it("shows only the Contact in a direct Conversation", () => {
    const line = buildSenderLine(share({ conversation: { kind: "direct", name: "Eve" } }));
    expect(line).toEqual({ conversation: null, name: "Eve" });
  });

  it("falls back to the Conversation when the Contact has no name", () => {
    expect(buildSenderLine(share({ senderName: null }))).toEqual({ conversation: "Running club", name: null });
  });

  it.each([
    ["group", "WhatsApp group"],
    ["direct", "WhatsApp chat"],
  ] as const)("names an unnamed %s Conversation", (kind, expected) => {
    const line = buildSenderLine(share({ conversation: { kind, name: null }, senderName: null }));
    expect(line.conversation).toBe(expected);
  });
});

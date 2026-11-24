import { describe, expect, it } from "vitest";
import { formatRelativeTime } from "./formatRelativeTime";

const now = new Date("2026-11-24T10:00:00");
const ago = (minutes: number) => formatRelativeTime({ now, sentAt: new Date(now.getTime() - minutes * 60_000) });

describe("formatRelativeTime", () => {
  it.each([
    [0, "Just now"],
    [5, "5m ago"],
    [59, "59m ago"],
    [60, "1h ago"],
    [600, "10h ago"],
    // 10:00 today minus 601 min is 23:59 yesterday: calendar days, not 24 h windows.
    [601, "Yesterday"],
    [600 + 24 * 60, "Yesterday"],
    [601 + 24 * 60, "22 Nov"],
  ])("%i minutes ago → %s", (minutes, expected) => {
    expect(ago(minutes)).toBe(expected);
  });
});

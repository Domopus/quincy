const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;

interface FormatRelativeTimeParams {
  now: Date;
  sentAt: Date;
}

/** "Just now", "5m ago", "2h ago", "Yesterday", then "12 Nov" (DESIGN.md FeedCard). */
export const formatRelativeTime = ({ now, sentAt }: FormatRelativeTimeParams): string => {
  const minutes = Math.floor((now.getTime() - sentAt.getTime()) / MINUTE_MS);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (sentAt >= startOfToday) return `${Math.floor(minutes / 60)}h ago`;
  if (sentAt.getTime() >= startOfToday.getTime() - DAY_MS) return "Yesterday";

  return sentAt.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

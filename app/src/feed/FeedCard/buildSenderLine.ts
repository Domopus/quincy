import type { FeedShare } from "../types";

interface SenderLine {
  conversation: string | null;
  /** NULL shows the generic avatar. */
  name: string | null;
}

/** The sender row's text (DESIGN.md "Sender"). */
export const buildSenderLine = (share: FeedShare): SenderLine => {
  const conversation =
    share.conversation.name ??
    (share.conversation.kind === "group" ? "WhatsApp group" : "WhatsApp chat");

  if (share.senderName === null) return { conversation, name: null };
  // A direct Conversation is named after its Contact: showing both repeats it.
  if (share.conversation.kind === "direct") return { conversation: null, name: share.senderName };
  return { conversation, name: share.senderName };
};

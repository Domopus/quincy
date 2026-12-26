# whatsmeow delivery facts (researched 2026-10-25, whatsmeow HEAD `b2b1e71`)

- A handler registered with `AddEventHandlerWithSuccessStatus` that returns `false` stops whatsmeow sending the delivery receipt. The server keeps an unreceipted message and resends it on reconnect. WhatsApp keeps undelivered messages encrypted for up to 30 days (privacy policy).
- Catch: a resent message can't be decrypted twice (the Signal session has moved on), so it is silently dropped. whatsmeow's fix, `EnableDecryptedEventBuffer`, stores the plaintext on disk until the handler succeeds. Its `store.EventBuffer` interface can be replaced (e.g. encrypted).
- A blocked handler stalls all later events; after ~5 min whatsmeow continues in the background and ordering is lost. On failure: return `false` fast and reconnect, don't block. A panicking handler counts as success, so recover inside it.
- Message ID (`Info.ID`) is stable across resends; dedupe in Rust on (chat, ID). The sender may appear as a LID or a phone JID.
- Re-pairing triggers a history sync (`events.HistorySync`) with full messages incl. text/URLs; how far back is the phone's choice.
- Link preview fields on `ExtendedTextMessage`: `matchedText`, `title`, `description`, `JPEGThumbnail`, and `musicMetadata` (`author`, `title`, `songID`…; when it's filled is unverified). `canonicalURL` was removed.

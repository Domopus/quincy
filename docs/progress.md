# Progress

> Only: where we are, next steps, what blocks them, links that say when to read them. Anything else goes in its own file. Rewrite, don't append.

## Where we are (2026-12-28)

- **Visual identity:** chosen and applied on 2026-12-28 (`DESIGN.md` "Identity", `decisions/2026-12-28-1910-identity-raccord.md`): tokens, font, mark, web manifest and icons. Two defaults wait for the User's word, marked "Assumed" in `DESIGN.md`: the corner radii and the neutral Inbox Zero glow. Not seen on the Pixel 7a since.
- **Feed screen:** the components and card states are drawn in the gallery on fake data; the screen isn't connected to anything. Of the 8 decisions of the 2026-11-30 review, 1, 2 and 4 are settled; 3, 5, 6, 7 and 8 are pending. The review marks which of its 18 fixes are done.
- **Server and bridge:** the message webhook and the WhatsApp bridge ran spike A; the account and catalogue tables have their migrations. There is no Feed or Listened endpoint yet.

## Next steps

1. **Decision 3, the error copy,** drawn in the chosen identity. Before it, read `reviews/2026-11-30-feed-decisions-review.md`. Recommendation: B (B1 with the shortened B2).
2. **Decisions 5 to 8, then the review's fixes, the new tokens and the full screen in the gallery.** At 200 % text nothing clips any more (the hero grows, 2026-12-28), but the avatar and the button icons keep their size, so the initial leaves its disc: size them with the text. For decision 7, "Search" sits alone on its line on a Closest version card, unless "Not saved yet" shows. The provisional tokens are marked in `app/src/tokens.css`.
3. **Connect the Feed.** Before it, read the review's "Upstream" section, decision 4's build notes, and gap 1 "Sender name" in `feed-screen.md`: the endpoints, the Contact's name in the webhook, and a server address the phone can reach.

## What blocks them

- How a Closest version is stored is open: settle it before step 3 (`research/matching.md`, product decision 2).

## Read when needed

- Before drawing or comparing a UI decision: `feed-screen.md`, "How we work on decisions".
- Before touching the matcher or the catalogue: `research/matching.md` and `research/spikes.md`.
- Before using a streaming service: `research/streaming-apis.md`.
- Before touching the bridge: `research/whatsmeow.md` and `research/spikes.md`.
- Before designing Plugins or their cards: `product.md` "Direction" and `reviews/2026-12-27-0946-prior-art-plugin-feed.md`.
- Deferred work: `later.md`.

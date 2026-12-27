# Progress

> Only: where we are, next steps, what blocks them, links that say when to read them. Anything else goes in its own file. Rewrite, don't append.

## Where we are (2026-12-27)

- **Visual identity:** four directions are on the Board (A "Correspondance", B "Veilleuse", C "Signalétique", D "Raccord"), each with its mark, icon and gates (skill `visual-identity`, steps 1 to 5). D is chosen, seen on the phone (2026-12-27), except its wordmark, still open. The Feed screen's remaining work waits for step 7.
- **Feed screen:** the components and card states are drawn in the gallery on fake data; the screen isn't connected to anything. Of the 8 decisions of the 2026-11-30 review, 1, 2 and 4 are settled; 3, 5, 6, 7 and 8 are pending. The review marks which of its 18 fixes are done.
- **Server and bridge:** the message webhook and the WhatsApp bridge ran spike A; the account and catalogue tables have their migrations. There is no Feed or Listened endpoint yet.

## Next steps

1. **Settle D "Raccord"'s wordmark (step 6).** Before it, read `visual-identity.md`, "Brief completed".
   - Done: D seen on `app/phone.html` (one screen per sideways swipe), sky chosen over Ambre, slashed zeros kept (`visual-identity.md`, "Step 6"). The Wi-Fi server was closed on 2026-12-27; opening it again needs a new yes.
   - Left: the wordmark (the user believes a better one exists; plan in `later.md`, "Improve the design skills").
   - The Board on the Mac: `mise run gallery`, then `http://localhost:5173/board.html`, "Identity · directions". The covers need the network.
2. **Apply the choice (step 7).** `DESIGN.md` and a record in `decisions/` with the rejected directions, tokens, fonts, web manifest and icons, `theme-color`; the losing directions leave the Board. Settle with it: type sizes under Android's minimum, the hero artist's and time's contrast (a darker scrim), the shape tokens, chip and tab selection shown by colour alone, the fallback for `✓` and `≈`, and the music note of the empty states. `DESIGN.md` line 3 still points to `progress.md` "Frontend": make it `docs/feed-screen.md`.
3. **Decision 3, the error copy,** drawn in the chosen identity. Before it, read `reviews/2026-11-30-feed-decisions-review.md`. Recommendation: B (B1 with the shortened B2).
4. **Decisions 5 to 8, then the review's fixes, the new tokens and the full screen in the gallery.** Fix first: at 200 % text, check the cards again (`visual-identity.md`, "shared bug": the shrinking is fixed, the hero's fixed height isn't). For decision 7, "Search" sits alone on its line on a Closest version card, unless "Not saved yet" shows. The provisional tokens are marked in `app/src/tokens.css`.
5. **Connect the Feed.** Before it, read the review's "Upstream" section, decision 4's build notes, and gap 1 "Sender name" in `feed-screen.md`: the endpoints, the Contact's name in the webhook, and a server address the phone can reach.

## What blocks them

- Step 1 waits for the wordmark.
- How a Closest version is stored is open: settle it before step 5 (`research/matching.md`, product decision 2).

## Read when needed

- Before drawing or comparing a UI decision: `feed-screen.md`, "How we work on decisions".
- Before touching the matcher or the catalogue: `research/matching.md` and `research/spikes.md`.
- Before using a streaming service: `research/streaming-apis.md`.
- Before touching the bridge: `research/whatsmeow.md` and `research/spikes.md`.
- Before designing Plugins or their cards: `product.md` "Direction" and `reviews/2026-12-27-0946-prior-art-plugin-feed.md`.
- Deferred work: `later.md`.

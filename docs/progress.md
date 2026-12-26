# Progress

> Only: where we are, next steps, what blocks them, links that say when to read them. Anything else goes in its own file. Rewrite, don't append.

## Where we are (2026-12-26)

- **Visual identity:** steps 1 to 5 of the skill `visual-identity` are done. Three directions (A "Correspondance", B "Veilleuse", C "Signalétique") are drawn on the Board and went through the gates. None is chosen. The Feed screen's remaining work waits for this choice.
- **Feed screen:** the components and card states are drawn in the gallery on fake data; the screen isn't connected to anything. Of the 8 decisions of the 2026-11-30 review, 1, 2 and 4 are settled; 3, 5, 6, 7 and 8 are pending. The review marks which of its 18 fixes are done.
- **Server and bridge:** the message webhook and the WhatsApp bridge ran spike A; the account and catalogue tables have their migrations. There is no Feed or Listened endpoint yet.

## Next steps

1. **Choose the visual direction (step 6).** Before it, read `visual-identity.md`. Present A, B and C equally, with their gates and weaknesses; recommendation: A, or B to stay dark. The user chooses, then looks at it on the Pixel 7a. C's mark failed (user's verdict), but its palette and type can pair with another mark; a mix is rebuilt and checked as its own direction.
   - To see it: `mise run gallery`, then `http://localhost:5173/board.html`, "Identity · directions". The covers need the network.
   - On the phone: Vite listens on localhost only, so start it with `npm run dev -- --host` in `app/` and open the Mac's address on the same Wi-Fi (assumed, not tried).
2. **Apply the choice (step 7).** `DESIGN.md` and an ADR with the rejected directions, tokens, fonts, web manifest and icons, `theme-color`; the losing directions leave the Board. If A wins, the dark-only rule in `DESIGN.md` "Colour" is reversed. Settle with it: the shape tokens, the hero time's contrast, chip and tab selection shown by colour alone, and the music note of the empty states. `DESIGN.md` line 3 still points to `progress.md` "Frontend": make it `docs/feed-screen.md`.
3. **Decision 3, the error copy,** drawn in the chosen identity. Before it, read `reviews/2026-11-30-feed-decisions-review.md`. Recommendation: B (B1 with the shortened B2).
4. **Decisions 5 to 8, then the review's fixes, the new tokens and the full screen in the gallery.** For decision 7, "Search" sits alone on its line on a Closest version card, unless "Not saved yet" shows. The provisional tokens are marked in `app/src/tokens.css`.
5. **Connect the Feed.** Before it, read the review's "Upstream" section, decision 4's build notes, and gap 1 "Sender name" in `feed-screen.md`: the endpoints, the Contact's name in the webhook, and a server address the phone can reach.

## What blocks them

- Step 1 waits for the user's choice; nothing technical blocks it.
- How a Closest version is stored is open: settle it before step 5 (`research/matching.md`, product decision 2).

## Read when needed

- Before drawing or comparing a UI decision: `feed-screen.md`, "How we work on decisions".
- Before touching the matcher or the catalogue: `research/matching.md` and `research/spikes.md`.
- Before using a streaming service: `research/streaming-apis.md`.
- Before touching the bridge: `research/whatsmeow.md` and `research/spikes.md`.
- Deferred work: `later.md`.

# Feed decisions review (2026-11-30)

Three subagents challenged the 15 design decisions taken on 2026-11-29 and 2026-11-30 (Closest version, palette "Ambre", dark only, the Feed state tree and states). Each took one lens: consistency with the docs, UX and accessibility, technical feasibility. Every finding below was checked against the code or recomputed before being kept. Opinion, not decisions: decisions go to `DESIGN.md` once the user settles them.

Decision brief for the user (best practices, edge cases, product fit, upstream needs, proposal per decision): https://claude.ai/artifact/PzQUFSomBkE9aUtsC4kSAu

Correction to the review prompts: they assumed an iPhone. The developer's phone runs GrapheneOS (Android, Chromium-based browser), so iOS-only risks are secondary for the prototype.

Rejected finding: branching the error copy on `navigator.onLine` (MDN calls it unreliable: a LAN without internet counts as online). One neutral message is kept instead (decision 3).

## Fixes that need no decision (to apply)

Docs left stale by the decisions:
1. The state tree (`DESIGN.md` "Feed states") still says "Reconnect WhatsApp banner": rename it "WhatsApp disconnected bar". `product.md` "Easy setup" still promises a push notification and a Reconnect flow: scope that to "when friends join"; the prototype shows the informative bar.
2. `progress.md` "Closest version" entry still quotes violet-era ratios (7.46:1, "`text-muted` fails at 11px"): with Ambre, `text-secondary` 7.96:1 and `text-muted` 4.70:1 on the card.
3. (Done 2026-12-28, with the identity's values: `#191c1f` and `#111315`.) `theme-color` in `app/index.html` and `app/gallery.html` is still `#08061a`: use `#18181b` (`surface-bar`, which the top bar touches), not `bg-app`. Add an inline `html { background: #0b0b0c }` against a white flash.

Spec logic:
4. New Shares go to their `sent_at` position, not "above": catch-up and history sync deliver old messages late (ADR-0012 sorts on `sent_at`). Keep the scroll anchored on the card being read. No anchoring at scroll offset 0, by spec: at the top, new cards push the list down; say so.
5. "Reloads" in "a card that leaves its filter stays in place" means a page reload or cold start only. A background refetch keeps the visible set of cards (freeze the visible Share ids until the filter is chosen again; update cards in place; insert new ones).
6. A pending Listened change overrides fetched data until the server confirms it. One request in flight per link; send again if the wanted state changed meanwhile; apply to each Feed response every change that was pending at any moment since its request started, even if confirmed meanwhile (reworded 2026-12-26: "ignore a Feed response that started before the latest local change" failed at start, where a replayed change dates from an earlier session).
7. Listened belongs to a link, not a Share (glossary, ADR-0012), but the code keys it on the Share (`FeedShare.isListened`, `onToggleListened(share.id)`). Two Shares of the same Song change together, and the count follows.
8. The Listened card-state row is a modifier ("per state"), not a fixed "Open in Deezer". List which actions mark Listened ("Open in …", "Open closest version"; not "Search …"). The code's primary link doesn't mark Listened yet.
9. The tree's "Card action" dimension is per card, not per screen: say "any card".
10. Skeletons: once shown, keep them at least 400 ms (no flash at ~420 ms). Hide the filter row while loading, or accept the jump on First Run. "Try again" shows a busy state ("Trying…"), keeps the EmptyState, keeps focus on failure, moves focus to the Feed on success. The error EmptyState also retries on its own, on the bar's schedule.
11. The bar wraps and grows, never an ellipsis (the WhatsApp line is ~400 px at 11 px). Time uses the card's format: "Yesterday 14:32".
12. One always-mounted, Feed-level live region announces bars, "1 change not saved yet", new songs and "All caught up." Card notes are visual only. Skeletons: `aria-hidden`, list `aria-busy`, a hidden "Loading songs". Chips: `aria-pressed` (fills differ only 1.18:1); the count reads ", 4 not listened".
13. One refresh scheduler with an in-flight guard: `visibilitychange` (to visible) and `pageshow` (`persisted`) are one "resume" signal; overdue retry timers, the 30-minute refetch and resume must not fire three fetches. Fetch timeout ~8 s with an AbortController; `online` is only an extra retry trigger.
14. The WhatsApp bar learns that pairing succeeded on the next refetch: refetch the bridge status on every resume, not only after 30 minutes.

Code and accessibility:
15. Ghost button text (`text-muted` on `ghost-fill`) is 4.17:1 even on a normal card: use `text-secondary` (7.04:1). `FeedCard.css` ghost rule.
16. (Done 2026-12-05, plus a fixed-width toggle so a tap doesn't reflow the row.) The actions row has no `flex-wrap`: a Closest version card already overflows at 390 px. Add it; the text link takes its own line.
17. Hero title, artist and time clamp to 2 lines in `FeedCard.css` (`.feed-card__title, .feed-card__artist, .feed-card__time`); `DESIGN.md` says one line each with an ellipsis. Set `line-clamp: 1`.
18. (Partly done, checked 2026-12-26: the bars use the safe areas; no `:focus-visible` ring, pressed state or z-index scale in the CSS yet; the rest not checked.) Tokens missing from the proposed list: `env(safe-area-inset-top/bottom)` for the bars, a z-index scale, a `:focus-visible` ring, pressed and disabled button states, the wordmark's spec, the Inbox Zero glow's size and position. Chips ~28 px tall: grow the hit area towards 44 with a pseudo-element.

## Decisions for the user (pending)

Brief and proposals in the artifact above. Recommendations:
1. (Settled 2026-12-05: proposal kept, thumb and glow dimmed separately; `DESIGN.md` "Listened".) **Showing a Listened card.** Whole-card opacity 0.6 fails AA on an interactive card ("Mark as not listened" 2.28:1, primary 4.25:1). Proposal: dim only the cover (thumb and blur at 50 %, desaturated, neutral hero gradient), a small check on the thumb; text and buttons keep full tokens.
2. (Placement settled 2026-12-05: after the toggle in the actions row, sharing the line with "Search"; the "stays in the list" half was rejected with decision 4.) **Where "Not saved yet" goes.** In the hero time line it is 3.7:1 on the fallback, ~2:1 on a light cover, and far from the toggle. Proposal: a line under the actions, clock icon + "Not saved yet" in `text-secondary`, outside any dimming; a pending card stays in the list even when the filter is chosen again.
3. **Error copy.** "Check your connection" misleads when the server (the developer's Mac, often asleep) is down. Proposal: unreachable (no answer in 8 s, or network down): "Can't reach Quincy" / "Your phone or the Quincy server is offline. Quincy keeps trying."; server error (it answers with an error): "Something went wrong on Quincy's side" / "Try again in a moment.".
4. (Settled 2026-12-26 after a challenge: the queue is kept, without `keepalive`; a pending card follows the filter like any other; `DESIGN.md` "Listened changes are optimistic". To build:
   - One `localStorage` key per link, written in the click handler before the link opens. Read it again before each send; on success, delete it only if it still holds the state that was sent.
   - `PUT` is insert-or-ignore, `DELETE` succeeds with or without a row. Drop the key and refetch the Feed only when the API itself answers "unknown link"; retry every other error.
   - `keepalive` dropped: the queue already covers a killed tab, and a request that outlives its page can land after a newer choice. Reconsider with a second device or User.
   - The queue belongs to one origin (scheme, host, port): choose the phone's address before real use. Clear site data when the dev database is reset, since link IDs restart.
   - Untested on the phone: does the write reach the disk before Android kills the browser? Chromium commits after up to 5 s and asks for a flush on pause, with no guarantee. Test: a throwaway page writes a key on click and opens Deezer; swipe the browser away; is the key there?)
   **Persisting pending changes.** "In memory only" loses them exactly after "Open in Deezer", when the OS may kill the backgrounded tab. Proposal: a small queue (link → wanted state) in `localStorage`, replayed at start and on resume; send at tap with `fetch(..., { keepalive: true })`; `PUT`/`DELETE /listened/{link_id}`, idempotent.
5. **Inbox Zero after the last mark.** With cards staying in place, Inbox Zero needs re-tapping the active chip. Proposal: a line "All caught up." under the stayed cards as soon as the count reaches 0; full Inbox Zero on the next filter entry.
6. **Sticky header.** Proposal: top bar, filter row and status bar in one sticky block, bottom nav fixed, no motion; at large text sizes the header scrolls with the list if taller than a third of the screen.
7. **"Search" and the Closest version note.** Proposal: "Search on Deezer"; the note wraps with no clamp (new fact: 200 % text, which the 2-line decision didn't check); when the two titles are equal, add both durations ("· 6:36 (shared 4:22)").
8. **Closest version listened, then the exact recording reaches Deezer.** The card turns Normal and Not listened again. Proposal: keep the rule (Listened on the link opened, ADR-0011) and write it down; the card says why it came back ("Now on Deezer: the version Eve shared").

## Upstream, across decisions

- No Feed or Listened endpoint exists (`server/openapi.json` has only `/internal/messages`). The Feed response needs, per Share, the link that receives Listened (`listenLinkId`), both durations, the Closest version's link id; plus `PUT`/`DELETE /listened/{link_id}` and the WhatsApp status.
- The server binds `127.0.0.1`: the phone can't reach it. Open it to the LAN or Tailscale (ADR-0013), with CORS.
- Nothing reports a WhatsApp logout to the server yet (the bridge only exits on `ErrLoggedOut`), and a stopped or crashed bridge, more common, would show no bar. Needs a connection-state event in the shared webhook format (ADR-0009) and a heartbeat (`last_seen_at`).
- Test on the developer's phone (GrapheneOS): scroll anchoring, resume detection, background tab kills, opening Deezer from the installed app.

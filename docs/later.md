# Later

Deferred work, and questions that block nothing yet. Each entry says what brings it back.

## Before friends join

- **Code pairing** fails on GrapheneOS; retest as a second linked device (`research/spikes.md`, "Paired 2026-11-14").
- **Bridge shortcuts** to revisit: encrypted event buffer, the User's own messages, command API (`research/spikes.md`, spike A's list).
- **Server or phone** for the WhatsApp session: review with spike A's catch-up numbers (ADR-0002).
- **Sign webhook bodies** with HMAC, with authorization (`research/matching.md`, end of the schema review).

Review points still worth keeping in mind: the whatsmeow session store is the asset to protect; WhatsApp-side ban risk deserves a plain warning at pairing; ADR-0003's rejection reason is stale. Corrections to the review: a search-link-only Spotify output shrinks the expiry section but doesn't remove it (Spotify `source` rows remain); "derived identity" also needs Listened and Shares rekeyed, since both use `item_id`.

## When its subject starts

- **Pairing onboarding.** **History sync at pairing** (raised 2026-11-10 by the external review). Ingest the Shares from WhatsApp's history sync so the Feed is full on day one? If yes, how far back. `product.md` onboarding assumes it. Spike A gives the facts.
- **Settings.** Open product question (raised 2026-12-06, not identity work): the top bar has no menu button, as specified (navigation is the bottom nav; the prototype has nothing for a menu to open). When settings arrive (`product.md` "Later", Feed display settings), choose between an icon right of the top bar and a place in Profile.
- **Messenger bridge: mautrix bridgev2 connector route** (raised 2026-11-01, decide when Messenger starts). mautrix-go's bridgev2 splits network connectors (WhatsApp, Messenger via `mautrix-meta`, Signal, Telegram…) from the Matrix connector; Beeper already runs a Matrix connector with no homeserver for its local bridges. A Quincy connector could run mautrix's maintained network connectors and emit the ADR-0009 webhook, giving new sources almost for free. Check first: size of the Matrix-side interface; whether bridgev2's database stores message text (privacy promise); licence (bridge repos believed AGPL-3.0, mautrix-go and whatsmeow MPL-2.0, unverified). Keep plain whatsmeow for the WhatsApp prototype.
- **A User prefers Spotify.** Expiry of Spotify Content: `research/matching.md`, "Spotify link expiry".

- **Plugin security** (raised 2026-12-27; the user deferred it past the prototype). A stranger's Plugin that reads messages can leak them, and a received message can hijack its prompt; showing the prompt and the accesses isn't enough. Comes back before anyone but the developer writes a Plugin (`product.md` "Direction").

## When there is time

**Later, product-discovery skill** (raised 2026-11-22): a separate `/skill-scout` run mining `wondelai/skills` `lean-ux` (hypotheses, small experiments, outcomes; ties to `product.md` "Prototype success") and `hooked-ux` (trigger, action, variable reward, investment; fits Share → open → discovery → Listened). Guardrail if used: the habit serves the User, never time in app (no dark patterns). Both are vetted in the design-skill run.

- **Clock anomaly** of 2026-11-18 (`sent_at` about 50 min after `received_at`): not investigated; look again if the Feed's order seems wrong (`research/spikes.md`).

- **2026-12-28 · The turning Q as a loader** (the User's idea, 2026-12-27; one turn in 1.4 s, a fade under reduced motion, drawing in `reviews/2026-12-27-1348-mark-sketches/a2-round-3.html`). The Feed's loading keeps its skeleton cards. When: a wait with no layout to preview is drawn, first candidates pull to refresh and waiting for a Chat connection.

- **Improve the skill `ui-design` with `skill-scout`** (user's idea, 2026-12-27; `visual-identity` was done that day, the redraw was finished on 2026-12-28). Comes back: before the next UI work.

## Working rule proposed (not yet added)

The external review advises against it: an edge-case tree with no stop makes the design grow faster than it closes. Its alternative: "an edge case earns a design rule only if it was seen in real data or the decision is hard to reverse; otherwise it goes to a Later list in one line."

Proposed to the user 2026-11-03 for `CLAUDE.md` (or global `~/.claude/rules/`): "Before proposing a design rule, run an edge-case tree: find edge cases, propose a fix for each, then find the fix's own edge cases, at least 3 levels deep. Stop a branch only when it converges, is negligible (say why), or needs a product decision. Launch agents for live API checks. Present the surviving rules and the decisions, never the first idea."

## Planned backend conventions (move to `server/CLAUDE.md` when it exists)

- A shared `CrudService` trait for entity services — speeds up building new modules.
- `utoipa` for OpenAPI/Swagger docs on every controller; the generated spec is also the source for the TypeScript client (ADR-0001).

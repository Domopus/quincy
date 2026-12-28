# Quincy

Mobile app that collects the songs friends share in chat apps (WhatsApp first) into one feed, with a button to open each song in your own streaming app.

## Read first

- `docs/progress.md` — where we are and the next step. Read at the start of every session.
- `GLOSSARY.md` — domain terms. Use these words, not synonyms.
- `docs/product.md` — product vision; read when a product question comes up.
- `docs/decisions/` — decisions and rejected alternatives; read the ones touching your task. New records are named `YYYY-MM-DD-HHMM-<slug>.md`; the numbered ones are older and keep their names.
- `docs/later.md` — deferred work, with what brings it back.
- `docs/research/` — facts on matching, spikes, streaming APIs and whatsmeow; read before touching the matcher, the catalogue or the bridge.
- `docs/feed-screen.md` — how the Feed screen was decided; read before UI decisions.
- `docs/visual-identity.md` — history of the identity: brief, directions, measurements. Read only to reopen it.
- `docs/identity-brief.md` — the brief the mark is drawn from: character, shelf, sizes. Read before drawing or changing the mark.
- `docs/reviews/` — dated reviews.
- `DESIGN.md` — tokens, components and screen states; read before UI work. UI work and any change to `DESIGN.md` go through the global skill `ui-design`; a project hook (`.claude/hooks/require-ui-design.sh`) blocks edits to `DESIGN.md` until the skill is loaded.

## Working rules

- Settle a decision → record it in the same turn: in an ADR if it's hard to reverse, surprising, and the result of a real trade-off; in `DESIGN.md` if it's about the UI; otherwise in its topic's file. A new term goes in the glossary. `progress.md` changes only if the next step changes.
- A doc changes in the same commit as the code it describes. When a decision is reversed, mark its ADR `Superseded` — never leave it stale.
- Don't re-propose a rejected alternative without new facts; the ADR says why it was rejected.

## Key decisions

- Plain-folder monorepo, no monorepo tool (ADR-0001).
- WhatsApp via whatsmeow in a thin Go bridge on the server; it POSTs every message to Rust by webhook and stores no Quincy data (ADR-0002).
- Rust server holds all logic; Go only for the bridge (ADR-0003).
- No streaming write APIs for the prototype: songs open in the user's app via links (ADR-0004).
- Cross-service song matching is our own code: ISRC first, then cleaned metadata + duration (ADR-0005).
- Catalogue: `links` (one per service ID) and `matches` between them; an Item is derived, never stored or merged (ADR-0012, supersedes part of ADR-0006).
- Identity is an email Account; chat sources are Chat connections attached to it; streaming is only a Preferred service, no login (ADR-0007).
- Spotify data never goes to another service; Spotify-link details come from the WhatsApp link preview (ADR-0008). Exception for the personal prototype: a shared Spotify link's title, artists and duration are read from its embed page, then the preview; one removable module (ADR-0014). The Web API is out: it needs a Premium app owner.
- Every chat source is a thin bridge sharing one webhook format (with `source`) and one command set (ADR-0009).
- One folder per deployable; specs beside their owner; all generated code committed; one Rust package until the Tauri core (ADR-0010).
- A Song Item is one recording (ISRC level), not the song in any version (ADR-0011).
- Installable web app first (React, TypeScript, Vite); Tauri wraps it later (ADR-0013).
- The code is the mock-up: new states are drawn in a gallery page in `app/` from `DESIGN.md` tokens; Figma only mirrors it, code → Figma (ADR-0015).
- Identity "Raccord": Atkinson Hyperlegible Next, graphite, one sky blue only for what the User decides, the mark A2 (ADR-2026-12-28-1910).
- Deferred on purpose for the prototype: authorization, token encryption, Tauri-specific features, Spotify Content expiry (until a Spotify User joins, ADR-0012). Not bugs.

## State of the code

Layout in ADR-0010: `server/` (Rust), `bridges/<source>/` (Go), `app/` (web app, ADR-0013). Commands:

- `mise install` — install Go, Rust, Node and sqlx-cli at the pinned versions.
- `mise run db` — start the dev Postgres (OrbStack or Docker).
- `mise run secrets` — create `.env` with random `BRIDGE_SECRET` and `SENDER_HASH_KEY`, once. Never commit it: a known hash key lets anyone recover senders by hashing every phone number.
- `mise run dev` — run the server on `127.0.0.1:8080`; migrations run at start.
- `mise run bridge` — run the WhatsApp bridge against the local server. First run pairs: it shows a QR code to scan, or pairs by code with `mise run bridge -- -pair 33612345678`. Device keys live in `~/Library/Application Support/Quincy/whatsapp.db` (folder `0700`), never in the repo.
- `mise run gen` — regenerate `server/openapi.json`, the sqlx offline cache (`server/.sqlx/`) and the bridge's Go client (`bridges/whatsapp/internal/quincyapi/`). Run after changing an endpoint or a query.
- `mise run gallery` — run the web app (`app/`) in dev; every card state is drawn at `http://localhost:5173/gallery.html` on fake data (ADR-0015).
- `mise run check` — server: fmt, clippy (`-D warnings`), tests; integration tests use `#[sqlx::test]` (one throwaway database per test). Bridge: gofmt, vet, tests. App: typecheck, tests. Generated specs and clients are committed and regenerated with `mise run gen`; never edit them by hand.

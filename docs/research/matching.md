# Matching, Item identity and schema

Decisions are in ADR-0011 and ADR-0012; this file holds the tests, the open edge cases and the closed merge draft. Moved from `progress.md` on 2026-12-26, text unchanged.

## Item identity and schema review (2026-11-14)

3. **Item identity decided 2026-11-14:** a Song Item is one recording (ADR-0011), derived from `links` and `matches`, never merged (ADR-0012). **WhatsApp session decided 2026-11-14:** on the server for the prototype (ADR-0002 "Server or phone"); reviewed before friends join, with spike A's catch-up numbers.
4. **Schema review of ADR-0012, 2026-11-14** (global skill `postgres-schema`; candidate DDL and 8 scenarios run on Postgres 18 in `docs/reviews/2026-11-14-schema-review/`). Holds: resent messages, blocked bad Matches, matcher retry, Feed read on indexes. Applied to ADR-0012: `shares.original_url` with `link_id` NULL until a short link is resolved; Feed sorted on `sent_at`; nullable display metadata. **Decisions still to take, one at a time** (recommendation in brackets):
   1. ~~Expired Spotify Content vs Listened~~ (scenario S7). Decided 2026-11-14: deferred until a User prefers Spotify, since only such a User makes Quincy search Spotify. Then the expiry goes on the Match, never deletes a referenced link, and an API-made Spotify link stores only its ID (ADR-0012). `expires_at` removed from `schema.sql`.
   2. ~~One metadata source per link instead of one per field.~~ Decided 2026-11-14: yes, `deezer_api` or `preview`; a Deezer API read replaces a preview's fields as a group, never the reverse (ADR-0012). MusicBrainz leaves the prototype, as the external review advised: ADR-0008's fallback step 2 is deferred (low coverage; all of spike A's Spotify links had a preview).
   3. ~~`matches.method` as `text` + `check`.~~ Decided 2026-11-14: yes, with only `isrc`, `metadata`, `manual`; `confidence` stays an enum (ADR-0012, ADR-0006 table marked superseded).
   4. ~~Copy `account_id` into `conversations` and `shares`.~~ Decided 2026-11-14: no copy; the Feed joins up to `chat_connections` (ADR-0012). Scenarios S1–S6 and S8 re-run on Postgres 18 in a throwaway database: all pass; the Feed plan sorts a User's Shares in memory, fine at this scale.
   All four decided. **Migrations written 2026-11-14** from `schema.sql` (skill `postgres-schema`): `server/migrations/20261114000002_accounts_and_conversations.sql` and `…000003_catalogue.sql`, checked on a throwaway database after `incoming_links`. Additive only; the running spike server applies them at its next `mise run dev`. `accounts` gains `email` (unique on `lower(email)`, ADR-0007); `incoming_links` stays until spike B. How a webhook finds its `chat_connections` row: decided 2026-11-14 (ADR-0009: Rust-issued `connection_id`, hashed own JID unique per source, logout keeps the row, unknown id → 404 and drop); migration `…000004_chat_connection_pairing.sql`. Later: sign webhook bodies with HMAC (WAHA, GOWA do), with authorization.

## Parked until the spikes (2026-11-14)

The sections below stay as written; reopen one only when a spike shows it matters.

### Item identity and merging (closed 2026-11-14)

Settled: a Song is one recording (ADR-0011), and identity is derived from `links` and `matches`, with no merges (ADR-0012). Merging is gone, so most of this section is history. Still useful: decisions 2 and 6, the source ranking findings, and edge-tree rules 1–3 and 9 (to adapt to links and matches).

**Approved by the user (merge rules, obsolete since ADR-0012 except the Spotify one):**
- Base (proposed 2026-10-25): the older Item survives; the absorbed Item's `source` rows take the match's `method`/`confidence`, so translation confidence stays honest; Shares and Listened move over (earliest Listened time kept); each merge is logged in `item_merges` for manual undo.
- 2026-11-03: the survivor's empty fields are filled from the absorbed Item (how overwrite works is still open, see source ranking).
- 2026-11-03: `low` matches become **merge candidates** for review, not merges.
- 2026-11-03: Spotify API data never fills Item fields and never feeds the matcher (makes ADR-0008 explicit; today we only keep IDs from Spotify).
- 2026-11-03, conditional: Beatles mono and its remaster are not merged (different ISRCs block an automatic merge). Confirmed by ADR-0011 (2026-11-14): they are two Items. How a `metadata` match (a Spotify link has no ISRC) avoids linking them is still open (edge-tree rule 1).

**Product decisions still to ask** (from the edge-case tree; recommendation in brackets):
1. ~~Is an Item a recording or a song in any version?~~ Decided 2026-11-14: a recording (ADR-0011).
2. ~~Exact recording missing on the User's service?~~ Decided 2026-11-22: open the Closest version, labelled "Closest version on Deezer", plus a search link. Real case from spike B: the Spotify single "Louder Than Words" (Pink Floyd) vs Deezer's album take "Side 4, Pt. 4: Louder Than Words", the same song with or without sound effects. Still to design: how a Closest version is stored, since a Match means the same Item (ADR-0012) and a Closest version is not.
3. ~~Does listening to one version mark the other as Listened?~~ No: follows from ADR-0011; Listened is on the link the User opened (ADR-0012).
4. ~~Who reviews merge candidates in the prototype?~~ Moot: no merges (ADR-0012). Was: [the developer via SQL; Users see duplicate cards meanwhile]
5. ~~Should a `high` `metadata` match merge automatically?~~ ADR-0012: a Match at `high` or above counts as the same Song; how version tags cap confidence is edge-tree rule 1. Was: [only if version tags agree and no ISRC conflicts; tightens the approved candidate rule]
6. Is region availability in scope? [one region for the prototype; store Deezer `available_countries`]

**Source ranking (open; tested live 2026-11-03 against Deezer and MusicBrainz).** Finding: one global ranking ("Deezer API > MusicBrainz > preview") is the wrong model; each source is best at a different field and every source failed somewhere.
- MusicBrainz (MB): core data CC0; ~1 req/s per IP (503 above), User-Agent required. Coverage by Deezer ISRC: FR chart tracks released 2025+: 14/23 (big singles missing months later, e.g. `FR9W12700093`, `FR59R2673925`); older chart tracks 7/7; albums released 2026-10-16..30: 9/10; niche tracks (maloya, kompa, cumbia…): 5/78. MB ISRCs are often imported from Spotify/Deezer (ISRCHunt, "Spotify ISRC submit"; possible ADR-0008 issue, unverified). Misattachments observed: recording `be4ce82b…` ("Help", 1983 compilation) holds 4 ISRCs incl. 2009 and 2015 remasters; `GBUM71505900`, `GBAYE0601465`, `QT4K42627327` each map to 2 MB recordings. MB puts remasters on one recording ("Come Together" `485bbe7f` holds `GBAYE0000944` and the 2009 `GBAYE0601690`); 2015/2019 mixes are separate.
- Per field: **ISRC** best from Deezer (label-supplied). **Duration** from the shared link's own row (same ISRC `FR59R2687617` is 201 s on Deezer 3940644351 and 198 s on 4278713452; Yo-Yo Ma BWV 1007 Deezer 146 s vs MB 151.5 s). **Title** from the shared link's service (Deezer keeps "(Remastered 2009)"; MB and Deezer's `og:title` drop it). **Artist**: Deezer `artist` gives only "Elton John" for Cold Heart 1457025872, MB gives "Elton John & Dua Lipa"; but MB writes 宇多田ヒカル where Deezer writes "Hikaru Utada", and uses U+2010 hyphens ("Yo‐Yo Ma"); Deezer `contributors` is better but needs dedupe (Billy Ray Cyrus Main+Featured on 699056192). **Cover** from the shared link's album (Deezer `/track/isrc:GBAYE0601690` returns the 1967–1970 compilation 116348128, not Abbey Road 116348452).
- Deezer preview (`og:` tags): short title, description "Artist - titre - 1969" (locale-dependent), 500px image; no duration, no ISRC.
- Clean/explicit/radio edit share a title: "Without Me" explicit 916424 (290 s), clean 73024205 (290 s), radio edit 1123203402 (260 s, no tag). Only ISRC or Deezer's explicit flag separate clean from explicit. Same ISRC `USAT21001785` is "Fuck You" (7303269) and "F**K You" (508632702).
- Deezer field search (`artist:"…" track:"…"`) returned nothing; plain `q=` worked. Odesli is not a field source (relays platforms, 10 req/min); useful as identity second opinion.
- **Recommended rule (adopted by ADR-0012, without merges):** keep display metadata on each `item_links` row with its source, not on the Item; a merge only moves rows, nothing is overwritten. Display picks per field: the User's Preferred-service row if ≥ `high` (ideally ISRC-level), else the anchoring row, else the first non-empty value. ISRCs are a set with sources; an MB-only ISRC never triggers a merge until Deezer `/track/isrc` confirms it. Disagreements are kept and flagged. A cover found by ISRC lookup stays on its row, never promoted to the Item. This would replace edge-tree rule 7 and most of the fill/overwrite questions.
- Still open from these tests: original and 2009 remaster are two Items (ADR-0011), even where MB puts them on one recording; ±3 s duration tolerance fails for classical and same-ISRC Deezer rows (try max(3 s, 3%)), and can't separate clean/explicit (previews carry neither ISRC nor flag); artist script mismatch needs MB aliases.
- Risks, worst first: the ADR-0008 MB fallback will often miss (6% niche, 61% recent chart); clean/explicit/radio edit merged when an Item is anchored only by a preview; MB ISRC misattachments causing wrong merges; preview data is built on the sender's phone and can be faked (`musicMetadata` fill unverified); artist script/typography mismatches.

**Rules that came out of the edge-case tree (2026-11-03, not yet approved; several assume Decision 1 = recording and lean on MusicBrainz). Rules 4–8 are closed by ADR-0012:**
1. Recording-level Items. Title cleaning (ADR-0005) strips version tags ("Remastered 2009", "Mono", "Live") only for the search query; a parsed `version_tag` is kept and compared when scoring. A tag on one side and none on the other caps confidence at `low`.
2. Identity rows (`source`, `isrc`, `manual`, or ≥ `high`) are unique on `(service, kind, external_id)` and used by lookup. `low` rows are pointers ("closest version"): not unique, never used by lookup.
3. Several rows per (Item, service), one `primary` (Deezer has several track IDs per ISRC: album, single, compilation). Opening order: the shared ID if it's on the User's service → primary → other available rows → closest version → search link.
4. Automatic merge only on: same ISRC, same ID, two ISRCs on one MusicBrainz recording, or `high` metadata with matching tags and no ISRC conflict. Everything else is a merge candidate (unordered pair, unique). A rejected pair is stored as `not_same`, which blocks merging and re-proposal.
5. Several ISRCs on one Item only from MusicBrainz-backed or manual merges, never from a matcher guess.
6. "Older" = smallest `created_at`, then smallest `id`. Absorbed Items keep a `merged_into` pointer; candidates, rejections and lookups follow it. A new ISRC queues a match job and never merges in the same step, so cascades end. Lock both Items per merge.
7. Fields come only from Deezer API, MusicBrainz or the preview. Each field records its source; overwrite only on a strictly better rank or a refresh of the primary row. Title/artist/duration/cover are filled as one group from one source. Covers reference their link row. A source whose row is gone drops to the lowest rank.
8. Undo: newest merge first; a field is restored only if it still holds the merge's value (`item_merges` stores old/new per field); Shares are reassigned by their `(service, external_id)`; Listened set after the merge is copied to both Items.
9. Removed or region-locked track: keep the Item and its old IDs, mark the row `gone`/`unavailable`, fall back per rule 3.

### Spotify link expiry (ADR-0006, ADR-0008)

Deferred 2026-11-14 until a User prefers Spotify; the lifecycle (expiry on the Match, re-check job, expired Match not served) is in ADR-0012. Still open for then: TTL length (Spotify gives none); what the User sees if the re-check finds a different ID or nothing (Listened stays on the old link, so the card turns Not listened).

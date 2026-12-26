# Streaming API facts (researched 2026-10-18)

Lookup (ISRC or search) and deep links need no user auth on any service. The binding limits are the terms of service, not missing features.

- **Spotify:** dev mode allows 5 authorised users, needs the owner to have Premium, and caps search at 10 results. Extended quota requires an organisation with 250k MAU. Plain `open.spotify.com` links work without the API.
- **Deezer:** public `GET /track/isrc:{ISRC}` needs no auth. Terms say non-commercial use only; commercial use needs a partnership.
- **Apple Music:** ISRC lookup and a universal `url` per song. Needs a US$99/yr developer token. The MusicKit clause forbids monetising access, e.g. ads around it.
- **Tidal:** v2 API has ISRC filter and Android/iOS deep links. Terms say non-commercial; production quota reportedly frozen (unverified).
- **YouTube Music:** no official API, only the YouTube Data API: search only, no ISRC, 100 searches/day. Stored data must be refreshed or deleted within 30 days.

Spotify terms (checked 2026-10-25, Developer Policy and Terms effective 2025-05-15):

- Policy §III: "Do not build an SDA that enables the transfer of data to another service", except a user's personal data or playlist metadata. Sending a Spotify track's title/artist to Deezer search is such a transfer.
- Precedent: on 2020-10-12 Spotify made SongShift remove Spotify → rival-service transfers; about ten days later it added the "user's personal data / playlist metadata" exception, so playlist moves are allowed again (Spotify-created playlists reportedly excluded, unverified). A reversed precedent, not a standing ban.
- Migration tools (checked 2026-11-03): Deezer's "Import my music" sends Users to TuneMyMusic, which uses the Spotify Web API with the User's own login (OAuth). Since Nov 2025 Spotify's own import also runs on TuneMyMusic. This fits the exception; Quincy's core flow (a Contact's song, Quincy's app token, another User) does not. Spotify is not an EU DMA gatekeeper. Sources: support.deezer.com article 360020762638, tunemymusic.com terms, techcrunch.com 2025-11-20, appleinsider.com 2020-10-12.
- oEmbed falls under the Developer Terms, the Widget Terms bar transfer "to another music service that competes with Spotify", and it returns only the title (no artist, no duration).
- The public track page's meta tags hold title, artist and duration, but automated reading is scraping, banned by Spotify's User Guidelines.
- ISRC: removed from dev-mode track objects in Feb 2026, restored in March 2026 (`external_ids` "[REVERTED]").
- No official Spotify statement on link converters; Odesli and Soundiiz still support Spotify, method unverified.

Deezer → Spotify direction (checked 2026-10-25):

- No Spotify clause bans looking up a Deezer song's ISRC in Spotify Search (`isrc:` filter still documented; `limit` max 10). Main risk is Policy §III "integrated with … content from another service", which Spotify has never defined.
- A stored Deezer ↔ Spotify ID mapping is likely "Spotify Content": Terms forbid storing it "indefinitely", so it would need a TTL / re-check. No retention period is given.
- App-only (client-credentials) access in development mode: the 5-user cap is tied to user tokens, so it likely doesn't apply, but a third party reports Spotify is phasing it out for metadata endpoints (unverified). Needs a live test.
- No-API fallback: `https://open.spotify.com/search/<artist title>` is a claimed Universal Link on iOS (verified in apple-app-site-association); Android untested.
- Deezer terms: nothing bans sending Deezer data to Spotify. Risks are the non-commercial clause (no "data or any other consideration"), no association with other brands, and "other purposes need approval".

Sources: official developer docs and terms for each service (Spotify policy and quota-modes, Deezer terms and FAQ, Apple DPLA §3.3, TIDAL OpenAPI spec, YouTube developer policies).

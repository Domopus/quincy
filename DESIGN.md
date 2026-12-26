# Design

Source (history): Figma file `xbD2AKVjev41Xr7IjNoe3s`, section "Feed" (97:97): Normal 86:2, Empty — First Run 97:2, Inbox Zero 97:21, extracted 2026-11-15. The file has no Figma variables: the token names below are ours, the values are Figma's. This file wins over Figma; new states are drawn in the `app/` gallery, and Figma only mirrors the code (ADR-0015). Gaps decided in `docs/progress.md` "Frontend". Terms follow `GLOSSARY.md`.

Mobile first, designed for the developer's phone, a Google Pixel 7a: 412×915 CSS px (decided 2026-12-05; was 390×844, an iPhone, which the prototype's only User doesn't use). Android draws the status bar and gesture bar; the gallery's Pixel frame draws them as estimates until measured on the phone. Dark theme only for the prototype.

Code: the tokens below are CSS variables in `app/src/tokens.css`, the only file with raw values. The gallery is `app/gallery.html` (`mise run gallery`): every card state on fake data, each beside its row from "Card states".

## Tokens

### Colour

Palette "Ambre" (decided 2026-11-29): amber accent on neutral graphite, replacing the violet one, whose gradient read as the default "AI-generated" look and whose indigo neutrals tinted every surface. No streaming service uses amber (Spotify green, Deezer violet, Apple Music and YouTube Music red), and dark text on it reaches 10:1. Contrast on `surface-card`: `text-secondary` 7.96:1, `text-muted` 4.70:1.

Dark only: no light mode for the prototype (decided 2026-11-29). Its only User doesn't want one, and it would double every contrast and screenshot check. Every colour goes through a token, so a light mode stays possible when friends join.

| Token | Value | Use |
|---|---|---|
| `bg-app` | `#0b0b0c` | screen background |
| `surface-bar` | `#18181b` | top bar, bottom nav |
| `border-bar` | `#2a2a2e` | 1px border of the bars |
| `surface-card` | `rgba(23,23,26,0.86)` | card body |
| `text-primary` | `#f2f2f3` | titles, wordmark |
| `text-secondary` | `#ababb2` | sender name, empty-state body |
| `text-muted` | `#818189` | Conversation name, message, ghost button, inactive tab |
| `accent-start` | `#ffb020` | gradient start, active tab, active filter |
| `accent-end` | `#ffd25e` | gradient end |
| `on-accent` | `#1a1204` | text and icons on the accent gradient (dark: white on amber fails contrast) |
| `ghost-fill` | `rgba(255,255,255,0.05)` | ghost button |
| `ghost-border` | `rgba(255,255,255,0.08)` | ghost button border, inset top highlights |

Derived: `text-primary` at 70% (artist line) and 40% (time); `accent-start` at 15% (chip fill), 40% (chip border) and 35% (primary button shadow); `bg-app` at 55% (hero scrim). Computed from their base in `tokens.css` (`color-mix`), so a theme that changes the base changes them too.

Gradients:
- `gradient-accent`: `accent-start` → `accent-end`, left to right (wordmark "Q", primary button); top to bottom on the avatar; −45° with stops 14.6% / 85.4% on the empty-state icon.
- `gradient-hero`: three stops top to bottom, `<tint>` → `<tint darker>` at 50% → `#121110`. The tint comes from the cover, computed in the client. Fallback (no cover, or not computed yet): `#6b4a12` → `#3a2808` → `#121110`.
- Inbox Zero background: a radial glow of `accent-start` at 14% fading to 0, over `bg-app`.

### Type

Fonts: Syne ExtraBold (800, `weight-display`) for display, DM Sans (optical size 14) for everything else. Line height "normal".

| Token | Font | Size | Use |
|---|---|---|---|
| `display-lg` | Syne 800 | 24 | "All caught up." |
| `display` | Syne 800 | 22 | wordmark, "Nothing here yet" |
| `title` | DM Sans 500 | 14 | song title |
| `body-light` | DM Sans 300 | 14 | empty-state body |
| `label` | DM Sans 500 | 12 | filter chips |
| `meta` | DM Sans 400 | 12 | artist line |
| `label-sm` | DM Sans 500 | 11 | sender name, buttons |
| `meta-sm` | DM Sans 400 | 11 | Conversation name, ghost button |
| `time` | DM Sans 300 | 11 | relative time |
| `message` | DM Sans 300 italic | 11 | the Contact's message |
| `micro` | DM Sans 500 | 9 | avatar initial, tab labels |

### Radius, spacing, shadow

- Radius: `full` 999 (chips, avatar, empty icon), `card` 16, `thumb` 10, `button` 8, `tab-square` 2.
- Spacing: screen padding 16; bar padding 20; card gap 14; card padding 14; hero row gap 12; song-info gap 2; body gap 8; sender row gap 6; button gap 8; icon-to-label 6; button padding 14×7 (primary), 12×7 (ghost).
- Shadow: card `0 2px 3px rgba(0,0,0,.2), 0 8px 16px rgba(0,0,0,.5)`; thumb `0 4px 16px rgba(0,0,0,.6)`; primary button `0 4px 12px rgba(255,176,32,.35)` (`accent-start`); inset top highlight `inset 0 1px 0 ghost-border` on hero and body (`.1` alpha on the thumb).

## Layout

- **Top bar** (56, plus `safe-area-inset-top`): wordmark left (its spec is still open: review fix 18, then the visual identity work). No "Add all to queue" (out of the prototype, `product.md`).
- **Filter row**, under the top bar: three chips, "Not listened" (default), "Listened", "All". Active chip: `accent-start` 15% fill, 40% border, `accent-start` text; inactive: `ghost-fill`, `ghost-border`, `text-muted`. Not in Figma; added because the glossary's Feed is filterable. "Not listened" carries a count of Not listened Shares, "Not listened · 4", in the chip's own text colour, hidden at 0; the other two chips carry none, since their counts only grow (decided 2026-11-29). No red badge: the count informs, it doesn't press.
- **Feed**: cards in one column, newest `sent_at` first.
- **Bottom nav** (54, plus `safe-area-inset-bottom`): Feed (2×2 squares icon) and Profile (person icon). Active tab: icon and label both `accent-start` (Figma's Empty and Inbox Zero frames colour the icon `text-muted`: a slip). Profile is a placeholder in the prototype.
- No drawn status bar: the device draws its own.

## Components

### FeedCard

Screen width minus the screen padding (380 on the Pixel 7a; Figma's 358 was for 390), radius `card`, clipped, card shadow. Two parts:

- **Hero** (86): `gradient-hero` under a blurred copy of the cover (blur 16, `bg-app` 55% scrim). Row: thumb 56×56 (`thumb` radius, cover, object-cover) + song info (gap 2, one line each, ellipsis):
  - title (`title`);
  - artist (`meta`, `text-primary` 70%). No album (decided 2026-11-15);
  - relative time of `sent_at` (`time`, `text-primary` 40%): "Just now", "5m ago", "2h ago", "Yesterday", then "12 Nov".
- **Body** (`surface-card`, padding 10/14/14/14, gap 8):
  - sender row: avatar 20 (`gradient-accent` vertical, initial in `micro`, `on-accent`) + Contact name (`label-sm`, `text-secondary`) + "· <Conversation name>" (`meta-sm`, `text-muted`);
  - the Contact's message, if any, in quotes (`message`, `text-muted`, wraps);
  - Closest version note, only in that state: "≈ On Deezer: <Closest version title>" (`meta-sm`, `text-secondary`, up to two lines, then ellipsis). `text-secondary`, not `text-muted`: it tells which recording will play, so it reads above the message (decided 2026-11-29; a scrolling marquee was rejected: motion in a list distracts, and needs a pause control and reduced-motion handling);
  - actions: primary button + ghost button, and a text link pushed to the row's end when the state has one.

**Buttons**
- Primary: `gradient-accent`, `on-accent` text, play icon, primary shadow. Label depends on the card state (below).
- Ghost: the Listened toggle, "Mark as listened" / "Mark as not listened". Replaces Figma's "Dismiss" (decided 2026-11-15). It always takes the width of its widest label, so a tap never reflows the actions row (2026-12-05).
- Actions row: wraps (`flex-wrap`); the text link stays at the row's end.
- Text link: a quiet secondary action, no box (`label-sm`, weight 500, `text-secondary`, underlined, vertical padding `space-button-y`; hit area 36×28).

### EmptyState

Centred, gap 16: icon circle (64, `gradient-accent` −45°, `on-accent` music note 32), title, body (`body-light`, `text-secondary`, 300 wide, centred).

## Card states

The card reads a Share, its link, that link's Match for the Preferred service, and Listened (ADR-0012).

| State | When | Hero | Primary button | Listened toggle |
|---|---|---|---|---|
| Normal | Match ≥ `high`, or the shared link is on the Preferred service | cover, title, artist | "Open in Deezer": opens the matched link, marks Listened | on the opened link |
| Listened | a `listened` row on that link | as Normal, but the cover is dimmed: the thumb stays recognisable (`grayscale-listened-thumb` 50%, `opacity-listened-thumb` 0.8), the blurred glow goes out (`grayscale-listened-blur` 100%, `opacity-listened-blur` 0.35), hero gradient neutral (`surface-bar` → `hero-base`); a small check on the thumb (`size-listened-badge`); "✓ Listened" after the time. Text and buttons keep their full tokens (decided 2026-12-05, intensity compared on the Board; rejected: one level for thumb and glow, grey 60% and opacity 0.7, which kept the glow coloured and greyed the cover more than needed; whole card at 60% opacity, "Mark as not listened" fell to 2.28:1 and the primary to 4.25:1) | "Open in Deezer" | "Mark as not listened" |
| Closest version | the shared recording is not on the Preferred service (no Match ≥ `high`), another Song of the same piece is (decided 2026-11-22), and `title` is set | as Normal: the shared title and artist, never the Closest version's | "Open closest version": opens it, marks Listened; Closest version note above the actions; text link "Search": search with title + artist | on the Closest version's link |
| No Match | Match `none`, `low`, or not attempted yet, and no Closest version | as Normal | "Search on Deezer": search with title + artist | on the shared link (a later Match turns the card Not listened) |
| No Match, no metadata | as above, and `title` NULL | as Unknown | "Open in <shared service>": opens `original_url` | on the shared link |
| Unresolved short link | `link_id` NULL | placeholder thumb; title "Deezer link"; artist line "Loading song details…" | "Open": opens `original_url` | disabled (`listened` needs a `link_id`) |
| Unknown | `title` NULL | title "Unknown song"; no artist line | per Match | per Match |
| No cover | `cover_url` NULL | placeholder thumb (`gradient-accent`, music note), no blur, fallback `gradient-hero` | per Match | per Match |
| Not saved yet | a Listened change (toggle, or the mark that "Open in …" sends) has not reached the server | as the state | per state | shows the new state already; right after it in the actions row, a clock icon + "Not saved yet" (`meta-sm`, `text-secondary`, 7.96:1 on the card). The row wraps: on a simple card the note takes the line under the buttons; on a Closest version card it shares that line with "Search", left of it. Visual only: the Feed's live region announces it. Decided 2026-12-05 on the Board; rejected: in the hero time line (palest token, far from the toggle), a line of its own under everything (on a Closest version card it fell under "Search", two lines from the toggle). |

**Listened changes are optimistic** (decided 2026-11-30): the card changes at once, before the server answers. If the request fails, the card keeps its new state, shows "Not saved yet", and the app resends it on the Feed's retry schedule (5 s, 10 s, 30 s, then every 60 s, and at once when the browser is back online or the app returns to the foreground); the note leaves on success. A later toggle replaces the pending change: the last choice wins. Pending changes are kept on the phone (link → wanted state, nothing else) until the server confirms them, and are also resent when the app starts (decided 2026-12-26; if the browser blocks storage, they live in memory only). They apply before filtering and counting, so a pending card follows the same filter rule as any other; after a restart it shows under its new state, with "Not saved yet". A local copy of the Feed is still a later decision. Rejected: memory only (a song opened while the server was unreachable came back Not listened, with no sign of it, once the phone had killed the app); keeping a pending card in the list when the filter is chosen again (Listened cards pile up under "Not listened" while the server is down); reverting the card with "Couldn't save · Try again" (manual retry; after "Open in Deezer" the User would come back to a card saying they hadn't listened).

**Sender:** the Contact's name (decided 2026-11-15; the server stores it after ~2026-11-21). With no name: the sender row shows only the Conversation name, avatar with a music note instead of an initial. A direct Conversation shows the Contact's name alone (no "· <Conversation name>", the two are the same). A Conversation with no name shows "WhatsApp group" or "WhatsApp chat".

## Feed states

The screen's situations as a tree (2026-11-29): each dimension takes one value at a time, and every leaf is a state drawn in the gallery.

```
1. Fetch        first load pending (< 400 ms | > 400 ms) · loaded · failed, nothing shown · failed, list shown (stale)
2. Feed content 0 Shares · ≥ 1 Share, with Not listened 0 | ≥ 1 and Listened 0 | ≥ 1
3. Filter       Not listened · Listened · All
4. Card action  none · saved (card stays in place) · not saved yet (retrying)
5. New Shares   none · arrived since the last fetch
6. WhatsApp     connected · link ended by WhatsApp ("Reconnect WhatsApp" banner, product.md)

Pending > 400 ms → skeletons (filter row shown, count hidden)
Failed, nothing shown → Can't reach, nothing shown
Loaded, 0 Shares → Empty — First Run (filter row hidden)
Loaded, ≥ 1 Share → Not listened: 0 → Inbox Zero, else List
                    Listened: 0 → Filter empty, else List
                    All: always List (All empty ⇔ Feed empty ⇔ First Run)
Failed, list shown → the same branch on the stale data, plus the Can't reach bar
```

The whole Feed is fetched once and filtered in the client (decided 2026-11-29): switching filters never fetches, so it has no loading or error of its own. Volume allows it (about 2 Shares a week); no pagination until friends join. Marking the last Not listened card hides the count at once, but Inbox Zero shows only when the filter is chosen again (the card stays in place). After a restart with no network nothing is in memory, so the User gets "Can't reach, nothing shown", not the bar.

| State | When | Content |
|---|---|---|
| List | the filter has Shares | cards |
| Empty — First Run | the Feed has no Share at all | "Nothing here yet" / "When friends share songs with you on WhatsApp, they'll show up here." Filter row hidden. |
| Inbox Zero | filter "Not listened" is empty, the Feed has Shares | Inbox Zero glow, "All caught up." / "You've listened to everything. Check back when friends share more." |
| Filter empty | filter "Listened" is empty | EmptyState: "Nothing listened yet" / "Songs you open show up here." |
| Loading | the Feed is being fetched and nothing is shown yet | nothing for the first 400 ms (no flash on a fast load), then 3 skeleton cards with the card's shape, so the list doesn't jump when it lands. Filter row shown. |
| Can't reach, nothing shown | the fetch failed and no list is on screen | EmptyState: "Can't reach Quincy" / "Check your connection, then try again." and a primary button "Try again" (retries now; the skeletons come back). |
| Can't reach, list shown | a fetch failed while a list is on screen (reload, refresh) | the list stays; a quiet bar under the top bar: "Can't reach Quincy · Showing songs from 14:32" (time of the last successful fetch). No button: the app retries on its own (after 5 s, 10 s, 30 s, then every 60 s, and at once when the browser comes back online or the app returns to the foreground); the bar leaves on the first success. `role="status"`. |

**A card that leaves its filter stays in place** (decided 2026-11-29): marked Listened in "Not listened" (by hand or by opening it), or Not listened in "Listened", the card stays where it is in its new state (Listened dims it) until the filter is chosen again or the Feed reloads. Undo is the same toggle, with no time limit, and a User back from Deezer finds the card where they left it. Rejected: removing it at once with a timed "Undo" bar (undo expires, the list jumps while reading).

**WhatsApp disconnected** (decided 2026-11-30): when WhatsApp ends the link (the bridge reports the logout, ADR-0002), the Feed shows the same quiet bar under the top bar: "WhatsApp disconnected · New songs won't arrive until you pair again". No button in the prototype: pairing runs from the terminal (`mise run bridge`), so the app has no flow to start; the bar stays until pairing succeeds. It keeps the prototype's "No missed link" honest: a silent logout could lose days of songs. The status comes from the server, so when the server can't be reached only the Can't reach bar shows. Drawn now; built when the server exposes the bridge status.

**A refresh never moves the screen** (decided 2026-11-30): no scroll back to the top, no reordering, no visible card removed. New Shares are added above with the scroll anchored, so what the User reads stays put; the "Not listened" count tells them. When the Feed refetches: when the app returns to the foreground and the last successful fetch is more than 30 minutes old (Reddit-like; Instagram's refresh after a few minutes, resetting the screen, was the counter-example). Coming back online only resends what failed (a failed fetch, a "Not saved yet" change), never a Feed that is already fresh. No periodic polling: about 2 Shares a week. Rejected: a "2 new songs ↑" pill (a component for a rare case). Check that iOS Safari anchors the scroll; if not, anchor by hand.

**Can't reach, list shown** follows WhatsApp and Spotify: the list stays readable and reconnecting is automatic (decided 2026-11-29). Rejected: a "Try again" button in the bar (the User would have to watch and retry; Gmail's "Try now" only makes sense beside a countdown). A manual pull-to-refresh is for later, once tested in the installed web app, where the browser may reload the page instead.

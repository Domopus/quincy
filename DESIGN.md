# Design

Source (history): Figma file `xbD2AKVjev41Xr7IjNoe3s`, section "Feed" (97:97): Normal 86:2, Empty — First Run 97:2, Inbox Zero 97:21, extracted 2026-11-15. The file has no Figma variables: the token names below are ours, the values are Figma's. This file wins over Figma; new states are drawn in the `app/` gallery, and Figma only mirrors the code (ADR-0015). Gaps decided in `docs/progress.md` "Frontend". Terms follow `GLOSSARY.md`.

Mobile first, designed at 390×844. Dark theme only for the prototype.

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

Derived: `text-primary` at 70% (artist line) and 40% (time); `accent-start` at 15% (chip fill) and 40% (chip border); `bg-app` at 55% (hero scrim).

Gradients:
- `gradient-accent`: `accent-start` → `accent-end`, left to right (wordmark "Q", primary button); top to bottom on the avatar; −45° with stops 14.6% / 85.4% on the empty-state icon.
- `gradient-hero`: three stops top to bottom, `<tint>` → `<tint darker>` at 50% → `#121110`. The tint comes from the cover, computed in the client. Fallback (no cover, or not computed yet): `#6b4a12` → `#3a2808` → `#121110`.
- Inbox Zero background: a radial glow of `accent-start` at 14% fading to 0, over `bg-app`.

### Type

Fonts: Syne ExtraBold (800) for display, DM Sans (optical size 14) for everything else. Line height "normal".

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

- **Top bar** (56): wordmark left. No "Add all to queue" (out of the prototype, `product.md`).
- **Filter row**, under the top bar: three chips, "Not listened" (default), "Listened", "All". Active chip: `accent-start` 15% fill, 40% border, `accent-start` text; inactive: `ghost-fill`, `ghost-border`, `text-muted`. Not in Figma; added because the glossary's Feed is filterable.
- **Feed**: cards in one column, newest `sent_at` first.
- **Bottom nav** (54): Feed (2×2 squares icon) and Profile (person icon). Active tab: icon and label both `accent-start` (Figma's Empty and Inbox Zero frames colour the icon `text-muted`: a slip). Profile is a placeholder in the prototype.
- No drawn status bar: the device draws its own.

## Components

### FeedCard

358 wide, radius `card`, clipped, card shadow. Two parts:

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
- Ghost: the Listened toggle, "Mark as listened" / "Mark as not listened". Replaces Figma's "Dismiss" (decided 2026-11-15).
- Text link: a quiet secondary action, no box (`label-sm`, weight 500, `text-secondary`, underlined, vertical padding `space-button-y`; hit area 36×28).

### EmptyState

Centred, gap 16: icon circle (64, `gradient-accent` −45°, `on-accent` music note 32), title, body (`body-light`, `text-secondary`, 300 wide, centred).

## Card states

The card reads a Share, its link, that link's Match for the Preferred service, and Listened (ADR-0012).

| State | When | Hero | Primary button | Listened toggle |
|---|---|---|---|---|
| Normal | Match ≥ `high`, or the shared link is on the Preferred service | cover, title, artist | "Open in Deezer": opens the matched link, marks Listened | on the opened link |
| Listened | a `listened` row on that link | as Normal; whole card at 60% opacity; "✓ Listened" after the time | "Open in Deezer" | "Mark as not listened" |
| Closest version | the shared recording is not on the Preferred service (no Match ≥ `high`), another Song of the same piece is (decided 2026-11-22), and `title` is set | as Normal: the shared title and artist, never the Closest version's | "Open closest version": opens it, marks Listened; Closest version note above the actions; text link "Search": search with title + artist | on the Closest version's link |
| No Match | Match `none`, `low`, or not attempted yet, and no Closest version | as Normal | "Search on Deezer": search with title + artist | on the shared link (a later Match turns the card Not listened) |
| No Match, no metadata | as above, and `title` NULL | as Unknown | "Open in <shared service>": opens `original_url` | on the shared link |
| Unresolved short link | `link_id` NULL | placeholder thumb; title "Deezer link"; artist line "Loading song details…" | "Open": opens `original_url` | disabled (`listened` needs a `link_id`) |
| Unknown | `title` NULL | title "Unknown song"; no artist line | per Match | per Match |
| No cover | `cover_url` NULL | placeholder thumb (`gradient-accent`, music note), no blur, fallback `gradient-hero` | per Match | per Match |

**Sender:** the Contact's name (decided 2026-11-15; the server stores it after ~2026-11-21). With no name: the sender row shows only the Conversation name, avatar with a music note instead of an initial. A direct Conversation shows the Contact's name alone (no "· <Conversation name>", the two are the same). A Conversation with no name shows "WhatsApp group" or "WhatsApp chat".

## Feed states

| State | When | Content |
|---|---|---|
| List | the filter has Shares | cards |
| Empty — First Run | the Feed has no Share at all | "Nothing here yet" / "When friends share songs with you on WhatsApp, they'll show up here." Filter row hidden. |
| Inbox Zero | filter "Not listened" is empty, the Feed has Shares | Inbox Zero glow, "All caught up." / "You've listened to everything. Check back when friends share more." |
| Filter empty | filter "Listened" is empty | EmptyState: "Nothing listened yet" / "Songs you open show up here." |

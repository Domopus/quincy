# Identity brief: a new mark for Quincy

**A2 was chosen from this brief on 2026-12-27** (`reviews/2026-12-27-1348-mark-sketches/ideas.md`, "Chosen"). It was finished and applied to the app on 2026-12-28 (`DESIGN.md` "Mark"); the character, shelf and constraints below still hold.

Written as the only file to draw new marks from (skill `visual-identity`, mark only: type and palette are `keep`, mark is `new`, a **fresh mark** run). Taken from `visual-identity.md` on 2026-12-27.

**Until the finalists are chosen (done 2026-12-27: they may be opened now), don't open** `visual-identity.md`, the Board (`board.html`), `app/phone.html`, `app/src/gallery/board/identity/`, or their git history: they describe and show earlier marks. The idea behind the current direction is left out here on purpose. Afterwards, the current mark joins the comparison.

## Why a new mark

The user finds the current wordmark "ok" but believes a better one exists; no defect named. The aim is a mark that wins on a named criterion, not a repair.

## What Quincy is

- **Today:** a mobile app that collects the songs friends share in chat apps into one Feed, with a button to open each song in the User's own streaming app. One User, the developer; a few friends later. Not a commercial product.
- **Horizon:** the User plugs in applications; Plugins act on what they offer and put cards in the Feed. Songs are the first kind of card, event invitations another. More in `product.md`, "Direction".
- **Governing idea, agreed:** "Everything you plug in arrives in one place, in a clear form, and you decide." A brief idea, not a public slogan. Rejected: "You write it in your words, Quincy does it" (fits any automation app; says Quincy acts alone); "Your friends write. Quincy prepares. You choose." (too narrow: friends are only the first Plugin).

## Character

- **Feels:** trustworthy, personal, friendly, calm.
- **Never:** algorithmic, yet another music app, AI-generated, intrusive.
- **Position** (−2 to +2): friend ↔ authority −1, warm ↔ cool +1, classic ↔ contemporary +2.
- **Quiet:** the identity dresses the frame (bars, icon, type), not the content, so it can host any Plugin's card. The palette is the loud part; the mark may be memorable, not noisy.
- **No music motif** in the mark (note, wave, headphones): music is only the first Plugin. An abstract mark that also happens to recall music isn't cut for that alone (User, 2026-12-27).

## Shelf (apps the User also has)

TikTok, Reddit, Proton (Mail, Calendar, VPN), Deezer, WhatsApp, YouTube. Colours measured on their Play Store icons on 2026-12-05 or 06:

| App | Colours |
|---|---|
| WhatsApp | `#24cc60` |
| Deezer | `#9c30fc` on black |
| Proton | `#6c48fc`; VPN on `#180c3c` |
| Reddit | `#fc3c00` |
| YouTube | `#fc0030` on white |
| TikTok | black, cyan, `#fc1848` |

**Clichés of the category:** speech bubble; AI sparkle with a violet gradient; music note or wave.

**About the name:** Quincy is also a French town, so a mark that looks like a place name or a road sign gets read as one. The User speaks French.

## Kept: type and colour

- **Type:** Atkinson Hyperlegible Next for the whole app: 800 for titles, 300 / 400 / 500 for text; slashed zeros kept. The wordmark may use it, change it or be drawn from nothing. Licence OFL-1.1 (outlining allowed). To outline it, use `@fontsource/atkinson-hyperlegible-next` 5.3.0 (6.0.0 dropped the `.woff` files).
- **Colours, dark only:**

| Role | Value |
|---|---|
| app ground | `#111315` |
| bar | `#191c1f` |
| card | `#1f2225` |
| main text | `#eef0f3` |
| secondary text | `#babec3` |
| sky | `#9edbf9` |
| text on sky | `#041d2a` |

- **Sky has one job:** what the User decides (primary buttons). Whether the mark uses it is open; the mark must work without it.

## Where the mark lives

- Top bar, 56 px high, on the bar colour, left side.
- App icon of an installed web app on a Google Pixel 7a (412×915, Android): maskable and monochrome versions.
- Favicon and small sizes: 16, 32, 48 px.

## Draw and capture

Draw sketches in a new place, not in `app/src/gallery/board/identity/`. Capture with headless Chrome and `--disable-gpu`: without it, SVG edges are barely antialiased. A capture taller than about 16,000 device px comes out blank below that.

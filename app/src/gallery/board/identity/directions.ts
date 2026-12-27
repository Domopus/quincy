/**
 * Spec cards of the identity directions (visual-identity step 4, plan step 2).
 * Exploration only: no value here enters tokens.css or DESIGN.md before a direction is chosen (step 7).
 * Colours are written in OKLCH (the source) with their sRGB hex; contrast checked by script on 2026-12-06.
 * Type sizes match today's x-height (DM Sans 0.526 em for text, Syne 0.500 em for display), not today's px.
 */

export type DirectionId = "a" | "b" | "c" | "d";

/** friend (−2) ↔ authority (+2), warm (−2) ↔ cool (+2), classic (−2) ↔ contemporary (+2). */
interface Axes {
  classicContemporary: number;
  friendAuthority: number;
  warmCool: number;
}

interface TypeSpec {
  body: string;
  display: string;
  figures: string;
  mode: "superfamily" | "single family" | "figures face";
  /** Sizes in CSS px after x-height matching. */
  sizes: Record<string, number>;
  weightDisplay: number;
  /** Measured x-height / em of each face (fontTools, 2026-12-06). */
  xHeight: Record<string, number>;
}

export interface Direction {
  axes: Axes;
  id: DirectionId;
  loud: "type" | "palette" | "mark";
  mark: { appIcon: string; construction: string[]; smallMark: string };
  mechanism: string;
  name: string;
  /** CSS custom properties set on the direction's frame. */
  palette: Record<string, string>;
  reflexHits: string[];
  type: TypeSpec;
}

// Today's scale, for reference: display-lg 24, display 22, title 14, body-light 14, label 12, meta 12,
// label-sm 11, meta-sm 11, time 11, message 11, micro 9.

export const DIRECTIONS: Direction[] = [
  {
    id: "a",
    name: "Correspondance",
    mechanism:
      "Your friends write to you, Quincy keeps your correspondence: a handwritten letter on light paper, in night-blue ink.",
    axes: { friendAuthority: 0, warmCool: 0, classicContemporary: -2 },
    loud: "type",
    type: {
      mode: "superfamily",
      display: "Alegreya (serif), italic 500 for the wordmark, 700 for titles",
      body: "Alegreya Sans 300 / 400 / 500",
      xHeight: { Alegreya: 0.452, "Alegreya Sans": 0.458 },
      weightDisplay: 700,
      figures: "Alegreya Sans default figures are tabular (tnum measured present).",
      sizes: {
        "display-lg": 26.5,
        display: 24.5,
        title: 16,
        "body-light": 16,
        label: 14,
        meta: 14,
        "label-sm": 12.5,
        "meta-sm": 12.5,
        time: 12.5,
        message: 12.5,
        micro: 10.5,
      },
    },
    palette: {
      // oklch(0.962 0.014 85) paper
      "--bg-app": "#f7f2e8",
      // oklch(0.935 0.017 85) the bars, a shade darker paper
      "--surface-bar": "#efe9dd",
      // oklch(0.988 0.007 85) the card, a fresh sheet
      "--surface-card": "#fdfbf6",
      // oklch(0.86 0.02 85)
      "--border-bar": "#d7d0c3",
      // oklch(0.27 0.065 262) night-blue ink
      "--text-primary": "#142546",
      // oklch(0.42 0.05 262)
      "--text-secondary": "#3e4d69",
      // oklch(0.50 0.04 262)
      "--text-muted": "#57647b",
      // oklch(0.34 0.085 262) ink for fills: flat, no gradient (ink does not glow)
      "--accent-start": "#1e3663",
      "--accent-end": "#1e3663",
      "--on-accent": "#fdfbf6",
      // oklch(0.60 0.12 70) ochre: the touch, graphics only (3:1 on paper), never text
      "--ochre": "#ad721c",
      "--ghost-fill": "rgb(20 37 70 / 0.04)",
      "--ghost-border": "rgb(20 37 70 / 0.14)",
      "--chip-border": "var(--ochre)",
      // A light scrim: the hero stays paper with the cover's colour showing through.
      "--hero-scrim": "color-mix(in srgb, var(--surface-card) 78%, transparent)",
      "--hero-base": "#efe9dd",
      "--hero-tint-fallback": "#e4d6bd",
      "--hero-tint-fallback-darker": "#ece2d0",
      "--shadow-card": "0 1px 2px rgb(20 37 70 / 0.08), 0 6px 14px rgb(20 37 70 / 0.08)",
      "--shadow-thumb": "0 3px 10px rgb(20 37 70 / 0.18)",
      "--inset-highlight": "inset 0 0 0 1px rgb(20 37 70 / 0.06)",
      "--inset-highlight-thumb": "inset 0 0 0 1px rgb(20 37 70 / 0.08)",
    },
    mark: {
      construction: [
        "Wordmark: lowercase “quincy” in Alegreya Italic 500, outlined with opentype.js (never <text>).",
        "One change: the q's descender does not stop; it turns right at the baseline + 22 units (cap height = 100) into a signature stroke running under “uincy” to the end of the y, tapering from the q's stem width to 0.",
        "The stroke is a filled path: lower edge a quadratic curve dipping 8 units, upper edge parallel, both meeting at the tip; it stops 4 units clear of the y's tail so the two never touch.",
        "Colours by role: letters in ink (text-primary), the signature stroke in ochre. One-colour version: all ink. Reversed: all paper on ink.",
      ],
      smallMark:
        "The italic q alone with a short curl of its tail (the first 30 units of the stroke), on a 100-unit square; at 16 px the curl is cut if it clogs (round 2).",
      appIcon:
        "Paper tile (bg-app), the small mark in ink centred inside the 40 % safe circle, its curl in ochre. Monochrome: the q + curl as one flat shape.",
    },
    reflexHits: [
      "Near COLOUR.md's “cream + terracotta + brass” default: kept, because no shelf app uses a light ground (all six are dark or white-on-colour icons) and the ink is blue, with no terracotta or brass; the ochre stays a graphic touch (ΔE2000 11.6 from today's Ambre, 25 from Reddit's orange).",
    ],
  },
  {
    id: "b",
    name: "Veilleuse",
    mechanism:
      "A lamp left on for you: a warm glow in the dark where your friends' messages wait.",
    axes: { friendAuthority: -2, warmCool: -2, classicContemporary: 1 },
    loud: "palette",
    type: {
      mode: "single family",
      display: "Nunito 800 (titles), 900 (wordmark)",
      body: "Nunito 300 / 400 / 500",
      xHeight: { Nunito: 0.49 },
      weightDisplay: 800,
      figures: "Nunito figures are tabular by default (all ten digits 600 units wide).",
      sizes: {
        "display-lg": 24.5,
        display: 22.5,
        title: 15,
        "body-light": 15,
        label: 13,
        meta: 13,
        "label-sm": 12,
        "meta-sm": 12,
        time: 12,
        message: 12,
        micro: 9.5,
      },
    },
    palette: {
      // oklch(0.175 0.013 60) warm brown near-black
      "--bg-app": "#150f0b",
      // oklch(0.215 0.016 60)
      "--surface-bar": "#1f1812",
      // oklch(0.24 0.018 60)
      "--surface-card": "#261d17",
      // oklch(0.31 0.02 60)
      "--border-bar": "#382e26",
      // oklch(0.94 0.016 80) warm off-white, never pure white
      "--text-primary": "#f1eae0",
      // oklch(0.79 0.022 75)
      "--text-secondary": "#c3b9ab",
      // oklch(0.68 0.025 70)
      "--text-muted": "#a39688",
      // oklch(0.80 0.135 72) → oklch(0.89 0.11 88): honey, the lamp's light
      "--accent-start": "#f3ae51",
      "--accent-end": "#f9d783",
      // oklch(0.22 0.04 60)
      "--on-accent": "#281606",
      // oklch(0.62 0.13 66) honey's darker step, for the reversed mark's dot: 3.14:1 on text-primary (graphics, 3:1)
      "--honey-deep": "#ba7419",
      "--ghost-fill": "rgb(241 234 224 / 0.05)",
      "--ghost-border": "rgb(241 234 224 / 0.09)",
      "--hero-base": "#1a130e",
      "--hero-tint-fallback": "#6b4a1e",
      "--hero-tint-fallback-darker": "#3a2810",
      "--shadow-card": "0 2px 3px rgb(0 0 0 / 0.25), 0 8px 16px rgb(0 0 0 / 0.45)",
      // The loud part: the lamp's glow, a radial light from the top of the screen.
      "--lamp-glow": "radial-gradient(120% 55% at 50% 0%, rgb(243 174 81 / 0.16), transparent 70%)",
    },
    mark: {
      construction: [
        "Wordmark: lowercase “quincy” in Nunito 900, outlined with opentype.js.",
        "One change: the i's dot is replaced by a lit circle, 1.25× the dot's diameter, centred on the dot, in honey (accent-start), with a soft halo (a second circle 2.2× the dot, honey at 25 %).",
        "Letters in text-primary. One-colour version: the halo goes, the dot stays a plain circle. Reversed: letters in bg-app, dot in honey's darker step.",
      ],
      smallMark:
        "A Nunito 900 q whose counter is filled with honey (the window lit at night), the bowl ring in text-primary, on a 100-unit square.",
      appIcon:
        "bg-app tile, the q centred inside the 40 % safe circle, counter lit honey with the halo spilling 6 units past the bowl. Monochrome: the q with an open counter.",
    },
    reflexHits: [
      "Nunito is the “friendly app” reflex: kept on measured criteria. Of the rounded faces tried, only Nunito passes all four: x-height 0.49 em, tabular figures, weights 200–1000, distinct I / l / 1. M PLUS Rounded 1c draws I and l as the same bar; Fredoka's figures are proportional; Baloo 2 has no weight under 400 (body-light uses 300); Varela Round has one weight.",
      "Honey sits ΔE2000 5.1 from today's Ambre: a refresh of the current hue (lower chroma, warmer ground), not a new colour. No shelf app is within 29.",
    ],
  },
  {
    id: "c",
    name: "Signalétique",
    mechanism:
      "Station signage: clear, calm and trusted, routing each message to its action (listen, accept a meeting…).",
    axes: { friendAuthority: 2, warmCool: 2, classicContemporary: 1 },
    loud: "mark",
    type: {
      mode: "figures face",
      display: "Overpass 700 (titles, wordmark)",
      body: "Overpass 300 / 400 / 500; Overpass Mono 500 for times and counts",
      xHeight: { Overpass: 0.511, "Overpass Mono": 0.511 },
      weightDisplay: 700,
      figures: "Overpass has tnum; Overpass Mono sets times and counts like a departure board.",
      sizes: {
        "display-lg": 23.5,
        display: 21.5,
        title: 14.5,
        "body-light": 14.5,
        label: 12.5,
        meta: 12.5,
        "label-sm": 11.5,
        "meta-sm": 11.5,
        time: 11.5,
        message: 11.5,
        micro: 9.5,
      },
    },
    palette: {
      // oklch(0.205 0.02 250) cool slate
      "--bg-app": "#101820",
      // oklch(0.245 0.024 250)
      "--surface-bar": "#18212c",
      // oklch(0.27 0.026 250)
      "--surface-card": "#1d2833",
      // oklch(0.35 0.03 250)
      "--border-bar": "#2f3c4a",
      // oklch(0.965 0.007 250)
      "--text-primary": "#f0f4f8",
      // oklch(0.81 0.02 250)
      "--text-secondary": "#b8c2ce",
      // oklch(0.70 0.025 250)
      "--text-muted": "#93a0ae",
      // Text-size cobalt, oklch(0.76 0.11 258): the components draw active labels with accent-start.
      "--accent-start": "#85b3f7",
      "--accent-end": "#85b3f7",
      // Sign cobalt for fills, oklch(0.55 0.15 250): 3.10:1 on the card, white on it 4.65:1.
      "--cobalt": "#0f74c5",
      "--on-accent": "#f8fafd",
      "--gradient-accent": "linear-gradient(var(--cobalt), var(--cobalt))",
      "--gradient-accent-vertical": "linear-gradient(var(--cobalt), var(--cobalt))",
      "--gradient-accent-icon": "linear-gradient(var(--cobalt), var(--cobalt))",
      "--shadow-button-primary": "none",
      "--ghost-fill": "rgb(240 244 248 / 0.05)",
      "--ghost-border": "rgb(240 244 248 / 0.12)",
      "--hero-base": "#141c25",
      "--hero-tint-fallback": "#25466b",
      "--hero-tint-fallback-darker": "#182c44",
    },
    mark: {
      construction: [
        "Wordmark: lowercase “quincy” in Overpass 700, outlined with opentype.js, on a sign plate.",
        "Plate: a rectangle, padding 28 units around the x-height (cap height = 100), corner radius 18, filled cobalt; a white inner border 4 units wide, inset 7 units (the rim of a real sign), radius 11.",
        "One change to the letters: none beyond the plate; the plate is the mechanism, the letters stay the signage face.",
        "One-colour version: plate in text colour, letters cut out (evenodd). Reversed: white plate, cobalt letters and rim.",
      ],
      smallMark: "The q alone on a square plate with the same rim, on a 100-unit square; the rim may drop at 16 px (round 2).",
      appIcon:
        "The plate fills the icon; the q and rim inside the 40 % safe circle so a circular mask never cuts the rim's corners off the letter. Monochrome: plate outline + q.",
    },
    reflexHits: [
      "Blue = trust: kept, because blue is free on the shelf (Proton's violet is 31° away in hue, ΔE2000 21) and cobalt is the real colour of station and road signs.",
      "The plate is the “initial in a rounded square” cliché: kept, because the plate is the mechanism (a sign), and the rim makes it a sign rather than an app tile.",
    ],
  },
  {
    id: "d",
    name: "Raccord",
    mechanism:
      "One fixed piece, Quincy, and everything you plug in fits onto it. The only colour on screen marks what you decide.",
    axes: { friendAuthority: -1, warmCool: 1, classicContemporary: 2 },
    loud: "palette",
    type: {
      mode: "single family",
      display: "Atkinson Hyperlegible Next 800 (titles, wordmark)",
      body: "Atkinson Hyperlegible Next 300 / 400 / 500",
      xHeight: { "Atkinson Hyperlegible Next": 0.496 },
      weightDisplay: 800,
      figures: "Proportional by default; tnum present and set. ✓ and ≈ are missing: they fall back to another face.",
      sizes: {
        "display-lg": 24,
        display: 22,
        title: 15,
        "body-light": 15,
        label: 12.5,
        meta: 12.5,
        "label-sm": 11.5,
        "meta-sm": 11.5,
        time: 11.5,
        message: 11.5,
        micro: 9.5,
      },
    },
    palette: {
      // oklch(0.185 0.006 250) graphite, a hint of cool
      "--bg-app": "#111315",
      // oklch(0.225 0.007 250)
      "--surface-bar": "#191c1f",
      // oklch(0.25 0.008 250)
      "--surface-card": "#1f2225",
      // oklch(0.33 0.009 250)
      "--border-bar": "#32363a",
      // oklch(0.955 0.004 250)
      "--text-primary": "#eef0f3",
      // oklch(0.80 0.008 250)
      "--text-secondary": "#babec3",
      // oklch(0.69 0.01 250)
      "--text-muted": "#979ca1",
      // The components draw selection (chip, tab) with accent-start: neutral here, selection is not a decision.
      "--accent-start": "#eef0f3",
      "--accent-end": "#eef0f3",
      // oklch(0.86 0.075 230) sky: the User's decisions only (primary buttons) and the mark's stem.
      "--decision": "#9edbf9",
      // oklch(0.22 0.04 235)
      "--on-accent": "#041d2a",
      "--gradient-accent": "linear-gradient(var(--decision), var(--decision))",
      "--gradient-accent-vertical": "linear-gradient(var(--text-secondary), var(--text-secondary))",
      "--gradient-accent-icon": "linear-gradient(var(--text-secondary), var(--text-secondary))",
      "--shadow-button-primary": "none",
      "--ghost-fill": "rgb(238 240 243 / 0.05)",
      "--ghost-border": "rgb(238 240 243 / 0.12)",
      "--hero-base": "#17191c",
      "--hero-tint-fallback": "#343a40",
      "--hero-tint-fallback-darker": "#23272b",
    },
    mark: {
      construction: [
        "Wordmark: lowercase “quincy” in Atkinson Hyperlegible Next 800, outlined with opentype.js.",
        "One change: the q is two pieces. The bowl is a closed ring; the stem, with the font's tail, is hollowed to receive it, 56 units (1000 per em) clear. Round 1 cut the bowl open: the small mark read as “cl”. Round 3 thickened the ring to the letters' weight and widened the gap.",
        "Stem in sky (decision), ring and letters in text-primary. One colour: the gap alone carries the idea.",
      ],
      smallMark: "The two-piece q alone, with a straight stem and a 38-unit gap: with the hooked tail it read as “ol”.",
      appIcon: "Graphite tile (surface-bar), the small mark inside the safe circle, stem in sky. Monochrome: both pieces white, the gap kept.",
    },
    reflexHits: [
      "Near-neutral dark ground with one accent is a common app look: kept because the accent has one job, the User's decisions.",
      "Sky measured on 2026-12-27: ΔE2000 31.6 from C's cobalt, 13.3 from C's label blue, 18.5 from TikTok's cyan, 37 from Proton's violet.",
    ],
  },
];

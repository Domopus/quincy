// Outlines the directions' mark letters from their fonts (MARK.md: never <text> in a mark).
// Run from app/: node src/gallery/board/identity/buildMarkPaths.mjs — writes markPaths.ts beside it.
import fs from "node:fs";
import opentype from "opentype.js";

const SIZE = 1000;
const FONTS = "node_modules/@fontsource";

const loadFont = (file) => {
  const bytes = fs.readFileSync(`${FONTS}/${file}`);
  return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
};

/** The text's glyphs; `plain` maps characters one by one, for fonts whose shaping tables opentype.js can't run (Nunito). */
const toGlyphs = (font, text, plain) => (plain ? [...text].map((char) => font.charToGlyph(char)) : font.stringToGlyphs(text));

/** Lays out the text with kerning at SIZE units per em, baseline at y 0. */
const outline = (font, text, plain = false) => {
  const scale = SIZE / font.unitsPerEm;
  const glyphs = toGlyphs(font, text, plain);
  let x = 0;
  const paths = glyphs.map((glyph, index) => {
    const path = glyph.getPath(x, 0, SIZE).toPathData(1);
    const next = glyphs[index + 1];
    x += glyph.advanceWidth * scale + (next ? font.getKerningValue(glyph, next) * scale : 0);
    return path;
  });
  return { advance: Math.round(x), d: paths.join(" ") };
};

/** Splits one glyph, drawn at x, into its contours (path data and bounds, y down). */
const contours = (glyph, x) => {
  const groups = [];
  for (const command of glyph.getPath(x, 0, SIZE).commands) {
    if (command.type === "M") groups.push([]);
    groups.at(-1).push(command);
  }
  return groups.map((commands) => {
    const path = new opentype.Path();
    path.commands = commands;
    const box = path.getBoundingBox();
    return { box: [box.x1, box.y1, box.x2, box.y2].map(Math.round), d: path.toPathData(1) };
  });
};

/** The x where the glyph at index sits once the text is laid out with kerning. */
const glyphX = (font, text, index) => {
  const scale = SIZE / font.unitsPerEm;
  const glyphs = toGlyphs(font, text, true);
  let x = 0;
  for (let i = 0; i < index; i += 1) x += glyphs[i].advanceWidth * scale + font.getKerningValue(glyphs[i], glyphs[i + 1]) * scale;
  return x;
};

const alegreyaItalic = loadFont("alegreya/files/alegreya-latin-500-italic.woff");
const marks = {
  a: {
    q: outline(alegreyaItalic, "q"),
    word: outline(alegreyaItalic, "quincy"),
  },
};

// Direction B: the word with a dotless i, the i's dot apart (it becomes the lamp), the q's counter apart (it is lit).
const nunitoBlack = loadFont("nunito/files/nunito-latin-900-normal.woff");
const [qOuter, qCounter] = contours(nunitoBlack.charToGlyph("q"), 0);
const [, iDot] = contours(nunitoBlack.charToGlyph("i"), glyphX(nunitoBlack, "quincy", 2));
marks.b = {
  counter: qCounter,
  dot: iDot,
  q: { box: qOuter.box, d: `${qOuter.d} ${qCounter.d}` },
  word: outline(nunitoBlack, "qu\u0131ncy", true),
};

// Direction C: the word and the q in Overpass 700, with their ink boxes (the plate is drawn around them).
// opentype.js can't read the variable woff2, so the static `@fontsource/overpass` (dev dependency) is outlined.
const inkBox = (d) => {
  const box = opentype.Path.fromSVG(d).getBoundingBox();
  return [box.x1, box.y1, box.x2, box.y2].map(Math.round);
};
const overpassBold = loadFont("overpass/files/overpass-latin-700-normal.woff");
const overpassWord = outline(overpassBold, "quincy");
const overpassQ = outline(overpassBold, "q");
marks.c = {
  capHeight: Math.round((overpassBold.tables.os2.sCapHeight * SIZE) / overpassBold.unitsPerEm),
  q: { ...overpassQ, box: inkBox(overpassQ.d) },
  word: { ...overpassWord, box: inkBox(overpassWord.d) },
  xHeight: Math.round((overpassBold.tables.os2.sxHeight * SIZE) / overpassBold.unitsPerEm),
};

// Direction D: the q in two pieces. The bowl is a closed ring; the stem (the font's, with its tail) is hollowed to
// receive it, `gap` units clear all round. Round 1 cut the bowl open instead: the small mark read as “cl”.
const atkinsonExtraBold = loadFont("atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-800-normal.woff");
// Round 3: a 155-unit ring (the letters' stems are 165) and a 56-unit gap; at 125 and 40 the q looked thin and the gap
// closed in light on dark. The stem moves right to make room.
const RING = { cx: 250, cy: -248, gap: 56, innerRx: 85, innerRy: 138, rx: 240, ry: 262 };
const STEM_SHIFT = 100;
const ellipse = (rx, ry) =>
  `M${RING.cx - rx} ${RING.cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

/** The stem's left edge, from its bottom to its top, hollowed `gap` units clear of the ring. */
const hollowEdge = (left, gap) => {
  const [rx, ry] = [RING.rx + gap, RING.ry + gap];
  const reach = Math.round(ry * Math.sqrt(1 - ((left - RING.cx) / rx) ** 2));
  return `L${left} ${RING.cy + reach}A${rx} ${ry} 0 0 0 ${left} ${RING.cy - reach}Z`;
};

const buildFittingStem = (font) => {
  const { commands } = font.charToGlyph("q").getPath(STEM_SHIFT, 0, SIZE);
  // The first contour only: the counter starts at the second "M" (this font has no "Z" between them).
  const points = commands.slice(0, commands.findIndex(({ type }, index) => index > 0 && type === "M"));
  // The outline enters the stem at the notch above the bowl: the point before the stem's top left corner.
  const top = points.findIndex(({ type, x, y }) => type === "L" && x > 400 + STEM_SHIFT && y < -400);
  const left = points[top - 1].x;
  const stem = new opentype.Path();
  stem.moveTo(left, points[top].y);
  for (const command of [...points.slice(top + 1), ...points.slice(1, top)]) {
    if (command.x < left - 1 || (command.x <= left && command.y < 0)) break;
    if (command.type === "Q") stem.quadTo(command.x1, command.y1, command.x, command.y);
    else stem.lineTo(command.x, command.y);
  }
  return `${stem.toPathData(1)}${hollowEdge(left, RING.gap)}`;
};

// The q alone (icon, small mark): a straight stem, closer to the ring. With the font's hooked tail it read as “ol”.
const ICON_STEM = { bottom: 190, gap: 38, left: 442, right: 607, top: -496 };
const iconStem = `M${ICON_STEM.left} ${ICON_STEM.top}H${ICON_STEM.right}V${ICON_STEM.bottom}H${ICON_STEM.left}${hollowEdge(ICON_STEM.left, ICON_STEM.gap)}`;
marks.d = {
  bowl: `${ellipse(RING.rx, RING.ry)}${ellipse(RING.innerRx, RING.innerRy)}`,
  iconStem,
  rest: outline(atkinsonExtraBold, "uincy", true),
  restX: Math.round(glyphX(atkinsonExtraBold, "quincy", 1)) + STEM_SHIFT,
  stem: buildFittingStem(atkinsonExtraBold),
};

fs.writeFileSync(
  new URL("./markPaths.ts", import.meta.url),
  `// Generated by buildMarkPaths.mjs from the fonts; do not edit by hand.\nexport const MARK_PATHS = ${JSON.stringify(marks, null, 2)} as const;\n`,
);

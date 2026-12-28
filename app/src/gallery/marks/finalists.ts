/** A2's candidate words, generated while exploring (docs/reviews/2026-12-27-1348-mark-sketches/ideas.md). Removed once one is chosen. */
export interface MarkDrawing {
  viewBox: string;
  svg: string;
}

export interface Finalist {
  id: string;
  label: string;
  word: MarkDrawing;
  small: MarkDrawing;
}

export const FINALISTS: Finalist[] = [
  {
    "id": "a",
    "label": "i A",
    "word": {
      "viewBox": "0 -8 528 138",
      "svg": "<g transform=\"translate(0 0)\"><path d=\"M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(110 0)\"><path d=\"M0 0 H39 V50 H51 V0 H90 V55 A45 45 0 0 1 0 55 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(208 0)\"><path d=\"M0 38 H30 V100 H0 Z\" fill-rule=\"evenodd\" /><circle cx=\"15\" cy=\"13\" r=\"15\"/></g><g transform=\"translate(246 0)\"><path d=\"M0 100 H39 V50 H51 V100 H90 V45 A45 45 0 0 0 0 45 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(344 0)\"><path d=\"M80 0 H50 A50 50 0 0 0 50 100 H80 V56 H36 V44 H80 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(432 0)\"><path d=\"M0 0 H40 V34 H52 V0 H94 L42 126 H12 L32 78 Z\" fill-rule=\"evenodd\" /></g>"
    },
    "small": {
      "viewBox": "-5 -5 112 112",
      "svg": "<path d=\"M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z\" fill-rule=\"evenodd\" />"
    }
  },
  {
    "id": "a-wide",
    "label": "A élargi",
    "word": {
      "viewBox": "0 -8 531 138",
      "svg": "<g transform=\"translate(0 0)\"><path d=\"M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(110 0)\"><path d=\"M0 0 H39 V50 H51 V0 H90 V55 A45 45 0 0 1 0 55 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(208 0)\"><path d=\"M0 41 H33 V100 H0 Z\" fill-rule=\"evenodd\" /><circle cx=\"16.5\" cy=\"14.5\" r=\"16.5\"/></g><g transform=\"translate(249 0)\"><path d=\"M0 100 H39 V50 H51 V100 H90 V45 A45 45 0 0 0 0 45 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(347 0)\"><path d=\"M80 0 H50 A50 50 0 0 0 50 100 H80 V56 H36 V44 H80 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(435 0)\"><path d=\"M0 0 H40 V34 H52 V0 H94 L42 126 H12 L32 78 Z\" fill-rule=\"evenodd\" /></g>"
    },
    "small": {
      "viewBox": "-5 -5 112 112",
      "svg": "<path d=\"M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z\" fill-rule=\"evenodd\" />"
    }
  },
  {
    "id": "a-wide-spaced",
    "label": "A élargi + espaces",
    "word": {
      "viewBox": "0 -8 525 138",
      "svg": "<g transform=\"translate(0 0)\"><path d=\"M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(107 0)\"><path d=\"M0 0 H39 V50 H51 V0 H90 V55 A45 45 0 0 1 0 55 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(205 0)\"><path d=\"M0 41 H33 V100 H0 Z\" fill-rule=\"evenodd\" /><circle cx=\"16.5\" cy=\"14.5\" r=\"16.5\"/></g><g transform=\"translate(247 0)\"><path d=\"M0 100 H39 V50 H51 V100 H90 V45 A45 45 0 0 0 0 45 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(343 0)\"><path d=\"M80 0 H50 A50 50 0 0 0 50 100 H80 V56 H36 V44 H80 Z\" fill-rule=\"evenodd\" /></g><g transform=\"translate(429 0)\"><path d=\"M0 0 H40 V34 H52 V0 H94 L42 126 H12 L32 78 Z\" fill-rule=\"evenodd\" /></g>"
    },
    "small": {
      "viewBox": "-5 -5 112 112",
      "svg": "<path d=\"M50 0 A50 50 0 0 1 100 50 V91.51 L58.49 50 L50 58.49 L91.51 100 H50 A50 50 0 0 1 50 0 Z\" fill-rule=\"evenodd\" />"
    }
  }
];

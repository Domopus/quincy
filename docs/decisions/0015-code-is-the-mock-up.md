# 0015 — The code is the mock-up; Figma mirrors it

Status: Accepted (2026-11-22).

## Context

The Feed was first drawn in Figma (file `xbD2AKVjev41Xr7IjNoe3s`, extracted into `DESIGN.md` on 2026-11-15). New card states, such as "Closest version", must now be drawn precisely before they are agreed. Design work is done with Claude, alone, on a personal prototype. `app/` does not exist yet.

## Decision

- `DESIGN.md` is the source of truth. Its tokens become CSS variables in one file in `app/`. Screens use only those tokens and the components it lists.
- A gallery page in `app/` renders every card state and Feed state on fake data. New states are drawn there, in the real rendering, and shown as Playwright screenshots or opened in the browser.
- Figma is a mirror, from code to Figma only: when screens need to be seen, shared or organised, the gallery is pushed with the Figma MCP (`generate_figma_design`). The 2026-11-15 Figma frames are history; nothing is designed in Figma first any more.
- A new state goes into the gallery and `DESIGN.md` in the same commit.

## Rejected

- **Figma first, drawn by Claude (`use_figma`)**: easier to see and organise, but costly in tokens, and Figma components and React components become two sources that drift.
- **HTML mock-ups as Artifacts, then React**: fast, but the work is thrown away and rewritten. Kept only to compare 2 or 3 variants side by side before choosing.

## Consequences

- Building the gallery is the first piece of `app/`; the Feed reuses its components.
- Consistency rests on tokens and components in code, plus a project design skill (to settle).

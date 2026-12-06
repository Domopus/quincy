import type { Direction } from "./directions";

/** A direction's palette and type sizes as CSS custom properties, set on its frame so the real components follow. */
export const buildDirectionStyle = (direction: Direction): Record<string, string> => {
  const sizes = Object.fromEntries(
    Object.entries(direction.type.sizes).map(([name, px]) => [`--size-${name}`, `${px}px`]),
  );
  return { ...direction.palette, ...sizes, "--weight-display": String(direction.type.weightDisplay) };
};

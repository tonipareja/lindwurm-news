// Names of the Warcrow game symbols that Symbol.astro can draw.
export const symbolNames = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "black",
  "special",
  "hit",
  "block",
  "lightning",
  "wound",
] as const;

export type SymbolName = (typeof symbolNames)[number];

export const dieColours: readonly SymbolName[] = ["red", "orange", "yellow", "green", "blue", "black"];

/** Real album covers from Deezer's CDN, so gallery and Board look like the Feed will. Needs the network. */
const buildDeezerCoverUrl = (coverId: string) =>
  `https://cdn-images.dzcdn.net/images/cover/${coverId}/500x500-000000-80-0-0.jpg`;

export const COVERS = {
  /** Pink Floyd, "The Endless River": pale sky, light at the top. */
  endlessRiver: buildDeezerCoverUrl("9dfe807448c7e96d52b142f2734f8d40"),
  /** Lorde, "Solar Power": bright, the light-cover stress case. */
  solarPower: buildDeezerCoverUrl("b0c86b4720b7ccf37750d466e18b981e"),
  /** Nils Frahm, "Spaces". */
  spaces: buildDeezerCoverUrl("56d8bf1bf33d44404278f46cd994f778"),
  /** Pink Floyd, "Wish You Were Here". */
  wishYouWereHere: buildDeezerCoverUrl("cb029c785b8d0cd624ddee9d4127ceff"),
} as const;

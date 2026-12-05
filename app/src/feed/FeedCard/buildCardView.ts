import type { CardView, FeedShare, LinkDetails, Service } from "../types";

const SERVICE_NAMES: Record<Service, string> = {
  deezer: "Deezer",
  spotify: "Spotify",
};

const MARK_LISTENED_LABEL = "Mark as listened";
const MARK_NOT_LISTENED_LABEL = "Mark as not listened";
const UNKNOWN_TITLE = "Unknown song";
const LOADING_ARTIST = "Loading song details…";

interface BuildCardViewParams {
  preferred: Service;
  share: FeedShare;
}

/** Derives a card from its Share; the rules are DESIGN.md "Card states". */
export const buildCardView = ({ preferred, share }: BuildCardViewParams): CardView => {
  const toggleLabel = share.isListened ? MARK_NOT_LISTENED_LABEL : MARK_LISTENED_LABEL;

  if (share.link === null) {
    return {
      artist: LOADING_ARTIST,
      closestNote: null,
      coverUrl: null,
      isListened: false,
      primary: { href: share.originalUrl, label: "Open" },
      secondary: null,
      title: `${SERVICE_NAMES[share.sharedService]} link`,
      toggle: { isDisabled: true, label: toggleLabel, widestLabel: MARK_NOT_LISTENED_LABEL },
    };
  }

  const shown = {
    artist: share.link.title === null ? null : share.link.artist,
    coverUrl: share.link.coverUrl,
    isListened: share.isListened,
    title: share.link.title ?? UNKNOWN_TITLE,
    toggle: { isDisabled: false, label: toggleLabel, widestLabel: MARK_NOT_LISTENED_LABEL },
  };

  if (share.closestVersion !== null && !hasSameSong({ preferred, share }) && share.link.title !== null) {
    return {
      ...shown,
      closestNote: `≈ On ${SERVICE_NAMES[preferred]}: ${share.closestVersion.title}`,
      primary: { href: share.closestVersion.url, label: "Open closest version" },
      secondary: {
        href: buildSearchUrl({ artist: share.link.artist, service: preferred, title: share.link.title }),
        label: "Search",
      },
    };
  }

  return {
    ...shown,
    closestNote: null,
    primary: buildPrimary({ link: share.link, preferred, share }),
    secondary: null,
  };
};

/** The shared Song itself is on the Preferred service: shared there, or a Match ≥ high. */
const hasSameSong = ({ preferred, share }: BuildCardViewParams): boolean =>
  share.sharedService === preferred ||
  (share.match !== null && (share.match.confidence === "high" || share.match.confidence === "exact"));

interface BuildPrimaryParams extends BuildCardViewParams {
  link: LinkDetails;
}

const buildPrimary = ({ link, preferred, share }: BuildPrimaryParams): CardView["primary"] => {
  const preferredName = SERVICE_NAMES[preferred];

  if (share.sharedService === preferred) {
    return { href: share.originalUrl, label: `Open in ${preferredName}` };
  }
  if (hasSameSong({ preferred, share }) && share.match !== null) {
    return { href: share.match.url, label: `Open in ${preferredName}` };
  }
  if (link.title === null) {
    return { href: share.originalUrl, label: `Open in ${SERVICE_NAMES[share.sharedService]}` };
  }
  return {
    href: buildSearchUrl({ artist: link.artist, service: preferred, title: link.title }),
    label: `Search on ${preferredName}`,
  };
};

interface BuildSearchUrlParams {
  artist: string | null;
  service: Service;
  title: string;
}

const buildSearchUrl = ({ artist, service, title }: BuildSearchUrlParams): string => {
  const query = encodeURIComponent(artist === null ? title : `${title} ${artist}`);
  return service === "deezer" ? `https://www.deezer.com/search/${query}` : `https://open.spotify.com/search/${query}`;
};

import type { CardView, FeedShare, LinkDetails, Service } from "../types";

const SERVICE_NAMES: Record<Service, string> = {
  deezer: "Deezer",
  spotify: "Spotify",
};

const UNKNOWN_TITLE = "Unknown song";
const LOADING_ARTIST = "Loading song details…";

interface BuildCardViewParams {
  preferred: Service;
  share: FeedShare;
}

/** Derives a card from its Share; the rules are DESIGN.md "Card states". */
export const buildCardView = ({ preferred, share }: BuildCardViewParams): CardView => {
  const toggleLabel = share.isListened ? "Mark as not listened" : "Mark as listened";

  if (share.link === null) {
    return {
      artist: LOADING_ARTIST,
      coverUrl: null,
      isListened: false,
      primary: { href: share.originalUrl, label: "Open" },
      title: `${SERVICE_NAMES[share.sharedService]} link`,
      toggle: { isDisabled: true, label: toggleLabel },
    };
  }

  return {
    artist: share.link.title === null ? null : share.link.artist,
    coverUrl: share.link.coverUrl,
    isListened: share.isListened,
    primary: buildPrimary({ link: share.link, preferred, share }),
    title: share.link.title ?? UNKNOWN_TITLE,
    toggle: { isDisabled: false, label: toggleLabel },
  };
};

interface BuildPrimaryParams extends BuildCardViewParams {
  link: LinkDetails;
}

const buildPrimary = ({ link, preferred, share }: BuildPrimaryParams): CardView["primary"] => {
  const preferredName = SERVICE_NAMES[preferred];

  if (share.sharedService === preferred) {
    return { href: share.originalUrl, label: `Open in ${preferredName}` };
  }
  if (share.match !== null && (share.match.confidence === "high" || share.match.confidence === "exact")) {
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
  return service === "deezer"
    ? `https://www.deezer.com/search/${query}`
    : `https://open.spotify.com/search/${query}`;
};

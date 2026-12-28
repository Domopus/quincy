import "./BottomNav.css";

type Tab = "feed" | "profile";

interface TabIconProps {
  isActive: boolean;
}

const TILES = [
  { x: 2, y: 2 },
  { x: 11, y: 2 },
  { x: 2, y: 11 },
  { x: 11, y: 11 },
];

const STROKE = 1.5;

/** Filled when active, outlined otherwise: selection never rests on colour alone. */
const buildPaint = (isActive: boolean) =>
  isActive ? { fill: "currentColor" } : { fill: "none", stroke: "currentColor", strokeWidth: STROKE };

const FeedIcon = ({ isActive }: TabIconProps) => {
  // The stroke is centred on the edge: the outlined tiles shrink by half of it on each side, to keep the same size.
  const inset = isActive ? 0 : STROKE / 2;
  return (
    <svg className="bottom-nav__icon" viewBox="0 0 20 20" aria-hidden="true" {...buildPaint(isActive)}>
      {TILES.map(({ x, y }) => (
        <rect
          height={7 - 2 * inset}
          key={`${x}-${y}`}
          rx={2 - inset}
          width={7 - 2 * inset}
          x={x + inset}
          y={y + inset}
        />
      ))}
    </svg>
  );
};

const ProfileIcon = ({ isActive }: TabIconProps) => (
  <svg className="bottom-nav__icon" viewBox="0 0 20 20" aria-hidden="true" {...buildPaint(isActive)}>
    <circle cx="10" cy="6.5" r={isActive ? 3.5 : 3.5 - STROKE / 2} />
    {isActive ? (
      <path d="M3 17.5c0-3.6 3.1-6 7-6s7 2.4 7 6a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5Z" />
    ) : (
      <path d="M3.8 17.2c.2-2.9 2.8-4.9 6.2-4.9s6 2 6.2 4.9Z" strokeLinejoin="round" />
    )}
  </svg>
);

interface BottomNavProps {
  active: Tab;
}

/** DESIGN.md "Bottom nav": Feed and Profile; the active tab filled and brighter. Profile is a placeholder. */
export const BottomNav = ({ active }: BottomNavProps) => (
  <nav className="bottom-nav" aria-label="Main">
    <a className="bottom-nav__tab" href="#feed" aria-current={active === "feed" ? "page" : undefined}>
      <FeedIcon isActive={active === "feed"} />
      Feed
    </a>
    <a className="bottom-nav__tab" href="#profile" aria-current={active === "profile" ? "page" : undefined}>
      <ProfileIcon isActive={active === "profile"} />
      Profile
    </a>
  </nav>
);

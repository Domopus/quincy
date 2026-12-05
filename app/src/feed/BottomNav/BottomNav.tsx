import "./BottomNav.css";

type Tab = "feed" | "profile";

const FeedIcon = () => (
  <svg className="bottom-nav__icon" viewBox="0 0 20 20" aria-hidden="true">
    <rect x="2" y="2" width="7" height="7" rx="2" fill="currentColor" />
    <rect x="11" y="2" width="7" height="7" rx="2" fill="currentColor" />
    <rect x="2" y="11" width="7" height="7" rx="2" fill="currentColor" />
    <rect x="11" y="11" width="7" height="7" rx="2" fill="currentColor" />
  </svg>
);

const ProfileIcon = () => (
  <svg className="bottom-nav__icon" viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="6.5" r="3.5" fill="currentColor" />
    <path d="M3 17.5c0-3.6 3.1-6 7-6s7 2.4 7 6a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5Z" fill="currentColor" />
  </svg>
);

interface BottomNavProps {
  active: Tab;
}

/** DESIGN.md "Bottom nav": Feed and Profile; the active tab in amber. Profile is a placeholder. */
export const BottomNav = ({ active }: BottomNavProps) => (
  <nav className="bottom-nav" aria-label="Main">
    <a className="bottom-nav__tab" href="#feed" aria-current={active === "feed" ? "page" : undefined}>
      <FeedIcon />
      Feed
    </a>
    <a className="bottom-nav__tab" href="#profile" aria-current={active === "profile" ? "page" : undefined}>
      <ProfileIcon />
      Profile
    </a>
  </nav>
);

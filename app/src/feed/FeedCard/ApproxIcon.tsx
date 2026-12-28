interface ApproxIconProps {
  className: string;
}

/** "≈", drawn: the app's font doesn't have it. */
export const ApproxIcon = ({ className }: ApproxIconProps) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M1.8 5c1.4-1.7 2.8-1.7 4.2-.7s2.8 1 4.2-.7M1.8 8.9c1.4-1.7 2.8-1.7 4.2-.7s2.8 1 4.2-.7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

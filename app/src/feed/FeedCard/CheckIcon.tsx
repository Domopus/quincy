interface CheckIconProps {
  className: string;
}

export const CheckIcon = ({ className }: CheckIconProps) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M2.5 6.3 4.9 8.6 9.5 3.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

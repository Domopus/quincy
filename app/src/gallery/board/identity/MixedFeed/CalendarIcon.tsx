interface CalendarIconProps {
  className: string;
}

export const CalendarIcon = ({ className }: CalendarIconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2ZM5 9.5V19h14V9.5Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
);

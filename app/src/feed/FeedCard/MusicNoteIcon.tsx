interface MusicNoteIconProps {
  className: string;
}

export const MusicNoteIcon = ({ className }: MusicNoteIconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M9 18.5a3 3 0 1 1-2-2.83V5.6a1 1 0 0 1 .76-.97l10-2.5A1 1 0 0 1 19 3.1v12.4a3 3 0 1 1-2-2.83V6.28l-8 2v10.22Z"
      fill="currentColor"
    />
  </svg>
);

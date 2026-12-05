import "./StatusBar.css";

interface StatusBarProps {
  message: string;
}

/** DESIGN.md "Can't reach, list shown" and "WhatsApp disconnected": a quiet bar under the top bar. Wraps, never truncates. */
export const StatusBar = ({ message }: StatusBarProps) => (
  <p className="status-bar" role="status">
    {message}
  </p>
);

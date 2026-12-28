import { Wordmark } from "../../mark/Wordmark";
import "./TopBar.css";

/** DESIGN.md "Top bar": the wordmark, left. */
export const TopBar = () => (
  <header className="top-bar">
    <Wordmark className="top-bar__wordmark" />
  </header>
);

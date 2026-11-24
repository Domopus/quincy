import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../global.css";

const root = document.getElementById("root");
if (root === null) throw new Error("#root missing from index.html");

// The Feed comes after the gallery (ADR-0015); this page only proves the app builds.
createRoot(root).render(
  <StrictMode>
    <main>Quincy</main>
  </StrictMode>,
);

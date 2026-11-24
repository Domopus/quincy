import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../global.css";
import { Gallery } from "./Gallery";

const root = document.getElementById("root");
if (root === null) throw new Error("#root missing from gallery.html");

createRoot(root).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);

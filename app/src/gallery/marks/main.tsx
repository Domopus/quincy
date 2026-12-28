import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../global.css";
import { MarksPage } from "./MarksPage";

const root = document.getElementById("root");
if (root === null) throw new Error("#root missing from marks.html");

createRoot(root).render(
  <StrictMode>
    <MarksPage />
  </StrictMode>,
);

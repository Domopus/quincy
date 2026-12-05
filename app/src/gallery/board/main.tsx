import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../global.css";
import { Board } from "./Board";

const root = document.getElementById("root");
if (root === null) throw new Error("#root missing from board.html");

createRoot(root).render(
  <StrictMode>
    <Board />
  </StrictMode>,
);

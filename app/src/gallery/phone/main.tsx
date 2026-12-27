import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../global.css";
import { PhonePage } from "./PhonePage";

const root = document.getElementById("root");
if (root === null) throw new Error("#root missing from phone.html");

createRoot(root).render(
  <StrictMode>
    <PhonePage />
  </StrictMode>,
);

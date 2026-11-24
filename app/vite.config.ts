import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Two pages in dev: the app and the gallery (ADR-0015). Only the app is built;
// the gallery is a design page and never ships.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: "index.html" } },
});

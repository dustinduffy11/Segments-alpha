import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// The Segment Builder alpha is the real growth-design-system prototype, imported from its repo
// (nothing is copied), so the shell, nav, tokens and SegmentsPage stay in sync with it.
// Defaults to a sibling checkout (../growth-design-system); set GDS_PATH to point elsewhere.
const GDS = path.resolve(process.env.GDS_PATH ?? "../growth-design-system");

export default defineConfig({
  plugins: [react()],
  publicDir: path.join(GDS, "public"),
  resolve: {
    alias: { "@gds": GDS },
    dedupe: ["react", "react-dom"],
  },
  server: { port: 5174, fs: { allow: [".", GDS] } },
});

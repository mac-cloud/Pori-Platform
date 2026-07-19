import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// Pori (tembea-254) frontend build config.
// Tailwind v4 is wired in as a Vite plugin (no tailwind.config.js needed —
// all tokens live in src/styles.css via @theme).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
  },
});

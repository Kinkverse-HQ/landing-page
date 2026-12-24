import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Root custom domain (kinkverse.org) — assets served from /
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // The legal pages load the consent question from a fixed address.
      input: { main: "index.html", consent: "src/consent.ts" },
      output: {
        entryFileNames: (chunk) =>
          chunk.name === "consent" ? "consent.js" : "assets/[name]-[hash].js",
      },
    },
  },
});

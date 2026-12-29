import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// Builds the MV3 extension: content script + background service worker as
// separate entry points, with static assets (manifest, icons, recipes) copied
// into dist/ verbatim.
export default defineConfig({
  plugins: [react()],
  publicDir: resolve(__dirname, "public"),
  resolve: {
    alias: {
      // Swappable module boundary: the private premium build points this
      // same alias at its real macro engine instead of this open-core stub.
      "@premium/hook": resolve(__dirname, "src/content/premium-hook.ts"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        injector: resolve(__dirname, "src/content/injector.ts"),
        background: resolve(__dirname, "src/background.ts"),
      },
      output: {
        entryFileNames: (chunk) =>
          chunk.name === "injector" ? "content/injector.js" : "[name].js",
      },
    },
  },
});

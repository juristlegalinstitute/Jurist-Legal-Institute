import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: "static",
  publicDir: "../public",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "../.output/public",
    emptyOutDir: true,
  },
});

import { cpSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "copy-css-for-static-tools",
      closeBundle() {
        cpSync(resolve("assets/css"), resolve("dist/assets/css"), { recursive: true });
      },
    },
  ],
  ssr: {
    noExternal: ["react-router", "react-router-dom"],
  },
});

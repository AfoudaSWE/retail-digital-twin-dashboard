import path from "path";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
const root = path.dirname(fileURLToPath(import.meta.url));
export default defineConfig(({ command }) => ({
  root,
  cacheDir: "../../node_modules/.vite/apps/supermarket-retail-management",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "../../dist/apps/supermarket-retail-management",
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    port: 4301,
    fs: { allow: [path.resolve(root, "../..")] },
    proxy: {
      "/ollama": {
        target: "http://127.0.0.1:11434",
        changeOrigin: true,
        rewrite: (url) => url.replace(/^\/ollama/, ""),
      },
    },
  },
  resolve: {
    alias: {
      "@retail": path.resolve(root, "../retail-management/src"),
      "@supermarket/configuration": path.resolve(
        root,
        "../../libs/supermarket/configuration/src/index.js",
      ),
      "@supermarket/models": path.resolve(
        root,
        "../../libs/supermarket/models/src/index.js",
      ),
      "@supermarket/data-access": path.resolve(
        root,
        "../../libs/supermarket/data-access/src/index.js",
      ),
      "@supermarket/digital-twin": path.resolve(
        root,
        "../../libs/supermarket/digital-twin/src/index.js",
      ),
      "@supermarket/workflows": path.resolve(
        root,
        "../../libs/supermarket/workflows/src/index.js",
      ),
      "@mock-data/supermarket": path.resolve(
        root,
        "../../libs/mock-data/supermarket/src/index.js",
      ),
    },
  },
}));

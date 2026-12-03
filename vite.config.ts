/// <reference types="vitest/config" />
import { resolve } from "path";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        progress: resolve(import.meta.dirname, "progress.html"),
        certificate: resolve(import.meta.dirname, "certificate.html"),
      },
    },
  },
  test: {
    environment: "happy-dom",
    setupFiles: ["./vitest.setup.ts"],
    coverage: {
      include: ["src/**/*.ts?(x)"],
      exclude: ["src/**/*.stories.ts?(x)"],
      thresholds: {
        lines: 70,
        functions: 70,
        statements: 70,
        branches: 70,
      },
    },
  },
});

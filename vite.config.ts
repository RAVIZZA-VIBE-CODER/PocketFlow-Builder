import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react({ fastRefresh: false } as Parameters<typeof react>[0] & { fastRefresh: boolean }), tailwindcss()],
  server: {
    hmr: false,
  },
});

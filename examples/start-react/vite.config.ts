import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react({ compiler: true })],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 5173,
  },
});

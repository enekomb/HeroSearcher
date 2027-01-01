import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 3000,
    // In development the API runs on its own.
    proxy: {
      "/api": "http://127.0.0.1:3001",
    },
  },
});

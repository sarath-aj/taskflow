import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In dev mode, proxy /api calls to the backend
    // In K8s, Ingress handles this routing instead
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});

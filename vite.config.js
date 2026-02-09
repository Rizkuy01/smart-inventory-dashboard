import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/smart-inventory-dashboard": {
        target: "https://interview-api.si-techno.id",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => "/api" + path,
      },
    },
  },
});

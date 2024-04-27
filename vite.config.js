import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/apps": {
        target: "http://dev-service.intermesh.net",
        changeOrigin: true,
        secure: false,
        ws: true,
      },
    },
  },
});

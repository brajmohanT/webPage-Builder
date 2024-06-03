import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/apps": {
        // target: "http://dev-users.imutils.com/wservce",
        target: "http://dev-service.intermesh.net", // Replace with your API server URL
        changeOrigin: true,
        secure: false,
        ws: true,
      },
    },
  },
});

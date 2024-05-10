import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createProxyMiddleware } from "http-proxy-middleware";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/apps": {
        target: "http://dev-service.intermesh.net", // Replace with your API server URL
        changeOrigin: true,
        secure: false,
        ws: true,
        configure: (proxy, options) => {
          options.router = createProxyMiddleware("/apps", options);
        },
      },
    },
  },
});

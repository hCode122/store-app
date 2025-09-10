import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        // This will transform your SVG to a React component
        exportType: "named",
        namedExport: "ReactComponent",
      },
    }),
  ],
  server: {
    proxy: {
      '/api': { // The path to match in your frontend requests
        target: 'https://phonician.online/', // The URL of your backend server
        changeOrigin: true, // Rewrites the Host header to match the target
        // Optional: rewrite the path if needed
      },
  }
}
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: "0.0.0.0", // Permite acceso desde red local / EC2
    proxy: {
      // En desarrollo, redirige las llamadas /api al backend local
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});

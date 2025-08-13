import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base: mode === "production" ? "/lms-website/" : "/", // 👈 Smart switch
  build: {
    outDir: "dist",
  },
  server: {
    historyApiFallback: true,
  },
}));

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/vortexai/",
  plugins: [react(), tailwindcss()],
  // pages.yml uploads "."; output to repository root so Pages serves index.html without workflow changes.
  build: { outDir: ".", emptyOutDir: false, assetsDir: "assets", sourcemap: false,
    rollupOptions: { output: { manualChunks: { react: ["react", "react-dom"], motion: ["framer-motion"], icons: ["lucide-react"] } } } },
  server: { host: "0.0.0.0", port: 5173, strictPort: true },
  preview: { host: "0.0.0.0", port: 4173, strictPort: true }
});
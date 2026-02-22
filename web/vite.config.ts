import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If you want proxying instead of VITE_API_URL, uncomment proxy config.
export default defineConfig({
  plugins: [react()],
});

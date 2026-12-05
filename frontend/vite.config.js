import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Step 4 (backend): contact form will call Spring Boot on :8080
  server: { proxy: { "/api": "http://localhost:8080" } },
});

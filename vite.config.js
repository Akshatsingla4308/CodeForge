import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { codeforgeApiPlugin } from "./server/devApiMiddleware.js";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of [
    "SUPABASE_URL",
    "VITE_SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
    "JUDGE0_API_URL",
    "JUDGE0_API_KEY",
    "JUDGE0_API_HOST",
    "EXECUTION_TIMEOUT_MS"
  ]) {
    if (env[key] && !process.env[key]) {
      process.env[key] = env[key];
    }
  }

  return {
    plugins: [react(), codeforgeApiPlugin()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/@supabase")) return "supabase-vendor";
            if (id.includes("node_modules/react-dom") || id.includes("node_modules/react-router")) {
              return "react-vendor";
            }
            return undefined;
          }
        }
      }
    }
  };
});

import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [],
  resolve: {
    alias: {
      "@": resolve(__dirname, "../src"),
    },
  },
  define: {
    // Make environment variables available in the browser
    'import.meta.env.STORYBOOK_THEME': JSON.stringify(process.env.STORYBOOK_THEME),
  },
});

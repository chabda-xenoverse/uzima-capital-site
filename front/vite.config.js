import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages sert le site sous /uzima-capital-site/ (pas à la racine du domaine).
  base: process.env.GITHUB_ACTIONS ? "/uzima-capital-site/" : "/",
});

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base path: works when deployed to GitHub Pages at
// https://<user>.github.io/<repo>/ without any extra configuration.
export default defineConfig({
  plugins: [react()],
  base: './',
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Tailwind is wired in as a Vite plugin (Tailwind v4 style) — no separate
// tailwind.config.js / postcss.config.js pipeline is required.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Keep chunks reasonably split so the initial JS payload stays small.
    target: 'es2020',
  },
})

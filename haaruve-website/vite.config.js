import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths, so the built site works from any folder or host.
export default defineConfig({
  plugins: [react()],
  base: './',
})

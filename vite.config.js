import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Hosted at the root of HimC29.github.io (and later a custom domain),
  // so assets are served from '/', not a repository subpath.
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})

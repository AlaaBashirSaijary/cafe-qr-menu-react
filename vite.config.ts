import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: المسار يلي رح ينرفع عليه المشروع على GitHub Pages
export default defineConfig({
  base: '/cafe-qr-menu-react/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/finance-app/', // адреса сайту на GitHub Pages
  plugins: [react()],
})

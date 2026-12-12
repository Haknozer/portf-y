import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages siteyi /portf-y/ alt yolunda sunar; Vercel gibi kök adreste sunan yerlerde '/' kalır.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/portf-y/' : '/',
  plugins: [react()],
})

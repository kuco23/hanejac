import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/postcss'
import autoprefixer from 'autoprefixer'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/hanejac/' : '/',
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
}))

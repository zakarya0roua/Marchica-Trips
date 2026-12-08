
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/marchica-fixed/',
  plugins: [tailwindcss()],
})
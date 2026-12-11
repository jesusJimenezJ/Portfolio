import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/Portfolio/',
  build: {
    target: 'esnext',
    minify: true,
    cssCodeSplit: true
  }
})

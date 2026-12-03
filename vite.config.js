import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite' // <-- 1. 引入 Tailwind Vite 外掛

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(), // <-- 2. 將外掛加入陣列中
  ],
  server: {
    port: 3000,       // 改成你要的埠號
    strictPort: false // 若設為 true，埠號被佔用時會直接報錯，不會自動順延到 3001
  },
  base: '/harry.resume.github.io/'
})

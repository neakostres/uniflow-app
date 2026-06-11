import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'figma-virtual-modules',
      resolveId(id) {
        if (id === 'figma:foundry-client-api') return id
      },
      load(id) {
        if (id === 'figma:foundry-client-api') return 'export default {}'
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

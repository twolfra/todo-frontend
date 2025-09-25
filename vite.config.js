import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/auth": {
        target: "http://backend:8080", // 👈 Docker service name
        changeOrigin: true,
      },
      "/tasks": {
        target: "http://backend:8080",
        changeOrigin: true,
      },
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      },
      '/register': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      },
      '/foods': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      },
      '/add': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      },
      '/mytrack': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      },
      '/uses': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      },
      '/addnew': {
        target: 'https://project-moht.onrender.com',
        changeOrigin: true
      }
    }
  }
})
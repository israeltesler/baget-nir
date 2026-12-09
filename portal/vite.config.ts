import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Dev: http://localhost:5173/  —  Prod/subpath: /portal/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  base: mode === 'production' ? '/portal/' : '/',
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    open: true,
    allowedHosts: ['.loca.lt', '.ngrok-free.app', '.trycloudflare.com'],
  },
}))
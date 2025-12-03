import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            '/api': {
                // Proxy API requests to backend. Use port 3001 when backend
                // was started on that port to avoid EADDRINUSE errors.
                target: 'http://localhost:3001',
                changeOrigin: true
            }
        }
    }
})

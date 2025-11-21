import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // fixed port
    strictPort: true // agar 5173 busy hai, fail ho jayega instead of auto choosing another port
  }
})

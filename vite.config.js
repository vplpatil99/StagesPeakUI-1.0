import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '10.208.183.38', // This allows access from any network interface
    port: 5173, // Default port or use any port you prefer
  },
})

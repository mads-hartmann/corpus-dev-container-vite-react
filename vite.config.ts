import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Bind to all interfaces so Ona's port forwarding can reach the dev server.
    host: true,
    // Allow the Ona exposed-port host (set by the dev-server automation) past
    // Vite's dev-server Host-header check.
    allowedHosts: process.env.VITE_ALLOWED_HOSTS?.split(',') ?? [],
  },
})

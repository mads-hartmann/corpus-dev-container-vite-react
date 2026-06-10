import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    // Allow Ona exposed-port hosts (<port>--<env-id>.<runner-domain>)
    allowedHosts: ['.flex.doptig.cloud', '.gitpod.dev'],
  },
})

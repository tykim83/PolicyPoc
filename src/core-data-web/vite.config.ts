import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Aspire injects the Function App's URL (WithReference(api) in the AppHost).
// Calls to /api/* are proxied to it, so the browser never needs CORS.
const apiUrl =
  process.env.API_HTTPS ??
  process.env.API_HTTP ??
  process.env.services__api__https__0 ??
  process.env.services__api__http__0 ??
  'http://localhost:7071'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target: apiUrl, changeOrigin: true },
    },
  },
})

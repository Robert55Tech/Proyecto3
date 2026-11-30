import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const apiPort = process.env.API_PORT ?? '3001'

// https://vite.dev/config/
export default defineConfig({
  devtools: false,
  plugins: [react()],
  server: {
    proxy: {
      '/api': `http://127.0.0.1:${apiPort}`,
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              priority: 2,
            },
            {
              name: 'chakra-vendor',
              test: /node_modules[\\/](?:@chakra-ui|@emotion|framer-motion|@floating-ui|@zag-js)[\\/]/,
              priority: 1,
            },
          ],
        },
      },
    },
  },
})
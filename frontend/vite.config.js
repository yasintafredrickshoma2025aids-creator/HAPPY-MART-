import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // Build output goes to dist/ (Vercel picks this up automatically)
  build: {
    outDir:        'dist',
    sourcemap:     false,       // disable sourcemaps in production
    chunkSizeWarningLimit: 600, // silence large-chunk warnings
    rollupOptions: {
      output: {
        // Split vendor bundles for better browser caching
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router':       ['react-router-dom'],
          'leaflet':      ['leaflet', 'react-leaflet'],
        },
      },
    },
  },

  // Dev server proxy – routes /api/* to the Express backend during development.
  // Not used in production builds.
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target:       'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})

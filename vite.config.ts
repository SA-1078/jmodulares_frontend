import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    sourcemap: false, // Garantiza que no se generen archivos .map
    rollupOptions: {
      output: {
        // Cambian poco: el navegador las conserva entre versiones de la tienda.
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'axios'],
        },
      },
    },
  },
});

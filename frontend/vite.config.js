import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@api':        path.resolve(__dirname, 'src/api'),
      '@hooks':      path.resolve(__dirname, 'src/hooks'),
      '@pages':      path.resolve(__dirname, 'src/pages'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@styles':     path.resolve(__dirname, 'src/styles'),
      '@utils':      path.resolve(__dirname, 'src/utils'),
      '@config':     path.resolve(__dirname, 'src/config'),
      '@router':     path.resolve(__dirname, 'src/router'),
      '@context':    path.resolve(__dirname, 'src/context'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target:       'http://localhost:3001',
        changeOrigin: true,
      },
      '/products': {
        target:       'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});

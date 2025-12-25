import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@fanmeet/ui': path.resolve(__dirname, '../../packages/ui/src'),
      '@fanmeet/theme': path.resolve(__dirname, '../../packages/theme/src'),
      '@fanmeet/utils': path.resolve(__dirname, '../../packages/utils/src'),
      '@fanmeet/api-types': path.resolve(__dirname, '../../packages/api-types/src'),
    },
  },
  server: {
    port: 5173,
    host: '0.0.0.0',
  },
  preview: {
    port: 4173,
  },
});

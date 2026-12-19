import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: resolve(__dirname, '../assets/islands'),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(__dirname, 'src/entry.tsx'),
      output: {
        entryFileNames: 'islands.js',
        chunkFileNames: 'chunks/[name].js',
        assetFileNames: 'islands.[ext]',
      },
    },
  },
});

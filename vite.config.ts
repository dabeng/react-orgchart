import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  publicDir: mode === 'library' ? false : 'public',
  build: mode === 'library' ? {
    lib: { entry: 'src/library/index.tsx', formats: ['es'], fileName: () => 'index.js', cssFileName: 'style' },
    rollupOptions: { external: ['react', 'react/jsx-runtime', 'react-dom', 'html2canvas', 'jspdf'] }
  } : {
    outDir: 'build', rollupOptions: { input: ['index.html', ...readdirSync('demo').filter(file => file.endsWith('.html')).map(file => `demo/${file}`)] }
  }
}));
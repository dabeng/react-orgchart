import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: { alias: [
    { find: /^@dabeng\/react-orgchart$/, replacement: fileURLToPath(new URL('./src/library/index.tsx', import.meta.url)) },
    { find: '@dabeng/react-orgchart/style.css', replacement: fileURLToPath(new URL('./src/library/theme.css', import.meta.url)) },
  ] },
  publicDir: mode === 'library' ? false : 'public',
  build: mode === 'library' ? {
    lib: { entry: 'src/library/index.tsx', formats: ['es'], fileName: () => 'index.js', cssFileName: 'style' },
    rollupOptions: { external: ['react', 'react/jsx-runtime', 'react-dom', 'html2canvas', 'jspdf'] }
  } : {
    outDir: 'build', rollupOptions: { input: ['index.html', 'home.html', ...readdirSync('demo').filter(file => file.endsWith('.html')).map(file => `demo/${file}`)] }
  }
}));
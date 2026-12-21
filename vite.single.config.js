import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const src = fileURLToPath(new URL('./app/src', import.meta.url));

// Бир файлдык курулуш: dist-single/index.html — GitHub Pages жана эки жолу басып ачуу үчүн
export default defineConfig({
  root: 'app',
  envDir: here,
  base: './',
  resolve: { alias: { '@': src } },
  plugins: [react(), viteSingleFile()],
  build: { outDir: '../dist-single', emptyOutDir: true },
});

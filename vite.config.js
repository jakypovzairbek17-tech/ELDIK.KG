import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const src = fileURLToPath(new URL('./src', import.meta.url));

// Бардык код src/ папкасында (src/index.html — кирүү чекити). Курулган сайт dist/ папкасына чыгат.
export default defineConfig({
  root: 'src',
  envDir: here,
  base: './',
  resolve: { alias: { '@': src } },
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
});

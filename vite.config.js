import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const src = fileURLToPath(new URL('./app/src', import.meta.url));

// Сайттын баштапкы HTML'и app/ папкасында. Курулган сайт dist/ папкасына чыгат.
export default defineConfig({
  root: 'app',
  envDir: here,
  base: './',
  resolve: { alias: { '@': src } },
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
});

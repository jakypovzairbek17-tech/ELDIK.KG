import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

// Сайттын баштапкы HTML'и app/ папкасында. Курулган сайт dist/ папкасына чыгат.
export default defineConfig({
  root: 'app',
  envDir: here,
  base: './',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
});

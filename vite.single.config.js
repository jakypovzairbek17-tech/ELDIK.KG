import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Бир файлдык курулуш: dist-single/index.html — эки жолу басканда ачылат
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()], build: { outDir: 'dist-single' } });

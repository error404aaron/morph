import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Standalone MORPH Engine lab: a separate build that never ships with the app.
export default defineConfig({
  base: './',
  build: { outDir: 'dist-lab', target: 'es2020', sourcemap: false, rollupOptions: { input: { lab: resolve(__dirname, 'lab.html') } } },
});

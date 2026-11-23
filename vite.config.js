import { defineConfig } from 'vite';

export default defineConfig({
  root: 'www',
  publicDir: false,
  build: {
    outDir: '../dist',
    emptyOutDir: true
  }
});

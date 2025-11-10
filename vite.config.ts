import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  root: '.',
  base: '/krestikinoliki/', 
  build: {
    outDir: 'dist',
  },
});


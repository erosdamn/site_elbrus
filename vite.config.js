import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — чтобы сборка работала и в подпапке (например, на GitHub Pages)
export default defineConfig({
  base: './',
  plugins: [react()],
});

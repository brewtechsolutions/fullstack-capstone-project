import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is published to GitHub Pages at
// https://brewtechsolutions.github.io/fullstack-capstone-project/
export default defineConfig({
  // The page components keep the .js extension required by the assignment, so
  // esbuild has to compile JSX out of .js files as well.
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.(js|jsx)$/,
    // Vite excludes .js files from the esbuild transform by default, which
    // would skip the JSX in the .js page components.
    exclude: [],
  },
  plugins: [react({ include: '**/*.{js,jsx}' })],
  base: '/fullstack-capstone-project/',
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

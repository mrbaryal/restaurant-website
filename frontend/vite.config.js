import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE=/restaurant-website/ for the GitHub Pages project site;
// default '/' for local dev and Vercel root deployment.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  server: { proxy: { '/api': 'http://localhost:5000' } },
});

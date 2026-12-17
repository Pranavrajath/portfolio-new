import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Served from the custom domain root (public/CNAME). Do not change without re-testing assets.
  base: '/',
  resolve: { alias: { '@': path.resolve(root, 'src') } },
  build: {
    // The lazy 3D chunk (three + rapier wasm) is large by nature and loaded separately.
    chunkSizeWarningLimit: 2600,
  },
});

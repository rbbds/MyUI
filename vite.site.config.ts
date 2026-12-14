import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// The product site (site/). It uses the library from source under its real name, so the code
// in site/src reads like a real project: import { Button } from '@rbbds/ui'.
export default defineConfig({
  root: resolve(import.meta.dirname, 'site'),
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@rbbds\/ui$/, replacement: resolve(import.meta.dirname, 'src/index.ts') },
      { find: /^@rbbds\/ui\/styles\.css$/, replacement: resolve(import.meta.dirname, 'src/styles/index.css') },
    ],
  },
  build: {
    outDir: resolve(import.meta.dirname, 'site/dist'),
    emptyOutDir: true,
    // Three pages: the home page, the licenses page and the 404 page that Vercel shows for an unknown address.
    rollupOptions: { input: { main: resolve(import.meta.dirname, 'site/index.html'), licenses: resolve(import.meta.dirname, 'site/licenses/index.html'), notFound: resolve(import.meta.dirname, 'site/404.html') } },
  },
});

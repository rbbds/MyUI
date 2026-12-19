import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-tokens',
      closeBundle() {
        mkdirSync('dist', { recursive: true });
        // dist/tokens.css = Figma variables (tokens.css) plus Figma effect styles (effects.css: shadows, focus rings) and the motion tokens (motion.css).
        const read = (f: string) => readFileSync(resolve(import.meta.dirname, 'src/styles', f), 'utf8').trimEnd();
        writeFileSync(resolve(import.meta.dirname, 'dist/tokens.css'), `${read('tokens.css')}\n${read('effects.css')}\n${read('motion.css')}\n`);
      },
    },
  ],
  build: {
    lib: {
      entry: { index: resolve(import.meta.dirname, 'src/index.ts'), flags: resolve(import.meta.dirname, 'src/flags/index.ts'), effects: resolve(import.meta.dirname, 'src/effects/index.ts'), 'locales/nl-NL': resolve(import.meta.dirname, 'src/locales/nl-NL.ts') },
      formats: ['es'],
      fileName: (_format, name) => `${name}.js`,
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react', /^country-flag-icons/],
      // M20: the components use state and effects. Mark every chunk as a client module for the Next.js App Router.
      // preserveModules: one file per source module, so a bundler only takes the components an app imports (tree-shaking).
      output: { banner: "'use client';", preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});

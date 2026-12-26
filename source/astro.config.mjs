import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
// Code and fonts are inlined into index.html; images sit beside it in art/. Runs from any folder or repo.
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 100000000 } },
});

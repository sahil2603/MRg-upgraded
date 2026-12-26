import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
// One self-contained index.html: everything is inlined, so it runs from any folder or repo.
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 100000000 } },
});

import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
// Flat .html pages with relative links, so the site runs from any repo name or domain.
export default defineConfig({ build: { format: 'file', assetsPrefix: '.', inlineStylesheets: 'never' }, vite: { plugins: [tailwindcss()] } });

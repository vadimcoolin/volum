// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.SITE_BASE || '/',
  site: process.env.SITE_URL || undefined,
  vite: { plugins: [tailwindcss()] },
});

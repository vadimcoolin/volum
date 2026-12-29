// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.SITE_BASE || '/',
  site: process.env.SITE_URL || undefined,
  integrations: [{
    name: 'local-design-system',
    hooks: {
      'astro:config:setup'({ command, injectRoute }) {
        if (command === 'dev') {
          injectRoute({
            pattern: '/api/contact-test',
            entrypoint: new URL('./src/dev/contact-test.ts', import.meta.url),
          });
          injectRoute({
            pattern: '/type-preview',
            entrypoint: new URL('./src/dev/TypePreview.astro', import.meta.url),
          });
          injectRoute({
            pattern: '/design-system',
            entrypoint: new URL('./src/dev/DesignSystem.astro', import.meta.url),
          });
        }
      },
    },
  }],
  vite: { plugins: [tailwindcss()] },
});

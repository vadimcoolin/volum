// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// Two deploy targets share this code:
//  - vadimcoolin/volum          → https://coolin.cc/volum/  (defaults below)
//  - volumpartners/volumpartners.github.io → https://volumpartners.com/
//    (base/site overridden via Actions variables SITE_BASE / SITE_URL,
//    set in that repo's Settings → Actions → Variables)
export default defineConfig({
  base: process.env.SITE_BASE || '/volum/',
  site: process.env.SITE_URL || 'https://coolin.cc/',
  vite: {
    plugins: [tailwindcss()],
  },
});

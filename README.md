# Volum

Static website built with **Astro + Tailwind CSS v4 + Lenis**, based on the
same engine as the `plusthreeeightzero` project. Design, design system and
content structure will be completely new.

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server
npm run build     # production build → dist/
npm run preview   # preview production build
```

Dev server in background: `astro dev --background` (manage with
`astro dev stop`, `astro dev status`, `astro dev logs`).

## Notes

- Served from the `/volum/` subpath (`base` in `astro.config.mjs`)
- English only
- Auto-deploy to GitHub Pages on push to `main` (`.github/workflows/deploy.yml`)
- See `AGENTS.md` for full development rules

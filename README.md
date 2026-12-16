# Hamza Ejaz — Portfolio

Single-page developer portfolio for **Hamza Ejaz**, Full-Stack Developer.

Dark, minimal, monochrome design built with:

- [Vite 8](https://vite.dev/) + React 19 + TypeScript 7
- Tailwind CSS v4 via `@tailwindcss/vite`
- Framer Motion 15
- Lucide icons + inline brand icons (Simple Icons paths)
- oxlint

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check (tsc -b) and build for production
npm run preview  # preview the production build
npm run lint     # run oxlint
```

## Editing content

All copy lives in [`src/data/content.ts`](src/data/content.ts) — navigation, stats, marquee items, skills, experience, projects, and social links.

Design tokens, fonts, and utility classes live in [`src/index.css`](src/index.css).

## Assets

Static files served from `public/`:

| File | Purpose |
| --- | --- |
| `profile.jpg` | Hero portrait, 4:5 crop (900×1125) |
| `projects/*.jpg` | Project screenshots, 16:10 (1000×711) |
| `Hamza_Ejaz_Full_Stack_Developer.pdf` | Résumé downloaded by both résumé buttons |
| `og.jpg` | 1200×630 social preview |
| `favicon.svg`, `robots.txt` | Icon and crawler rules |

To swap a project screenshot, drop a 1000×711 JPEG into `public/projects/` using the same filename referenced in `content.ts`.

## Deploying

`netlify.toml` is configured for Netlify (`npm run build`, publish `dist`, Node 22, long-lived caching for `/assets/*`).

Before pointing a custom domain at the site, update the canonical, Open Graph, and Twitter URLs in `index.html` (currently `https://hamzaejaz.netlify.app/`) and the `url` field in the JSON-LD block.

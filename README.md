# Shaf Haider — portfolio

Live at **https://shafhaider007.github.io/**

Personal site of Shaf Haider, GIS Expert. Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run type-check
```

## Deploy

The site is a static export (`output: 'export'`) published to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`. The workflow passes the
Pages base path and URL to the build through `NEXT_PUBLIC_BASE_PATH` and
`NEXT_PUBLIC_SITE_URL`. As a `<user>.github.io` repository the site is served
from the root, so the base path is empty.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Content

- `components/site/content.ts`: all text, links and project details
- `components/site/Home.tsx`: the page and its order
- `components/site/Services.tsx`, `ForestStudy.tsx`: the two 3D scroll stories
- `components/site/Story.tsx`, `scene.ts`: the pinned scroll behaviour and the WebGL landscape
- `components/site/Schematics.tsx`: the drawings for the other projects
- `styles/globals.css`: colours, type and layout

The landscape and drawings are generated in code. They explain methods and are not project data.

`components/reactbits` holds components adapted from [React Bits](https://reactbits.dev), used under its own licence (MIT + Commons Clause).

`scripts/viz` holds the Python scripts for the figures of the previous version. The current site does not use them.

# 3Gem — Development Showcase

React + Vite version of the original single-file `3gem-showcase.html`.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build
```

## Deploy to Vercel

Import this folder as a project (Framework preset: **Vite**, build `npm run build`, output `dist`),
or from this folder run `npx vercel` (preview) / `npx vercel --prod`.

## Structure

```
public/media/            images + videos (served as /media/...)
src/styles.css           the original stylesheet, unchanged
src/App.jsx              switches between the two views (home / pipeline) via URL hash
src/hooks/useShowcaseBehaviors.js
                         nav, scrollspy, reveal-on-scroll, lightbox, video, gallery
src/views/               HomeView, PipelineView
src/sections/home/       one component per section of the showcase page
src/sections/pipeline/   one component per section of the pipeline page
src/components/          Lightbox, ScrollProgress
```

Links: `/#pipeline` opens the pipeline page; section anchors such as `/#ws-kano` or `/#dashboard`
deep-link straight to that section.

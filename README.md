# Devendra Chavda · Resume site

Personal resume built with [Astro](https://astro.build) using a bento-grid / glassmorphism design.

**Live:** https://devendrachavda.github.io/myResume/

## Edit content

All text lives in [`src/data/resume.ts`](src/data/resume.ts). Update it, push to `main`, and the site redeploys.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/myResume/
npm run build    # outputs to dist/
```

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages on every push to `main`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

# Devendra Chavda · Resume & Portfolio

Resume site of **Devendra Chavda**, a Python SIEM & SOAR automation engineer (Microsoft Sentinel, Splunk SOAR) based in India and open to remote and contract roles.

**Live site:** https://devendrachavda.github.io/myResume/

- 3+ years in security automation; 450+ Splunk SOAR apps built and supported (190+ officially supported)
- Microsoft Sentinel: connectors (CCF), ASIM parsers, analytics rules, playbooks, workbooks
- Open-source work: 53 merged PRs across Microsoft Sentinel and Splunk SOAR, listed by date at https://devendrachavda.github.io/myResume/work/
- Projects: Travel AI Platform (MCP), Quiquity AI, Diamond Book
- Contact: [LinkedIn](https://www.linkedin.com/in/devendra-chavda-950962210/) · [GitHub](https://github.com/DevendraChavda)

Built with [Astro](https://astro.build), GSAP and Lenis, with a bento-grid / glassmorphism design.

## Edit content

All text lives in [`src/data/resume.ts`](src/data/resume.ts) (profile, experience, skills, roadmap, projects, FAQ). Update it, push to `main`, and the site redeploys.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/myResume/
npm run build    # outputs to dist/
```

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages on every push to `main`.
Repo **Settings → Pages → Source** must be **GitHub Actions**.

## SEO notes

- JSON-LD (`Person`, `ProfilePage`, `WebSite`, `FAQPage`), canonical URL, Open Graph and Twitter cards are generated in `src/pages/index.astro`.
- `public/robots.txt` allows search and AI crawlers; `sitemap-index.xml` is generated at build time.

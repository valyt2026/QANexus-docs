# ATiP Docs

Public documentation for **ATiP** — the Autonomous AI Test Intelligence Platform.
Built with [VitePress](https://vitepress.dev/) and published to GitHub Pages.

## Develop locally

```bash
npm install
npm run docs:dev      # http://localhost:5173
```

## Build & preview

```bash
npm run docs:build
npm run docs:preview
```

## Publishing

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and deploys it to **GitHub Pages**.

1. Create a repo named `QANexus-docs` and push this folder to it.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The site publishes at `https://<owner>.github.io/QANexus-docs/`.

### Custom base path / domain

The site base defaults to `/QANexus-docs/` (a GitHub Pages project site).
Override it via the `DOCS_BASE` env var when building — e.g. `DOCS_BASE=/ npm run docs:build`
for a custom domain served at the root.

## Structure

```
docs/
  index.md               # home page
  guide/                 # step-by-step feature guides (Markdown)
  .vitepress/config.ts   # site config, nav & sidebar
```

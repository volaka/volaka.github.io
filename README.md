# volaka.github.io

My personal site, built with [Astro](https://astro.build).

## Run it

```sh
npm ci
npm run dev                  # local preview
npm run build && npm test    # what CI runs
```

The Node version is pinned in `.tool-versions`.

## Edit the content

- Name, about text and contacts: `src/data/profile.ts`
- Projects: `src/data/projects.ts`
- Experience: `src/data/experience.ts`
- Community and education: `src/pages/index.astro`

## Publish

A push to `master` builds and deploys the site. This needs **Settings → Pages → Source** set to **GitHub Actions**.

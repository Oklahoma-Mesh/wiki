# Oklahoma Mesh wiki

The community wiki for [Oklahoma Mesh](https://oklahomamesh.org), a community MeshCore network: how-to guides,
build notes and troubleshooting tips, written by the people who use the network.

Wiki: https://wiki.oklahomamesh.org

## Adding or fixing a page

You only need a GitHub account and a web browser. Every page on the wiki has an **Edit page** link at the bottom,
and [Add or edit a page](https://wiki.oklahomamesh.org/contributing/) walks through it step by step. The same text
is in [src/content/docs/contributing.md](src/content/docs/contributing.md).

Every change comes in as a pull request and is looked over by a maintainer before it's merged. AI-assisted
contributions are fine, but a human must understand and stand behind every change.

## Where things live

| What | Where |
|---|---|
| **Pages** | `src/content/docs/**/*.md`. Each starts with a `title` and a one-sentence `description`. |
| **Guides** | `src/content/docs/guides/`. A new file there appears in the menu by itself. |
| **Menu, site title, links** | `astro.config.mjs` |
| **Colours and fonts** | `src/styles/theme.css` |
| **nginx** (caching, security headers) | `nginx/default.conf.template` |

## Working on it locally

This is optional; the GitHub web editor is enough for writing pages. The wiki is built with
[Starlight](https://starlight.astro.build), and needs Node.js 24.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site into dist/
```

## How it's published

1. A pull request runs `.github/workflows/build.yml`, which checks that the wiki still builds.
2. Merging into `main` builds the image and pushes `ghcr.io/oklahoma-mesh/wiki:main-<sha>-<time>`.
3. The hosting cluster picks up the newest tag and rolls it out.

## Licence

Copyright © 2026 Oklahoma Mesh and the wiki's contributors.

- **Code** (everything outside `src/content/`): MIT, see [LICENSE](LICENSE).
- **Content** (the text and images under `src/content/`): Creative Commons Attribution-ShareAlike 4.0
  International, see [LICENSE-CONTENT](LICENSE-CONTENT). Reuse it with credit to Oklahoma Mesh, and share what you
  build on it under the same licence.
- **The Oklahoma Mesh name and logo** are not covered by either licence and are reserved.

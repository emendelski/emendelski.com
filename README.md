# emendelski.com & frontlabs.pl

> Personal site [emendelski.com](https://emendelski.com) and company site
> [frontlabs.pl](https://frontlabs.pl), built from one code base

[![CI](https://github.com/emendelski/emendelski.com/actions/workflows/ci.yml/badge.svg)](https://github.com/emendelski/emendelski.com/actions/workflows/ci.yml)

## Stack

- **[Vite 8](https://vite.dev/)** with [Lightning CSS](https://lightningcss.dev/), one build per
  site
- **[Sass](https://sass-lang.com/)** (sass-embedded, module system)
- Self-hosted [Rubik](https://fontsource.org/fonts/rubik) variable font
- [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) (cookieless)
- **[ESLint](https://eslint.org/)**, **[Stylelint](https://stylelint.io/)**,
  **[Prettier](https://prettier.io/)** and **[html-validate](https://html-validate.org/)**

## Requirements

Node.js 26+ (see `.nvmrc`).

## Usage

```bash
npm install

# dev server with hot reload
npm run dev:emendelski
npm run dev:frontlabs

# production build of both sites to dist/emendelski and dist/frontlabs
npm run build

# lint JavaScript, SCSS and HTML; format all files
npm run lint
npm run format
```

## Structure

- `sites/<site>/` – the page (`index.html`), its entry (`main.js`) and `og-image.png`
- `src/styles/` – styles shared by both sites
- `src/scripts/heart.js` – replays the heart animation on click, tap and keyboard
- `public/` – favicons, copied to both sites
- `vite.config.js` – picks the site from `--mode` and generates `robots.txt`, `sitemap.xml` and
  `site.webmanifest`

## Open Graph images

`og-image.png` (1200×630) is rendered from `scripts/og-image.html` with headless Google Chrome:

```bash
scripts/og-image.sh            # both sites
scripts/og-image.sh frontlabs  # one site
```

## Deployment

Both sites live on one hosting account, reached over SSH as `hostingowa` (override with
`DEPLOY_HOST`). `public_html` holds other projects too, so the deploy only adds or replaces files
and never deletes anything.

```bash
# build and show what would be uploaded
npm run deploy:emendelski

# upload for real (backs up the live index.html first)
npm run deploy:emendelski -- --yes
npm run deploy:frontlabs -- --yes
```

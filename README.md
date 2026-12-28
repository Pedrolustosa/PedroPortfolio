<div align="center">

<img src="public/logo-pedrolustosa.webp" alt="Pedro Lustosa logo" width="96" />

# Pedro Lustosa — Portfolio

Personal portfolio of a Software Engineer focused on full stack development, software architecture, cloud and generative AI integrations.

[![Live site](https://img.shields.io/badge/Live-pedrolustosa.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://pedrolustosa.vercel.app)
[![CI](https://img.shields.io/github/actions/workflow/status/Pedrolustosa/pedro-portfolio/ci.yml?branch=master&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/Pedrolustosa/pedro-portfolio/actions/workflows/ci.yml)

![Angular](https://img.shields.io/badge/Angular_22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

![ESLint](https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)
![Jasmine](https://img.shields.io/badge/Jasmine-8A4182?style=for-the-badge&logo=jasmine&logoColor=white)
![Karma](https://img.shields.io/badge/Karma-56C5A0?style=for-the-badge&logo=karma&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2671E5?style=for-the-badge&logo=githubactions&logoColor=white)

</div>

## Overview

A single-page Angular application with a dedicated, prerendered page for each project case study. Every route is rendered to static HTML at build time, so search engines and link previews get the full content, and the app hydrates on the client.

## Features

- **Sections** — hero, about, skills, projects, experience, journey, education, certifications and contact
- **Project case studies** — [IdentityHub](https://github.com/Pedrolustosa/IdentityHub) at `/projects/identityhub`, [PunchClock](https://github.com/Pedrolustosa/PunchClock) at `/projects/punchclock` and [VoxSenseAI](https://github.com/Pedrolustosa/VoxSenseAI) at `/projects/voxsenseai`, with problem, solution, architecture and technical decisions
- **Static prerendering** — `outputMode: "static"` with client hydration and event replay
- **Portuguese / English** — language toggle persisted in `localStorage`, defaulting to the browser language
- **Light / dark theme** — persisted preference, following the system setting on the first visit
- **SEO** — per-route title, description, Open Graph, Twitter card and canonical URL, plus a generated sitemap
- **Carousels** — reusable autoplay and manual carousel, paused on interaction and when the tab is hidden
- **Accessibility** — skip link, `aria-current`, visible focus, `inert` off-screen slides and `prefers-reduced-motion` support
- **Security headers** — CSP `frame-ancestors`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` on Vercel

## Tech stack

| Area      | Tools                                                                  |
| --------- | ---------------------------------------------------------------------- |
| Framework | Angular 22 — standalone components, signals, zoneless change detection |
| Styling   | Tailwind CSS 4                                                         |
| Language  | TypeScript 6.0 with `strict` and `noUncheckedIndexedAccess`            |
| Quality   | angular-eslint, Prettier, Karma + Jasmine                              |
| Delivery  | GitHub Actions, Vercel, Vercel Analytics and Speed Insights            |

## Getting started

Requires Node.js 22.22.3+, 24.15+ or 26+ (CI uses Node 24).

```bash
git clone https://github.com/Pedrolustosa/pedro-portfolio.git
cd pedro-portfolio
npm ci
npm start
```

Open `http://localhost:4200/`.

## Scripts

| Command                | Description                                                          |
| ---------------------- | -------------------------------------------------------------------- |
| `npm start`            | Development server with live reload                                  |
| `npm run build`        | Regenerates the sitemap and builds the prerendered site into `dist/` |
| `npm run csp:sync`     | Updates the inline script hashes in `vercel.json` after a build      |
| `npm run csp:check`    | Fails when those hashes are outdated                                 |
| `npm test`             | Unit tests in watch mode                                             |
| `npm run test:ci`      | Unit tests once, in a headless browser                               |
| `npm run lint`         | angular-eslint for TypeScript, templates and accessibility rules     |
| `npm run format`       | Formats the project with Prettier                                    |
| `npm run format:check` | Checks formatting without writing                                    |

Karma needs a Chromium browser. Without Chrome installed, point it at Edge:

```bash
CHROME_BIN="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" npm run test:ci
```

## Project structure

```
src/app/
  core/
    browser/      # storage, clock, animation frame and motion helpers
    data/         # site content: projects, experience, education, certifications, …
    i18n/         # PT/EN translations and localized strings
    layout/       # header offset
    models/       # domain types
    navigation/   # home and hash-link navigation
    seo/          # page metadata service
    services/     # theme and language
    site.ts       # site origin and page titles
  features/
    home/         # home page sections
    not-found/    # 404 page
    projects/     # case study page and route guard
  shared/
    components/   # navbar, footer, carousel, back to top
    directives/   # scroll reveal and home link
    icon/         # inline SVG icons
    pipes/        # translate and localize pipes

public/           # icons, images, resumes, robots.txt and sitemap.xml
scripts/          # sitemap, 404 page and CSP hashes
```

## Editing content

- **Projects** — `src/app/core/data/projects.data.ts`. Each entry has a `slug`, and its case study page is prerendered and added to the sitemap automatically.
- **Certifications** — `src/app/core/data/certifications.data.ts`, with images in `public/certifications/`.
- **Resume** — `public/Curriculo_Pedro_Lustosa.pdf` (PT) and `public/Pedro_Lustosa_Resume.pdf` (EN), chosen by the active language.
- **Site URL** — `SITE_ORIGIN` in `src/app/core/site.ts`, also used by the sitemap generator. Keep `src/index.html` and `public/robots.txt` in sync.

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs `format:check`, `lint`, `test:ci` and `build` on every pull request and on pushes to `master`.

## Contact

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pedrolustosadev/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pedrolustosa)
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=About.me&logoColor=white)](https://pedrolustosa.vercel.app)

## Support

If this project is useful to you, you can support it:

<a href="https://buymeacoffee.com/pedrolustosa">
  <img src="https://img.shields.io/badge/Buy_Me_A_Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy me a coffee" />
</a>

<br /><br />

<a href="https://buymeacoffee.com/pedrolustosa">
  <img src="public/buy-me-a-coffee-qr.png" alt="Buy me a coffee QR code" width="160" />
</a>

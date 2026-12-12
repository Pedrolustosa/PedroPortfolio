# Pedro Lustosa — Portfolio

Personal portfolio of Pedro Lustosa, a Software Engineer specialized in full stack development, software architecture, cloud, generative AI integrations and scalable applications.

Built as a single-page Angular application with a dedicated route for detailed project case studies.

## Tech Stack

- [Angular 20](https://angular.dev) (standalone components, signals, zoneless change detection)
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript
- RxJS

## Features

- **Home** — hero, about, skills, projects, experience, journey, education, certifications and contact
- **Project case study** — [IdentityHub](https://github.com/Pedrolustosa/IdentityHub) (`/projects/identityhub`)
- **Carousels** — reusable autoplay + manual carousel on stack, projects, experience (vertical career timeline), education and certifications
- **Prerendered pages** — every route is rendered to static HTML at build time (`outputMode: "static"`), so crawlers and link previews see the full content
- **Portuguese / English** — language toggle in the navbar, persisted in `localStorage`, defaults to the browser language
- **Light / dark theme** — toggle in the navbar, preference persisted in `localStorage`, respects system preference on first visit
- **Certifications** — Microsoft certifications with certificate images and credential IDs
- **Hero focus** — primary stack highlighted with icons: C#, .NET, Angular, React, Python
- Scroll-reveal animations, active-section navigation and responsive navbar/footer
- Accessibility: skip link, `aria-current`, focus-visible styles, `prefers-reduced-motion`

## Project Structure

```
src/app/
  core/
    data/        # static content (experience, education, certifications, projects, …)
    models/      # TypeScript interfaces
    i18n/        # PT/EN translations and localized-string helpers
    services/    # theme and language services
    site.ts      # site URL and page titles
  features/
    home/        # home page sections (hero, about, skills, projects, …)
    projects/    # case study page (/projects/:slug)
  shared/
    components/  # navbar, footer, carousel
    directives/  # scroll-reveal directive
    icon/        # inline SVG icon component

public/
  certifications/   # certificate images used in the certifications carousel
```

## Support

If this portfolio or the open-source work around it is useful to you, you can support it here:

- [buymeacoffee.com/pedrolustosa](https://buymeacoffee.com/pedrolustosa)

<p align="left">
  <a href="https://buymeacoffee.com/pedrolustosa">
    <img
      src="public/buy-me-a-coffee-qr.png"
      alt="Buy me a coffee QR code"
      width="180"
    />
  </a>
</p>

## Content notes

- Projects are defined in `src/app/core/data/projects.data.ts` and case studies in `project-cases.data.ts` (same `slug`).
- Certification metadata and image paths live in `src/app/core/data/certifications.data.ts`.
- Resume download follows the active language: `public/Curriculo_Pedro_Lustosa.pdf` (PT) and `public/Resume_Pedro_Lustosa.pdf` (EN), configured as `RESUME_URL` in `contact.data.ts`.
- New project case studies are prerendered automatically from `PROJECT_CASES`, and `npm run build` regenerates `public/sitemap.xml` from the same slugs (`scripts/generate-sitemap.mjs`).
- Production URL (canonical, Open Graph) is `https://pedrolustosa.vercel.app`, set in `src/index.html`, `src/app/core/site.ts` and `public/robots.txt` (the sitemap is generated).
- Buy Me a Coffee link and QR live in the footer (`public/buy-me-a-coffee-qr.png`).

## Development server

```bash
npm start
```

Open `http://localhost:4200/`. The app reloads on source changes.

## Building

```bash
npm run build
```

Artifacts are written to `dist/`.

## Running unit tests

```bash
npm test
```

Karma needs a Chromium browser. Without Chrome installed, point it at Edge:

```bash
CHROME_BIN="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" npm run test:ci
```

`npm run test:ci` runs the suite once in headless mode (used by CI).

## Linting and formatting

```bash
npm run lint           # angular-eslint (TypeScript + templates + accessibility rules)
npm run format:check   # Prettier check (not enforced in CI yet)
```

## Continuous integration

`.github/workflows/ci.yml` runs `npm ci`, `lint`, `test:ci` and `build` on every pull request and on pushes to `master`.

## Additional Resources

For more information on the Angular CLI, see the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).

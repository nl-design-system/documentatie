# NL Design System website

The website of [nldesignsystem.nl](https://nldesignsystem.nl), built with [Astro](https://astro.build) and statically generated.

This folder contains only the website code. The content lives in the [`docs/`](./../../docs) folder at the repo root, and static files (`robots.txt`, `.htaccess`, etc.) in [`static/`](./../../static).

- Installation, running locally and building: see the [README in the root](./../../README.md).
- Adding or editing content: see [AUTHORING.md](./../../AUTHORING.md).

## Scripts

Some scripts can be run from the repo root, more less used ones can only be run from within this package.

From the repo root:

- `pnpm dev` — start the development server
- `pnpm build` — build all workspaces
- `pnpm serve` — preview the built website (`astro preview`)
- `pnpm lint` — type checks for all workspaces, including this one (`tsc --noEmit`, plus `astro check` via `pnpm lint:astro`)
- `pnpm test` — unit tests (vitest) for all workspaces, including `test/unit/` in this folder
- `pnpm test-e2e`, `pnpm test-csp`, `pnpm test-content`, `pnpm test-seo` — Playwright suites (these reference this package)

Only via `pnpm --filter @nl-design-system/website run <script>` (or from within this package):

- `test-a11y:next`, `test-a11y:next-dark` — accessibility tests (axe, light/dark mode)
- `test-seo-full` — SEO tests on all pages (`E2E_SEO_ALL_PAGES=1`)
- `test-visual` — visual regression tests (Argos)
- `test-unlisted-pages` — e2e test for unlisted pages
- `test-lighthouse` — Lighthouse CI
- `install-test-browsers` — install the Playwright browsers

The Playwright tests expect a server on `http://localhost:4321`: [`playwright.config.ts`](./playwright.config.ts) starts `pnpm run preview` there, so run `pnpm build` first. Locally, Playwright reuses an already running server on port 4321, so if your dev server (`pnpm dev`, also port 4321) is still running, the tests run against that instead of the production build. On CI, Playwright always starts its own server. See the [README in the root](./../../README.md) for e2e, a11y and visual test reports.

## Project structure

```text
apps/nldesignsystem.nl/
├── astro.config.ts            Astro config: integrations, CSP, markdown/MDX processors, sitemap, dead-link checker
├── append-csp-to-htaccess.ts  Custom Astro integration: writes CSP into .htaccess files at build time (see CSP section)
├── dead-link-checker.ts       Custom Astro integration: checks internal links during build (see Build pipeline)
├── postcss.config.ts          PostCSS pipeline for the CSS in src/styles/
├── playwright.config.ts       Playwright tests (test/)
├── vitest.config.ts           unit tests (test/unit/)
├── scripts/                   build-time generators, run via the `build:*` scripts (see Build pipeline)
├── src/
│   ├── content.config.ts      content collections loaded from ../../docs (see below)
│   ├── navigation.config.ts   site navigation tree, built with @nl-design-system-community/documentation-index
│   ├── seo.config.ts          site title, description, base URL (from Vercel env vars in production)
│   ├── pages/                 Astro routes: [...slug].astro renders docs pages, plus special pages (index, 404, zoeken, contrast, CHANGELOG, sitemap, private/*)
│   ├── layouts/               document.astro (base HTML, header/footer, design tokens), overview.astro and detail.astro (page layouts), page-body-*.astro
│   ├── middleware/            csp.ts and table-of-contents.ts, chained in index.ts
│   ├── styles/                global CSS: design tokens, fluid type, color scheme (light/dark), Prism code theme
│   └── utils/                 MDX component overrides
└── test/                      unit/ (vitest), e2e/, csp/, docs/ (content tests), a11y/, visual/
```

### Content collections

[`src/content.config.ts`](./src/content.config.ts) loads all Markdown/MDX files from `../../docs` into collections: `docs`, `components`, `wcag`, `overviewPages`, `changelog` and `contentTest` (test pages under `/private/content-test/`). The custom glob loader:

See [AUTHORING.md](./../../AUTHORING.md) for how to add and update content.

### Navigation

The site navigation is configured in [`src/navigation.config.ts`](./src/navigation.config.ts) using the navigation module from `@nl-design-system-community/documentation-index` — see its [README](./../../packages/documentation-index/src/navigation/README.md).

### Workspace packages

This app uses shared packages from `packages/`:

- `@nl-design-system-community/documentation-components` — React components, see its [README](./../../packages/documentation-components/README.md)
- `@nl-design-system-community/documentation-index` — navigation module
- `@nl-design-system-community/documentation-i18n` — UI translations (nl/en)
- `@nl-design-system-community/documentation-markdown-plugins` — shared (custom) remark/rehype plugins for Markdown and MDX

## Build pipeline

`pnpm build` in this folder runs the `build:*` scripts sequentially (in alphabetical order), so `build:astro` runs first and the later steps can read its `dist/` output:

1. `build:astro` — `astro build`, generates the static site in `dist/`
2. `build:component-rules` — [`scripts/generate-component-rules.ts`](./scripts/generate-component-rules.ts) reads the component rules in `docs/componenten/<component>/_rules/` (each rule is a folder with a `metadata.json` and Markdown files), renders the Markdown to HTML and writes `docs/dist/component-rules.json`
3. `build:guideline-pages` — [`scripts/generate-guideline-pages.mjs`](./scripts/generate-guideline-pages.mjs) reads the built HTML pages under `/richtlijnen` from `dist/`, extracts their `h2` sections and writes `docs/dist/guideline-pages.json`

Both JSON files ship with the `@nl-design-system-unstable/documentation` package (`docs/dist/`).

Two Astro integrations also run during `astro build` (configured in [`astro.config.ts`](./astro.config.ts)):

- **CSP / `.htaccess`** — see the [CSP section](#content-security-policy)
- **Dead link checker** — the [`dead-link-checker.ts`](./dead-link-checker.ts) integration checks every internal link in the generated HTML pages and reports dead links as build errors.

## Deployment

The site is fully static: `pnpm build` produces `dist/`, which is deployed as-is.

- **Preview deploys**: every pull request gets a preview deploy on [Vercel](https://vercel.com). [`src/seo.config.ts`](./src/seo.config.ts) gets the base URL from the Vercel environment variables (`VERCEL_URL`, `VERCEL_ENV`, `VERCEL_BRANCH_URL`), so canonical URLs, the sitemap and the CSP use the preview URL on preview deploys.
- **Production**: hosted on [Apache](https://httpd.apache.org). The `Content-Security-Policy` is sent as an HTTP header via `.htaccess` files (see the [CSP section](#content-security-policy)), redirects are configured in [`static/.htaccess`](./../../static/.htaccess).

### Testing the production setup locally with Apache

To test the Apache setup (redirects, headers) locally, run the built site in the Apache Docker container from the repo root — see [the README in the root](./../../README.md#lokaal-de-build-draaien-met-de-apache-http-server): `pnpm build`, then `docker compose up`, and open http://localhost:8080/.

## Testing

Tests live in [`test/`](./test):

| Folder / file  | What it tests                                                                       | Script                                                                          |
| -------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `test/unit/`   | unit tests (vitest)                                                                 | `pnpm test` (from the repo root or this folder)                                 |
| `test/e2e/`    | e2e tests on the built site (incl. `seo.spec.ts` and `unlisted-pages.spec.ts`)      | `pnpm test-e2e`, `pnpm test-seo`, `pnpm test-unlisted-pages` (see Scripts)      |
| `test/csp/`    | CSP headers per page                                                                | `pnpm test-csp`                                                                 |
| `test/docs/`   | rendering of Markdown/MDX features, using test pages under `/private/content-test/` | `pnpm test-content`                                                             |
| `test/a11y/`   | axe accessibility tests, light and dark mode                                        | `test-a11y:next` / `test-a11y:next-dark` (only via `pnpm --filter ... run ...`) |
| `test/visual/` | visual regression (Argos CI)                                                        | `test-visual` (only via `pnpm --filter ... run ...`)                            |
| —              | Lighthouse CI                                                                       | `test-lighthouse` (only via `pnpm --filter ... run ...`)                        |

Notes:

- The Playwright tests need a build and expect a server on `http://localhost:4321` — see [Scripts](#scripts).
- Install the Playwright browsers once with `pnpm --filter @nl-design-system/website run install-test-browsers`.
- `test-seo-full` runs the SEO tests on all pages instead of a sample (`E2E_SEO_ALL_PAGES=1`).
- View the Playwright HTML report with `pnpm serve:test-report` from the repo root.
- Visual regression and a11y tests in CI are documented in the [README in the root](./../../README.md) (Argos runs on PRs with the `visual regression test` label).

## `Content-Security-Policy`

To ensure the website remains safe for users, we use a `Content-Security-Policy` (CSP) to only allow specific connections to other websites.

This website contains a couple of forms that handle personal data, and the CSP helps prevent this data being leaked, even when security is compromised otherwise.

The configuration of our CSP is very strict. It is configured in [`astro.config.ts`](./astro.config.ts). We use [Astro's CSP implementation](https://docs.astro.build/en/reference/configuration-reference/#securitycsp) to generate CSP rules per route.

For this website to function correctly, it is important that nothing we need is blocked by the `Content-Security-Policy` by accident.

To ensure we detect issues with the CSP early, we aim to use the CSP for all environments: development, test, acceptance and production. However, in practice, the development and acceptance environments do not support this yet.

We generate all pages statically, the Astro CSP implementation renders a `<meta>` element in each .html document since there is no server runtime to pass CSP rules as header. While this would allow for universal CSP across all enviornments, it prevents users from using the website through a proxy like Google Translate. Because of this we favour a header based CSP approach over the `<meta>` element.

For the production environment, which is hosted using [Apache](https://httpd.apache.org), the `Content-Security-Policy` header is configured in a `.htaccess` file, so it is provided to users in the HTTP header when they visit the website. This part of the `.htaccess` file is generated automatically by the [append-to-csp-to-htaccess](./append-csp-to-htaccess.ts) script. This script runs at build time. It strips the `<meta>` element from all `.html` documents and generates `.htaccess` files instead.

For the test environment (a collection of playwright tests found in [csp.spec.ts](./test/csp/csp.spec.ts)), the `.htaccess` files are read and their CSP rules are send as headers in the playwright server.

For the development and acceptance environment, there is no CSP implementation yet.

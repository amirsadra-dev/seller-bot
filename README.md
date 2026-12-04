# Seller Bot — وب‌سایت معرفی و بازاریابی

A production-ready, Persian-first (RTL) marketing website for **Seller Bot**, a platform that brokers bank credit-capacity transactions between sellers and buyers and manages related documentation.

The site explains the service honestly, builds trust and collects contact requests. It is a **static-first Next.js application with no database, no CMS and no admin panel**: all copy lives in typed content modules and Markdown files in the repository, every public page is prerendered, and the only server-side behavior is the contact endpoint.

---

## Stack

| Layer      | Choice                                                       |
| ---------- | ------------------------------------------------------------ |
| Framework  | Next.js 16.4.6 (App Router, Server Components)               |
| UI         | React 19.3.1, TypeScript 5.9 (strict), Tailwind CSS 4.3      |
| Content    | TypeScript modules in `src/content` + Markdown articles      |
| Validation | Zod 4                                                        |
| Tests      | Vitest 3 (unit), Playwright (E2E)                            |
| Runtime    | Node.js 24, multi-stage Docker image (non-root, ~330 MB)     |

Runtime dependencies are only Next.js, React, Zod, Radix Dialog (mobile navigation), Lucide icons and three CSS utilities.

---

## Pages

| Route            | Rendering | Purpose                                                        |
| ---------------- | --------- | -------------------------------------------------------------- |
| `/`              | static    | Hero, value proposition, capabilities, workflow, security, transparency, FAQ, CTA |
| `/about`         | static    | Why the platform exists, who it is for, what it is not          |
| `/how-it-works`  | static    | Six-step operational workflow and the automated/manual boundary |
| `/features`      | static    | Implemented capabilities and explicit limitations               |
| `/faq`           | static    | All questions + `FAQPage` structured data                       |
| `/contact`       | static    | Contact form (client-side submit to `/api/contact`)             |
| `/blog`          | static    | Article listing with client-side category filtering             |
| `/blog/[slug]`   | SSG       | Markdown article, `BlogPosting` + `BreadcrumbList`              |
| `/privacy`       | static    | Privacy policy                                                  |
| `/terms`         | static    | Terms of use                                                    |
| `/api/contact`   | dynamic   | `POST` only: validation, rate limit, webhook delivery           |
| `/api/health`    | dynamic   | Docker health check                                             |
| `sitemap.xml`, `robots.txt`, `/opengraph-image`, `/icon.svg` | static | SEO artifacts |

---

## Content architecture

```
src/content/
  site.ts          brand, contact details, CTA labels, footer text
  navigation.ts    header and footer links
  features.ts      feature cards and workflow steps
  faq.ts           questions and answers
  pages.ts         every page's sections (hero copy, value grid, limits, CTA…)
  blog.ts          article metadata, categories, Markdown loader
  blog/
    <slug>.md      article bodies (plain Markdown, no MDX/JSX)
```

- Every page renders from these modules in a Server Component; the content is in the initial HTML.
- Article metadata lives in `src/content/blog.ts`; the body is a sibling `.md` file read from disk. Set `published: false` to hide an article from the listing, the sitemap and the build.
- Unknown blog slugs return the 404 page (`dynamicParams = false`), and unknown page slugs throw during development rather than rendering an empty shell.
- The Markdown renderer is a small, safe subset (headings, paragraphs, lists, emphasis, links, quotes, tables, inline code) that produces React nodes; raw HTML is never injected.

### Editing content

1. Edit the relevant file in `src/content` (or add `src/content/blog/<slug>.md` plus an entry in `blogPosts`).
2. Run `npm run typecheck && npm test` — content integrity tests catch duplicate slugs, unknown navigation targets and empty articles.
3. Rebuild and deploy. Content changes require a deploy; there is no runtime editing.

---

## Contact form

The form posts JSON to `POST /api/contact`, which:

1. rejects cross-origin requests (`Origin` vs `Host`),
2. validates with Zod — name, Iranian mobile (`09XXXXXXXXX`, Persian digits normalised), subject, message, consent,
3. silently discards honeypot submissions without delivering anything,
4. applies an in-memory rate limit of 5 submissions per hour per client IP,
5. delivers the message through the configured adapter,
6. returns honest, accessible Persian errors.

**Delivery is opt-in.** Set `CONTACT_WEBHOOK_URL` (server-only) and submissions are sent as:

```json
{
  "source": "seller-bot-website",
  "name": "…",
  "phone": "0912…",
  "subject": "…",
  "message": "…",
  "submittedAt": "2026-12-02T10:00:00.000Z"
}
```

An optional `CONTACT_WEBHOOK_SECRET` is sent as the `x-webhook-secret` header. The request has an 8-second timeout and follows no redirects.

If no webhook is configured, or the webhook fails, the user sees “the service is currently unavailable / the request was not sent” and **no success state** — the site never claims a message was received when it was not. There is no database and nothing is stored on the server.

---

## SEO

- Next.js Metadata API with a unique title and description per page, canonical URLs, Open Graph and Twitter cards.
- JSON-LD: `Organization`, `WebSite`, `WebPage`, `FAQPage` on `/faq`, `BlogPosting` + `BreadcrumbList` on articles. No ratings, reviews, statistics or certifications are invented.
- `sitemap.xml` is generated from the content modules and lists only published articles; `robots.txt` allows crawling, disallows `/api/` and points at the sitemap.
- `lang="fa" dir="rtl"` with Vazirmatn self-hosted and preloaded; no third-party font, analytics or tracking requests.
- All important content is in the server-rendered HTML (verified by tests that fetch pages without executing JavaScript).

Because pages are prerendered, `SITE_URL` (canonicals, Open Graph, sitemap) is **read at build time**. Changing the domain requires a rebuild; in Docker pass `--build-arg SITE_URL=https://example.com` (Compose reads it from `.env`).

---

## Performance

- Every public route is static or SSG; only `/api/contact` and `/api/health` run per request.
- Client JavaScript is limited to the mobile navigation dialog, the reveal-on-scroll observer and the blog category filter.
- No animation library; CSS transitions plus a single `IntersectionObserver`.
- Fonts are self-hosted WOFF2 with `display: swap` and preload.

---

## Security

- Contact submissions are validated server-side; field errors are rendered with `aria-invalid`/`aria-describedby`.
- Cross-origin posts are rejected even though the endpoint is same-origin.
- Rate limiting is in process memory, keyed by a SHA-256 hash of the client IP — raw addresses are never stored or logged.
- CSP and security headers (`X-Frame-Options`, `Referrer-Policy`, HSTS, `Permissions-Policy`, `nosniff`) are set in `next.config.ts`. The CSP allows `'unsafe-inline'` for scripts and styles because Next.js injects inline bootstrap/flight data; a nonce-based policy would need a proxy layer and is documented rather than silently claimed.
- The webhook URL and secret are read from server-only environment variables and never reach the browser.
- The site never advertises online payment, automated settlement, OCR, AI fraud detection, bank API integration, guaranteed approval or fabricated metrics, and never links to a bot URL that has not been configured.

---

## Local development

**Requirements:** Node.js 24 (or ≥ 20.19).

```bash
npm install
cp .env.example .env
npm run dev          # http://localhost:3000
```

No database, migration or seed step is needed. `npm run build && npm start` serves the production build.

### Environment variables

| Variable                    | When     | Purpose                                                          |
| --------------------------- | -------- | ---------------------------------------------------------------- |
| `SITE_URL`                  | build    | Public origin for canonicals, Open Graph, sitemap, JSON-LD        |
| `BALE_BOT_URL`              | build    | Verified bot link for the primary CTA; empty → `/contact`         |
| `GOOGLE_SITE_VERIFICATION`  | build    | Search Console meta tag (optional)                                |
| `BING_SITE_VERIFICATION`    | build    | Bing verification meta tag (optional)                             |
| `CONTACT_WEBHOOK_URL`       | runtime  | Contact delivery destination; unset → form reports unavailable    |
| `CONTACT_WEBHOOK_SECRET`    | runtime  | Optional `x-webhook-secret` header for the webhook                |
| `APP_PORT`                  | Docker   | Host port published by Compose (default `3000`)                   |

“build” values are baked into the prerendered HTML; “runtime” values are read by the contact endpoint.

### Scripts

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Development server                               |
| `npm run build`     | Production build (all public pages prerendered)  |
| `npm start`         | Serve the production build                       |
| `npm run lint`      | ESLint                                           |
| `npm run typecheck` | `tsc --noEmit`                                   |
| `npm test`          | Vitest unit suite                                |
| `npm run test:e2e`  | Playwright against a production server on 3100   |
| `npm run format`    | Prettier                                         |

---

## Tests

```bash
npm test            # unit tests
npx playwright install chromium
npm run build
npm run test:e2e    # starts `next start` on port 3100
```

- **Unit (Vitest, 52 tests):** content integrity (page/blog/nav/FAQ/feature data, Markdown loading, unique titles), SEO helpers, JSON-LD escaping, the Markdown renderer, formatting utilities, contact validation and the contact Route Handler (validation, honeypot, unavailable-when-unconfigured, successful webhook delivery, webhook failure, cross-origin rejection, rate limiting).
- **E2E (Playwright, 20 tests):** every public route, hero/FAQ interaction, mobile navigation, blog listing/article/404/filtering, contact validation and the “no false success” path, canonical/OG/JSON-LD, unique titles, `robots.txt`, `sitemap.xml`, and server-rendered HTML without JavaScript.

---

## Deploy with Docker

The Compose file contains a single service — there is no database container, no migration step and no seed service.

```bash
cp .env.example .env
# Set SITE_URL (and optionally BALE_BOT_URL, CONTACT_WEBHOOK_URL).

docker compose up -d --build          # builds with SITE_URL from .env and starts on $APP_PORT
curl -fsS http://localhost:3000/api/health
```

- Multi-stage build; the runtime image contains only the standalone server, static assets, `public/` and the Markdown articles.
- Runs as the unprivileged `nextjs` user (uid 1001) with a `HEALTHCHECK` on `/api/health`.
- The app requires **no database** and starts with no external dependencies.
- Put nginx (or another TLS terminator) in front of the app: `docker/nginx.conf.example` has HTTPS, gzip, immutable caching for `/_next/static/`, forwarded client IPs and a localhost-only `/api/health`.

### Rebuilding for a new domain or bot link

`SITE_URL`, `BALE_BOT_URL` and verification tokens are compiled into the prerendered pages:

```bash
SITE_URL=https://sellerbot.example docker compose build --no-cache web
docker compose up -d web
```

### Updating

```bash
git pull
docker compose up -d --build
```

No database to back up; content is versioned in Git. Keep a backup of your `.env` and of the content repository.

---

## Known limitations

- Content is edited in the repository and requires a rebuild/deploy; there is no CMS.
- The contact rate limiter is per process. A single container is the documented deployment; behind multiple replicas, enforce the limit at the proxy/edge.
- No email notification is sent by the app itself — the webhook receiver decides what to do with submissions.
- Category filtering on `/blog` is client-side; all posts are always present in the HTML.
- The CSP permits inline scripts/styles as noted above.
- Persian only; there is no locale switcher.

---

## Note on history

Earlier revisions of this repository shipped a PostgreSQL/Prisma CMS with an admin panel. It was removed because the product only needs a marketing site. No database, schema, migration or admin code remains; Git history is the only record of that phase.

---

## License

Proprietary — all rights reserved by the project owner.

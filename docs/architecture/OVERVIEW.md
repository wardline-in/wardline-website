# Architecture overview

## Runtime shape

```
Browser ──HTTPS──▶ Cloudflare edge (wardline.in)
                     ├─ Static Assets  dist/client/*  (JS, CSS, images, favicon, og images, robots.txt)
                     └─ Worker         src/server.ts → TanStack Start handler
                           ├─ SSR for every page route
                           ├─ /sitemap.xml, /llms.txt (server routes)
                           └─ server function sendDemoRequest
                                 ├─ DEMO_RATE_LIMITER (Workers Rate Limiting)
                                 ├─ DB    (D1: demo_requests)
                                 └─ EMAIL (Email Service → DEMO_NOTIFY_TO)
```

- Requests for files that exist in `dist/client` are served by Static Assets without running the
  Worker. Everything else reaches the Worker.
- Pages are server-rendered on every request; there is no prerendering. Pages hold no
  per-request data, so prerendering is a possible later optimisation.
- The browser hydrates the page, then navigates client-side (TanStack Router) from there on.

## Routing

| Path           | File                             | Notes                                            |
| -------------- | -------------------------------- | ------------------------------------------------ |
| `/`            | `src/routes/index.tsx`           | Hero, previews, workflow                         |
| `/platform`    | `src/routes/platform.tsx`        | Module stories, isometric hospital render        |
| `/solutions`   | `src/routes/solutions.tsx`       | Team stories                                     |
| `/about`       | `src/routes/about.tsx`           | Company, leadership                              |
| `/contact`     | `src/routes/contact.tsx`         | Demo request form                                |
| `/demo`        | `src/routes/demo.tsx`            | Full-page bed demo and things to try             |
| `/privacy`     | `src/routes/privacy.tsx`         | Published, indexed, in sitemap                   |
| `/terms`       | `src/routes/terms.tsx`           | Draft, `noindex`, not in sitemap                 |
| `/sitemap.xml` | `src/routes/sitemap[.]xml.ts`    | Built from each route's `staticData.sitemap`     |
| `/llms.txt`    | `src/routes/llms[.]txt.ts`       | Site summary for AI agents, built from `site.ts` |
| anything else  | `__root.tsx` `notFoundComponent` | 404 status                                       |

`src/routes/__root.tsx` is the shell for every route. It holds the document head defaults,
Organization/WebSite JSON-LD, the font stylesheet, the skip link, Navbar, `PageTransition` and
Footer, plus the error and not-found components. Per-route head tags come from `pageHead()`
(`src/lib/page-head.ts`), which derives canonical and Open Graph URLs from `SITE_URL` and adds
breadcrumb JSON-LD. The Organization, WebSite, Wardline HMS and FAQ nodes are in
`src/lib/structured-data.ts`, built on the types in `src/lib/json-ld.ts`.

`src/server.ts` redirects www and trailing slashes to the canonical URL with one 301, and adds
`X-Robots-Tag: noindex` on every other host (workers.dev and previews).

## Server pieces

| File                                | Role                                                                                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/server.ts`                     | Worker entry (`main` in `wrangler.jsonc`). Wraps the TanStack handler, turns swallowed SSR crashes into the branded error page, adds security headers |
| `src/start.ts`                      | Request middleware: error page for thrown errors, CSRF check on server functions                                                                      |
| `src/lib/error-capture.ts`          | Keeps the last thrown error so `server.ts` can log a real stack                                                                                       |
| `src/lib/demo-request.ts`           | Zod schemas shared by browser and server                                                                                                              |
| `src/lib/demo-request.functions.ts` | `sendDemoRequest` server function (re-validates input)                                                                                                |
| `src/lib/demo-request.server.ts`    | `processDemoRequest` (pure, tested) and `submitDemoRequest` (binding wiring)                                                                          |
| `migrations/`                       | D1 schema                                                                                                                                             |
| `wrangler.jsonc`                    | Worker name, compatibility settings, bindings, vars                                                                                                   |
| `worker-configuration.d.ts`         | Generated binding and runtime types (`bun run cf-typegen`)                                                                                            |

## Component boundaries

| Folder                      | Holds                                                                                           | May import from                             |
| --------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `src/routes/`               | Page composition and head metadata only                                                         | everything below                            |
| `src/components/<page>/`    | Sections owned by one page (`home`, `platform`, `solutions`, `about`, `contact`)                | `site`, `dashboard`, `ui`, `content`, `lib` |
| `src/components/site/`      | Shared chrome and primitives (Navbar, Footer, Section, Reveal, Render3D, Parallax, CTAButtons…) | `ui`, `content`, `lib`                      |
| `src/components/dashboard/` | Product preview screens and kit, always inside `PreviewFrame`                                   | `content`, `lib`                            |
| `src/components/demo/`      | The interactive bed demo (real UI, keyboard-operable)                                           | `lib/bed-demo`, `content`                   |
| `src/components/ui/`        | shadcn/Radix primitives                                                                         | `lib/utils`                                 |
| `src/content/`              | Copy, navigation, sample data, legal text, visuals manifest                                     | `assets`                                    |
| `src/lib/`                  | Framework-free logic and tokens (motion, metadata, sitemap, validation)                         | —                                           |

## Styling

- Tailwind CSS v4 is configured in CSS (`src/styles.css`). There is no `tailwind.config.*`. The file holds:
  - `@theme` tokens: oklch colours, the font stacks, radii and shadows
  - the fluid `type-*` roles
  - `--dur-*`/`--ease-out` motion variables
  - keyframes and the reduced-motion gating
  - the `.ui-scale` rules that scale product previews by container width
- Sources are scanned from `src/` only (`@source "../src"`).
- Vite runs CSS through lightningcss (`css.transformer`).
- Fonts are Inter (body) and Manrope (display), loaded from Google Fonts. The tuned local fallback faces
  in `styles.css` limit layout shift while the web fonts load.

## Motion system

| Layer                | Used for                                                          | Where                                                               |
| -------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| CSS                  | First-paint text rise, ambient loops, hover lean (`.render-tilt`) | `src/styles.css` (reduced-motion gated)                             |
| Motion for React     | Scroll reveals, page enter, tab swaps                             | `Reveal`, `PageTransition`, tab components                          |
| GSAP + ScrollTrigger | Preview entrance timelines, workflow scroll progress, parallax    | `use-preview-motion.ts`, `use-workflow-progress.ts`, `Parallax.tsx` |

- Durations and easings come from `src/lib/motion.ts`. `MotionConfig reducedMotion="user"` makes
  Motion respect the OS setting.
- GSAP is loaded lazily through `loadGsap()` (browser-only and cached; a failed load retries on the
  next call).
- `watchLayout()` shares one ResizeObserver and debounces `ScrollTrigger.refresh()`.
- `Parallax` runs only at `(min-width: 1024px) and (prefers-reduced-motion: no-preference)`, and
  tears down when that stops matching.

## Assets

| Kind                              | Location         | Served as                                     |
| --------------------------------- | ---------------- | --------------------------------------------- |
| 3D renders (WebP, 2 widths)       | `src/assets/3d/` | `/assets/<name>-<hash>.webp`, immutable cache |
| Logo mark, founder portrait       | `src/assets/`    | same                                          |
| Favicon, share images, robots.txt | `public/`        | same path, revalidated each request           |

- `src/content/visuals.ts` is the manifest: each render's 1x/2x files, intrinsic size and alt text.
  `Render3D` turns it into an `<img>` with `srcSet`, reserved dimensions, lazy loading (or
  `priority` for a page's main visual) and decorative handling.
- To add a render: put both widths in `src/assets/3d/`, add an entry to `visuals.ts`, then use
  `<Render3D visual={visuals.x} />`.

## Testing

Vitest runs in jsdom (`vitest.config.ts`). The suites in `src/test/` cover:

- routing
- the bed-demo reducer
- demo-request validation and processing
- parallax lifecycle
- workflow progress

`cloudflare:workers` is aliased to a stub, so no test touches real bindings.

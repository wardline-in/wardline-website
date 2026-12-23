# Wardline website: agent and contributor guide

Marketing site for Wardline. TanStack Start (React 19, SSR) on Cloudflare Workers, built with Vite
and `@cloudflare/vite-plugin`. Commands are in `package.json`; layout and data flow are in
[docs/architecture/OVERVIEW.md](docs/architecture/OVERVIEW.md). Each rule below ends with its reason,
so an edge case can be judged against the reason.

## Architecture

- Routing is TanStack Router file routes in `src/routes/`; `routeTree.gen.ts` is generated, never edited. Why: the router owns that file.
- Shared header and footer live in `src/routes/__root.tsx` around `<Outlet />`; pages never render their own. Why: one navigation system for every route.
- Server code runs in workerd (Cloudflare's runtime) in dev, preview and production. Read bindings with `import { env } from "cloudflare:workers"` inside server-only code, imported lazily (`await import(...)`) from modules that tests also load. Why: the same code path everywhere, and Vitest (jsdom) cannot resolve `cloudflare:workers`.
- Bindings and vars are declared in `wrangler.jsonc`; after changing them run `bun run cf-typegen` and commit `worker-configuration.d.ts`. Every runtime secret name goes in `.env.example`. Why: CI fails when the generated types drift from the config.
- `src/server.ts` is the Worker entry: it renders the error page for crashed SSR and adds the security headers. Static files take their headers from `public/_headers`. Why: one place per response type.
- `src/start.ts` registers the error and CSRF middleware. Append to its arrays and keep both. Why: server functions are public endpoints.
- Canonical origin is `SITE_URL` in `src/lib/page-head.ts`; canonical, `og:url`, share images (`public/og/*.jpg`), JSON-LD and the sitemap derive from it, and every route sets `staticData.sitemap`. Why: one place to change the domain.
- Each indexed route takes its `lastmod` and `updated` date from `src/content/last-updated.ts`; change a date only when that page's content changes. Why: the sitemap, "Last updated" line, structured data and IndexNow all read it, and search engines ignore dates that always move.
- JSON-LD uses the typed nodes in `src/lib/json-ld.ts`; Wardline's own nodes are in `src/lib/structured-data.ts`. Mark up only what the page shows, with no price or rating until one is published. Why: markup that disagrees with the page is a penalty risk.
- `robots.txt` has no `Disallow` for pages that should stay out of search; they use `noindex`. Why: a crawler must fetch a page to see its `noindex`.
- Per-page metadata goes through `pageHead()` in `src/lib/page-head.ts`. Why: every route needs the same set of tags.

## Content

- Marketing copy, navigation items and placeholders live in `src/content/site.ts`; preview sample data in `src/content/sample-data.ts`. Why: copy and placeholders change in one place.
- Site copy states only what is true: no invented customers, statistics, testimonials or compliance claims. Why: brief restriction, and a healthcare audience checks.
- Section headings in `answers` and each team's `heading`/`intro` are a question answered in 40 to 60 words that make sense when quoted alone; a test checks the length. `/llms.txt` is generated from the same copy. Why: search and AI answers lift single passages.
- Official website, email and social profiles live in `contactDetails`/`socialLinks` in `src/content/site.ts`; social icons render only through `src/components/site/SocialLinks.tsx`. Why: every page shows the same destinations with the same new-tab and label behaviour.
- Legal text lives in `src/content/legal.ts`; `[[...]]` marks unconfirmed information. Draft routes stay `noindex` and out of the sitemap. Why: drafts must not read as approved policy.

## Components

- Page sections live in the folder of the page that owns them (`home/`, `platform/`, `solutions/`, `about/`, `contact/`); anything used by two pages moves to `site/`. `ui/` holds shadcn primitives, which stay close to upstream. Why: ownership is visible from the path.
- Product previews are real components in `src/components/dashboard/`, wrapped in `PreviewFrame`, which scales them with the `.ui-scale` rules in `src/styles.css`. Inside a preview use Tailwind spacing/text classes (they scale) and `text-2xs`/`text-3xs`, never fixed px or a nested `@container`. Why: previews scale by re-basing tokens on container width, with no JS.
- Platform module stories (`src/components/platform/`) and Solutions team stories (`src/components/solutions/`) take all copy, workflow-step coverage and problem-to-screen mapping from `modules`/`solutions` in `src/content/site.ts`, and show product UI only through `ScreenPreview`. Why: one source for claims, and no duplicate preview implementations.
- The interactive bed demo (`src/components/demo/`) is real, focusable UI, not a `PreviewFrame`; its state rules live in the pure reducer `src/lib/bed-demo.ts` and its sample data in `src/content/bed-demo-data.ts`. Why: visitors operate it, so it must be accessible and its rules testable without the DOM.
- Images are files in `src/assets/` imported through Vite (fingerprinted under `/assets/`). 3D renders are listed with sizes and alt text in `src/content/visuals.ts` (two WebP widths each, in `src/assets/3d/`) and shown only through `src/components/site/Render3D.tsx`. Why: reserved dimensions, lazy loading and motion limits stay in one place.

## Design system

- The teal/aqua palette, fonts, radii and spacing are tokens in `src/styles.css` (`@theme`, oklch). Use the tokens. Why: the visual identity is established; this codebase maintains it, it does not redesign it.
- Marketing headings, leads and eyebrows use the `type-*` roles in `src/styles.css` (`type-display`, `type-title`, `type-h2`, `type-h3`, `type-card`, `type-label`, `type-lead`, `type-eyebrow`); previews keep the `.ui-scale` tokens. Why: one fluid type scale keeps every page's hierarchy identical.
- Custom CSS goes inside `@layer components` or `@utility`. Why: unlayered rules beat every Tailwind utility; `.render-tilt` already overrides the `transition-*` utilities on workflow tiles this way.
- Tailwind scans every file under `src/`, comments included, so a class-like word in a comment ships CSS. Compare the built CSS when a change should be style-neutral. Why: the build is how appearance regressions show up.

## Motion and performance

- Motion timing, easing and presets live in `src/lib/motion.ts`, mirrored by the `--dur-*`/`--ease-out` variables in `src/styles.css`; durations elsewhere use those tokens (`duration-(--dur-standard)`). Why: one motion language for the whole site.
- Motion for React drives scroll reveals (`Reveal`/`RevealItem`), the page enter (`PageTransition`, the only page transition) and tab swaps; server-rendered content always uses `initial={false}`. Why: nothing may be hidden before hydration.
- GSAP + ScrollTrigger load only through `loadGsap()` and run only in the preview entrance timeline (`src/components/dashboard/use-preview-motion.ts`), the workflow progress (`src/components/home/use-workflow-progress.ts`) and `Parallax` (`src/components/site/Parallax.tsx`). Dashboard elements opt in with `data-anim`, `data-anim-bar`, `data-anim-fill`, `data-anim-clip`, `data-anim-donut` and `data-count`. Why: GSAP stays out of the first-load script, never executes on the server, and the timeline lives in one place.
- ScrollTrigger consumers call `watchLayout()` after `loadGsap()` and release it in cleanup. Why: one shared ResizeObserver, disconnected when unused.
- First-paint text animation (`TextReveal`, `.animate-rise-in`) and endless ambient loops are CSS inside the `prefers-reduced-motion: no-preference` block. Why: no hydration flash, and loops stay off the main thread.
- Content hidden until JavaScript runs needs a CSS failsafe that reveals it in every hidden state. Why: a stalled chunk must not leave the hero blank (the preview `armed` state lacks one today; see the backlog).
- Scroll drift goes through `Parallax`, hover lean through `.render-tilt`; every animation has a reduced-motion path. Why: motion limits stay in one place.
- Below-the-fold images are `loading="lazy"` with width and height; only a page's main visual gets `priority`. Why: layout stability and LCP.

## Accessibility

- Each preview is one `role="img"` with a descriptive label and `aria-hidden`, `data-nosnippet` contents. Why: sample UI must not pollute headings, tables or tab order, or be quoted as fact by search engines.
- One `h1` per page; decorative images get `alt=""` (Render3D `decorative`); every control is reachable and visible on keyboard focus. Why: WCAG 2.1 AA is the bar.
- Form errors are announced and tied to their fields; success shows only after the server confirms. Why: screen-reader users get the same outcome as everyone else.

## Demo requests (the only backend)

- The form validates in the browser and again in `sendDemoRequest` (`src/lib/demo-request.functions.ts`). `submitDemoRequest` applies the `DEMO_RATE_LIMITER` binding, then `processDemoRequest` stores the row in D1 (`DB`) and notifies the owner through Email Service (`EMAIL`, to the `DEMO_NOTIFY_TO` secret). Why: no confirmation without a stored request.
- One `requestId` per submission survives retries; a duplicate `request_id` counts as success with no second email; a filled honeypot (`website`) is stored flagged, never emailed. Why: no duplicate rows or inbox spam.
- Schema changes are new files in `migrations/` (never edit an applied one), applied with `wrangler d1 migrations apply`. Why: D1 records applied migrations by filename.

## Testing

- Pure logic (reducers, validation, request processing) gets a Vitest test in `src/test/`; inject dependencies rather than mocking modules. Why: tests run in jsdom without bindings.
- Before a pull request: `bun run typecheck`, `bun run lint`, `bun run test`, `bun run build`. For anything visual, also check it in `bun run preview` at phone, tablet and desktop widths with reduced motion on and off. Why: CI catches types and tests, not layout.

## Git and deployment

- `main` is production: every merge deploys to wardline.in through Cloudflare Workers Builds. Work on a branch and merge through a pull request with green CI. Why: a broken `main` is a broken site.
- History on `main` is never rewritten (no force-push, no rebase of pushed commits). Why: deploys and reviews refer to those commits.
- Keep secrets out of the repo: `.env` and `.dev.vars` are local only; production values are set with `wrangler secret put` or in the dashboard. Why: the repository is public.
- Treat pull request previews as production data: unless configured otherwise they share the D1 database and email recipient. Test the form on previews sparingly. Why: a preview submission can write a real row and send real mail.
- Wrangler deploys use the config the build generates (`.wrangler/deploy/config.json` → `dist/server/wrangler.json`); run `wrangler deploy` without `--config`. Why: `--config wrangler.jsonc` bypasses the build's redirect and ships an unbuilt Worker.

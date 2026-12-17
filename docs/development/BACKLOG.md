# Known issues and backlog

From the engineering audit of 2026-12-17. **[V]** marks an item confirmed by build output, a run or
code reading. **[A]** marks an inference that still needs a check in a browser or production.
Ordered by priority.

## Open

| #   | Priority | Issue                                                                                                                                                                                                                                                                                                                                    | Suggested fix                                                                                    |
| --- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 1   | Medium   | **Home hero preview can stay blank.** **[V]** The dashboard preview is hidden from first paint until GSAP plays it, which is intentional. The CSS failsafe covers only the `idle` state: if the GSAP chunk stalls in `armed`, the preview stays hidden. If hydration takes over 6 s, content that the failsafe revealed is hidden again. | Add a failsafe for `[data-preview="armed"]`, or reveal on a timeout from `use-preview-motion.ts` |
| 2   | Medium   | **No focus management on navigation.** **[V]** Client-side navigation neither moves focus nor announces the new page (`PageTransition.tsx`).                                                                                                                                                                                             | Focus `<main>` (or the `h1`) on path change, skipping the first render                           |
| 3   | Medium   | **Fonts come from Google Fonts.** **[V]** This is a render-blocking third-party request, and visitor IPs go to Google; that is also named in the privacy draft.                                                                                                                                                                          | Self-host Inter and Manrope woff2. The fallback metrics are already tuned                        |
| 4   | Medium   | **CSP covers framing only.** **[V]** There is no `script-src`/`style-src` policy: TanStack's hydration scripts are in-page and would need nonces.                                                                                                                                                                                        | Add nonce-based CSP via TanStack Start middleware, report-only first                             |
| 5   | Low      | **Workflow tiles snap instead of easing.** **[V]** `.render-tilt` is unlayered CSS, so it overrides the tiles' `transition-[opacity,filter,scale]` and they jump between muted and lit. Confirmed in the built CSS; not seen in a browser.                                                                                               | Move `.render-tilt` into `@layer components`, or merge the transition lists                      |
| 6   | Low      | **Hard-coded durations.** **[V]** Nine Tailwind `duration-200`/`duration-300` classes break the motion-token rule: CTAButtons ×2, SolutionsGrid, FeatureBentoGrid ×3, ProductShowcase, ModuleNav, BedDemo. GSAP durations in `use-preview-motion.ts` are literals too.                                                                   | Replace with `duration-(--dur-*)` and `DURATION.*`                                               |
| 7   | Low      | **Form fails outside a secure context.** **[V]** `crypto.randomUUID()` throws on a plain-http LAN URL or on Safari before 15.4, and the error is reported as "network".                                                                                                                                                                  | Fall back to `crypto.getRandomValues`, or label the error correctly                              |
| 8   | Low      | **Edited retries can be dropped.** **[V]** A retry reuses `requestId` even after the visitor edits fields. If the first attempt was stored but its response was lost, the edit is dropped silently.                                                                                                                                      | New `requestId` when fields change after a failure                                               |
| 9   | Low      | **Infrastructure without tests.** **[V]** `watchLayout`, the `loadGsap` retry, `countText`, the preview and workflow hooks, the form UI, and `pageHead`/sitemap have no tests. There is no coverage report.                                                                                                                              | Unit tests; `@vitest/coverage-v8`                                                                |
| 10  | Low      | **Unused code and dependencies.** **[V]** About 11 runtime dependencies (recharts, embla, cmdk, vaul, input-otp, react-day-picker, react-resizable-panels, sonner, date-fns, react-hook-form, @hookform/resolvers) and 38 of 46 shadcn `ui/*` files are unused. Unused-code lint is off.                                                 | Prune, then turn on `no-unused-vars` as a warning                                                |
| 11  | Low      | **Demo endpoint has no bot challenge.** **[A]** The rate limit is per location and approximate.                                                                                                                                                                                                                                          | Add Turnstile if spam appears                                                                    |
| 12  | Info     | **Footer year can mismatch on hydration.** **[V]** `new Date().getFullYear()` can differ between server and browser across a year or timezone boundary.                                                                                                                                                                                  | Ignore, or use a build-time constant                                                             |
| 13  | Info     | **Contact address is Gmail.** **[V]** The contact email is a Gmail address.                                                                                                                                                                                                                                                              | Product decision: use an `@wardline.in` address once Email Routing is set up                     |
| 14  | Info     | **Upgrade path for the Cloudflare plugin.** `@cloudflare/vite-plugin` 2.x moves configuration to `cloudflare.config.ts`.                                                                                                                                                                                                                 | Re-evaluate when the docs cover TanStack Start (see ADR 0001)                                    |

## Unverified (needs a browser pass)

- **[A]** Renders hidden at narrow widths (`hidden lg:block` with `loading="lazy"`) are not
  downloaded.
- **[A]** Parallax starts and stops correctly when resizing across 1024px.
- **[A]** The desktop nav fits between 1024 and about 1100px.
- **[A]** Product previews at the smallest container width: the `--u` floor of 0.5px needs a
  container of at least 280px.
- **[A]** Real-device LCP and CLS on the home page.

## Resolved in the Lovable exit (2026-12-17)

- The demo endpoint is rate-limited.
- Baseline security headers are sent.
- `vite preview` works.
- `inputValidator` is replaced by `validator`.
- `.env` is untracked.
- The orphan logo pointer is removed.
- The README is replaced.
- Images are self-hosted.
- The build no longer depends on Lovable.

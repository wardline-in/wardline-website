# 0001: Host on Cloudflare Workers, built with @cloudflare/vite-plugin 1.x

- Status: accepted
- Date: 2026-12-17

## Context

The site was built in Lovable. Its builds went through `@lovable.dev/vite-tanstack-config`,
which wrapped Nitro with the `cloudflare-module` preset. The project is leaving Lovable and will
deploy to Cloudflare from GitHub. Three things constrain the choice:

- Every page is server-rendered by TanStack Start.
- The demo form is a server function that needs storage, email and rate limiting.
- `vite preview` was broken under Nitro, because it looked for `dist/server` while Nitro wrote
  `.output/`.

## Decision

- Deploy one Worker with Static Assets.
- Build it with `@cloudflare/vite-plugin`, the adapter Cloudflare and TanStack document for
  TanStack Start, and remove Nitro.
- Pin the plugin to the maintained 1.x line (exact `1.72.2`). The Worker entry is `src/server.ts`,
  set as `main` in `wrangler.jsonc`.

## Alternatives considered

- **Keep Nitro `cloudflare-module`.** It builds today, but Nitro 3 is a beta, the preview flow was
  broken, and bindings are not available in `vite dev`, which runs in Node.
- **Cloudflare Pages.** The output is not static: SSR and server functions need a Worker. Pages
  would add a Functions layer for no gain.
- **@cloudflare/vite-plugin 2.x.** Released 2026-12-08. It stops reading `wrangler.jsonc` in favour
  of a new `cloudflare.config.ts` and `cf` CLI, and the official guides do not cover it yet.
  Revisit once the documentation catches up.

## Consequences

- **Dev parity:** dev, preview and production all run server code in workerd, and bindings work
  locally through Miniflare.
- **Preview fixed:** `vite preview` serves the real Worker build.
- **Scroll restoration:**
  - workerd resolves the `browser` export condition, so TanStack's server scroll-restoration
    script resolved to its client no-op.
  - A small resolve hook in `vite.config.ts` fixes this for builds.
  - Dev SSR still omits the script; the effect is cosmetic.
- **Lost Lovable defaults:**
  - `_headers` with an immutable cache for `/assets/*` is now in `public/_headers`.
  - The devtools source-tagging plugin is dropped (dev-only).
  - The sandbox port settings are replaced by `server.port` 8080.
- **Unchanged output:** built client CSS and chunks were byte-identical before and after the
  switch, checked by build diff.

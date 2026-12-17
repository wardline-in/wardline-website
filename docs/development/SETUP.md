# Development setup

## Requirements

| Tool    | Version      | Why                                                         |
| ------- | ------------ | ----------------------------------------------------------- |
| Node.js | 22 or newer  | Vite, Wrangler and workerd run on Node                      |
| bun     | 1.3 or newer | Package manager; `bun.lock` is the lockfile. CI pins 1.3.14 |
| Git     | any          |                                                             |

You don't need a Cloudflare account to develop: D1, rate limiting and email are simulated locally
by Miniflare, which `@cloudflare/vite-plugin` runs for you.

`bunfig.toml` turns on a 24-hour supply-chain guard, so bun will not install a package version
published less than a day ago.

## First run

```sh
bun install
cp .env.example .env
bunx wrangler d1 migrations apply wardline-website --local
bun run dev
```

Open http://localhost:8080.

- `.env` holds local secrets. Only `DEMO_NOTIFY_TO` exists today. Leave it empty to skip the
  notification step, or set any address to see the simulated email in the terminal.
- `wrangler d1 migrations apply … --local` creates the local SQLite database under
  `.wrangler/state/`. Run it again after pulling a new migration.

## Everyday commands

```sh
bun run dev          # HMR dev server; SSR + server functions run in workerd
bun run typecheck    # tsc --noEmit
bun run lint         # ESLint + Prettier rules
bun run test         # Vitest once (bun run test:watch to watch)
bun run build        # production build into dist/
bun run preview      # serve dist/ in workerd, like production
```

Run all four checks before opening a pull request: typecheck, lint, test and build. CI runs the
same four.

## Working with the backend locally

Inspect stored demo requests:

```sh
bunx wrangler d1 execute wardline-website --local \
  --command "select request_id, work_email, suspected_spam, created_at from demo_requests order by created_at desc"
```

- **Email:** when `DEMO_NOTIFY_TO` is set, each stored request logs `send_email binding called with
MessageBuilder` and the message headers in the dev-server output. Nothing is sent.
- **Rate limit:** 5 submissions per minute per IP. Locally all requests share one key, so a burst of
  test submissions starts failing after the fifth. Wait a minute, or restart the dev server.
- **New migration:** `bunx wrangler d1 migrations create wardline-website <name>`, write the SQL,
  then apply it with `--local`.
- **Changed bindings or vars in `wrangler.jsonc`:** run `bun run cf-typegen` and commit
  `worker-configuration.d.ts`.

## Debugging

- **Server logs** (SSR, server functions, `console.*` in Worker code) print in the terminal that
  runs `bun run dev` or `bun run preview`.
- **`bun run preview` uses the env file copied at build time** (`dist/server/.dev.vars`). Rebuild
  after editing `.env`.
- **Local Explorer:** with the dev server running, Miniflare's binding explorer is served under
  `/cdn-cgi/local/explorer`.
- **Motion:** in dev, `window.__gsap` exposes `{ gsap, ScrollTrigger }` once GSAP has loaded. Use it
  to inspect timelines in the console.
- **Reduced motion:** test with the OS setting or Chrome DevTools → Rendering → "Emulate CSS
  prefers-reduced-motion".
- **Route tree:** `src/routeTree.gen.ts` regenerates on dev/build. If routes seem missing, restart
  the dev server.

## Known local differences from production

- **Scroll restoration:** dev SSR leaves out TanStack's in-page scroll-restoration script. Builds
  include it; `vite.config.ts` explains why.
- **No edge headers:** Cloudflare zone settings (Always Use HTTPS, edge caching, compression) are
  not applied locally.

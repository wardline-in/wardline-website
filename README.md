# Wardline website

Marketing website for [Wardline](https://wardline.in), a healthcare technology platform for hospital
operations, clinical workflows and patient management. It presents the platform, its modules and
the teams it serves, shows interactive product previews, and takes demo requests.

## Technology

| Area        | Choice                                                                           |
| ----------- | -------------------------------------------------------------------------------- |
| Framework   | [TanStack Start](https://tanstack.com/start) (React 19, server-side rendering)   |
| Routing     | TanStack Router file routes in `src/routes/`                                     |
| Build       | Vite 8 with `@cloudflare/vite-plugin` (the server runs in workerd in every mode) |
| Styling     | Tailwind CSS v4 (CSS-first config in `src/styles.css`), shadcn/Radix primitives  |
| Motion      | Motion for React, GSAP + ScrollTrigger (lazy-loaded), CSS keyframes              |
| Hosting     | Cloudflare Workers with Static Assets                                            |
| Data        | Cloudflare D1 (demo requests), Email Service (owner notification)                |
| Tests       | Vitest + Testing Library (jsdom)                                                 |
| Package mgr | [bun](https://bun.sh) (`bun.lock` is authoritative)                              |

## Prerequisites

- Node.js 22 or newer (Vite and Wrangler run on Node)
- bun 1.3 or newer
- A Cloudflare account only for deploying or for real email sends; local development does not need one

## Getting started

```sh
bun install
cp .env.example .env                                   # optional: set DEMO_NOTIFY_TO
bunx wrangler d1 migrations apply wardline-website --local
bun run dev                                            # http://localhost:8080
```

The local D1 database and simulated email live under `.wrangler/`. Details:
[docs/development/SETUP.md](docs/development/SETUP.md).

## Commands

| Command              | What it does                                                     |
| -------------------- | ---------------------------------------------------------------- |
| `bun run dev`        | Dev server with HMR; SSR and server functions run in workerd     |
| `bun run build`      | Production build into `dist/` (client assets + Worker)           |
| `bun run preview`    | Serve the production build locally in workerd                    |
| `bun run typecheck`  | `tsc --noEmit`                                                   |
| `bun run lint`       | ESLint (includes Prettier)                                       |
| `bun run test`       | Vitest, once                                                     |
| `bun run format`     | Prettier, write                                                  |
| `bun run cf-typegen` | Regenerate `worker-configuration.d.ts` after editing bindings    |
| `bun run deploy`     | Build and deploy with Wrangler (normally CI does this; see docs) |

## Project structure

```
src/
  routes/        File routes (one file per URL) and the root shell (__root.tsx)
  components/
    site/        Shared site chrome and primitives: Navbar, Footer, Render3D, Parallax, Reveal…
    home/ platform/ solutions/ about/ contact/   Page sections, grouped by the page that owns them
    dashboard/   Product-preview UI rendered inside PreviewFrame
    demo/        Interactive bed-management demo (real, focusable UI)
    ui/          shadcn/Radix primitives
  content/       Copy, navigation, sample data, legal text, 3D visual manifest
  lib/           Motion tokens, page metadata, sitemap, demo-request logic, utilities
  hooks/         Shared React hooks
  assets/        Images imported through Vite (fingerprinted at build)
  test/          Vitest suites
  server.ts      Worker entry: SSR error handling and security headers
  start.ts       TanStack Start middleware (errors, CSRF)
  styles.css     Design tokens, type scale, motion variables, preview scaling
public/          Files served as-is (favicon, share images, robots.txt, _headers)
migrations/      D1 schema migrations
docs/            Architecture, development, deployment and decision records
```

## Contributing

1. Branch from `main` (`feat/…`, `fix/…`, `chore/…`).
2. Make small, focused commits. Run `bun run typecheck && bun run lint && bun run test && bun run build`.
3. Open a pull request. CI must pass, and each pull request gets a Cloudflare preview URL.
4. Merge to `main`; Cloudflare deploys production automatically.

Read [AGENTS.md](AGENTS.md) for the project's conventions before changing code. It applies to people
and to coding agents.

## Documentation

- [Architecture overview](docs/architecture/OVERVIEW.md)
- [Development setup](docs/development/SETUP.md)
- [Known issues and backlog](docs/development/BACKLOG.md)
- [Cloudflare deployment](docs/deployment/CLOUDFLARE.md)
- [Domain: wardline.in](docs/deployment/DOMAIN.md)
- [Decision records](docs/decisions/)

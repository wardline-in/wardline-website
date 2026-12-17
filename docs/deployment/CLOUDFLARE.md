# Cloudflare deployment

## Target: Workers with Static Assets

The site deploys as **one Cloudflare Worker** named `wardline-website`, with its client build
attached as Static Assets. Pages is not used. [ADR 0001](../decisions/0001-cloudflare-workers-vite-plugin.md)
explains why. In short, every page is server-rendered, and the demo form needs server functions
and bindings, so a static Pages deployment cannot serve the site.

| Piece                 | Source                                                                    |
| --------------------- | ------------------------------------------------------------------------- |
| Worker code           | `dist/server/index.js`, built from `src/server.ts`                        |
| Static assets         | `dist/client/` (served without running the Worker)                        |
| Config used to deploy | `dist/server/wrangler.json`, generated from `wrangler.jsonc` by the build |
| D1 database           | `wardline-website` (binding `DB`)                                         |
| Email Service         | binding `EMAIL`, sender `notifications@wardline.in`                       |
| Rate limiting         | binding `DEMO_RATE_LIMITER` (5 per 60 s per IP, per location)             |
| Secret                | `DEMO_NOTIFY_TO` (inbox for demo-request notifications)                   |

## One-time setup

You need a Cloudflare account with the `wardline.in` zone; the zone already uses Cloudflare
nameservers. Each step below is done once.

1. **Log in:** `bunx wrangler login`, then check the account with `bunx wrangler whoami`.
2. **Create the D1 database:** `bunx wrangler d1 create wardline-website`. Copy the printed
   `database_id` into `wrangler.jsonc`, replacing the all-zero placeholder, and commit it. The id
   is not a secret.
3. **Apply the schema:** `bunx wrangler d1 migrations apply wardline-website --remote`.
4. **Onboard email:**
   - In the dashboard, go to **Compute → Email Service**.
   - Onboard `wardline.in` for sending; Cloudflare adds the DNS records it needs.
   - Add the notification inbox under **Email Routing → Destination addresses**, then confirm the
     verification email.

   On the Workers Free plan, Email Service sends only to verified destination addresses, which is
   all this site needs. Email Sending is in beta.

5. **Set the secret:** `bunx wrangler secret put DEMO_NOTIFY_TO`, and paste the verified inbox
   address.
6. **Pick a rate-limit namespace:** `namespace_id` `"1001"` must be unique within the account.
   Change it if it is already in use.
7. **Connect GitHub (Workers Builds):**
   - Go to **Workers & Pages → Create → Import a repository**, choose `wardline-in/wardline-website`,
     and keep the Worker name `wardline-website` (it must match `name` in `wrangler.jsonc`).
   - Build command: `bun run build`
   - Deploy command: `npx wrangler deploy`
   - Production branch: `main`
   - Turn on **Builds for non-production branches**, with deploy command
     `npx wrangler versions upload`.
   - No build-time variables are needed: the client bundle reads no `VITE_*` values.
8. **Add the custom domain:** follow [DOMAIN.md](DOMAIN.md).

## Preview and production

| Event                          | What happens                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Pull request opened or updated | GitHub Actions CI validates. Workers Builds uploads a new **version** (not deployed) and comments a preview URL on the PR |
| Merge to `main`                | Workers Builds builds and runs `wrangler deploy`: the new version takes 100% of traffic                                   |

- **Preview data is live data.** Preview versions run with the production bindings: the same D1
  database, the same email recipient and the same rate limiter. A form test on a preview stores a
  real row and sends a real email. If that becomes a problem, add a `staging` environment in
  `wrangler.jsonc` with its own D1 database, and build previews with `CLOUDFLARE_ENV=staging`.
- **Manual deploy:** `bun run deploy` builds and deploys from your machine, which needs
  `wrangler login`.
- **Always deploy from the build output:**
  - Never pass `--config wrangler.jsonc`.
  - The build writes `.wrangler/deploy/config.json`, which points Wrangler at
    `dist/server/wrangler.json`.
  - If build and deploy run in separate CI jobs, carry `dist/` and `.wrangler/deploy/` together.

## Environment configuration

| Name                               | Kind     | Where set                             | Used by                    |
| ---------------------------------- | -------- | ------------------------------------- | -------------------------- |
| `DEMO_NOTIFY_TO`                   | secret   | `wrangler secret put`; locally `.env` | `submitDemoRequest` notify |
| `DEMO_NOTIFY_FROM`                 | var      | `wrangler.jsonc` → `vars`             | sender address             |
| `DB`, `EMAIL`, `DEMO_RATE_LIMITER` | bindings | `wrangler.jsonc`                      | `submitDemoRequest`        |

Variables in `wrangler.jsonc` overwrite dashboard edits on every deploy. Change them in the file.

## Rollback

- **Code:**
  - Dashboard: **Workers & Pages → wardline-website → Deployments**. Pick a previous version and
    choose **Rollback**.
  - CLI: run `bunx wrangler deployments list`, then `bunx wrangler rollback <version-id>`.
- **Effect:** rollback is instant and does not rebuild. The next merge to `main` deploys forward
  again, so revert the bad commit on `main` too.
- **Data:** a rollback never touches D1.
  - Write migrations so the previous Worker version still works against the new schema: add
    columns, never rename or drop them in the same release.
  - To recover data, D1 Time Travel restores to a point within the retention window:
    `bunx wrangler d1 time-travel restore wardline-website --timestamp=<ISO-8601>`.
- **Secrets:** re-set with `wrangler secret put`. Secrets are not versioned with deployments.

## Checks after each production deploy

```sh
curl -sI https://wardline.in/ | grep -iE "^HTTP|strict-transport|x-frame|content-security"
curl -s https://wardline.in/sitemap.xml | head
curl -s https://wardline.in/robots.txt
```

- Watch **Workers & Pages → wardline-website → Logs**; observability is turned on in
  `wrangler.jsonc`.
- After any backend change, submit the contact form once and confirm the email arrives.

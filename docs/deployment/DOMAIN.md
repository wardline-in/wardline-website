# Domain: wardline.in

## Current state (2026-12-17)

- The zone is on Cloudflare: nameservers `davina.ns.cloudflare.com` and
  `hans.ns.cloudflare.com`, Free plan.
- `wardline.in` and `www.wardline.in` are **custom domains of the `wardline-website` Worker**,
  declared in `routes` in `wrangler.jsonc`. Cloudflare manages their DNS records and certificates;
  there are no hand-made A or CNAME records for them.
- Other hosts in the zone belong to other systems. Leave them alone from this repo:
  - `api.wardline.in` and `app.wardline.in` are CNAMEs to Railway. They are DNS-only, not proxied,
    so zone TLS settings don't apply to them.
  - The Email Sending records for this site are on `cf-bounce.wardline.in` and
    `_dmarc.wardline.in` (see CLOUDFLARE.md).

## Target architecture

| Hostname          | Serves                                                             |
| ----------------- | ------------------------------------------------------------------ |
| `wardline.in`     | Canonical origin: the `wardline-website` Worker                    |
| `www.wardline.in` | 301 redirect to `https://wardline.in` with the same path and query |
| `*.workers.dev`   | The Worker's own URL; preview versions live here                   |

The code treats `https://wardline.in`, with no `www` and no trailing slash, as canonical.
`SITE_URL` in `src/lib/page-head.ts` sets this, and from it come:

- canonical links and `og:url`
- absolute share-image URLs
- JSON-LD
- `sitemap.xml`

`public/robots.txt` points to `https://wardline.in/sitemap.xml`. To change the domain, edit
`SITE_URL` and `robots.txt` together.

## DNS and routing setup

Both hostnames are declared in `wrangler.jsonc`, so every deploy keeps them attached:

```jsonc
"routes": [
  { "pattern": "wardline.in", "custom_domain": true },
  { "pattern": "www.wardline.in", "custom_domain": true },
],
```

1. **Attach or re-attach:** after a build, run `bunx wrangler triggers deploy`. This applies routes
   without uploading code. A normal `wrangler deploy` applies them too.
2. **www → apex:** `src/server.ts` answers any `www.wardline.in` request with a 301 to the same path
   and query on `https://wardline.in` (tested in `src/test/server-redirect.test.ts`). Static files
   on `www` are served without running the Worker, so they don't redirect. That is harmless:
   pages redirect, and canonical tags point at the apex. A zone Redirect Rule would also cover
   static files, but it lives outside the repo.
3. **Email Service records:** onboarding `wardline.in` for sending adds SPF/DKIM (and, for Email
   Routing, MX) records. Before accepting them, check whether `wardline.in` already receives mail
   somewhere else. MX records from Email Routing would take over that mail.

## HTTPS

Zone settings under **SSL/TLS** (all four confirmed or set on 2026-12-17; minimum TLS raised from 1.0):

| Setting                  | Value         |
| ------------------------ | ------------- |
| Encryption mode          | Full (strict) |
| Always Use HTTPS         | On            |
| Minimum TLS version      | 1.2           |
| Automatic HTTPS Rewrites | On            |

- The Worker already sends `Strict-Transport-Security: max-age=31536000`, without
  `includeSubDomains` or `preload`.
- Add `includeSubDomains` only once every `*.wardline.in` host serves HTTPS, including the
  Railway-hosted `api.` and `app.` subdomains.
- Submit to the HSTS preload list only after that has been stable for months; leaving the list is
  slow.

## Verification

- **Google Search Console:** add a Domain property for `wardline.in`, add the TXT record Google
  gives you to the zone, then submit `https://wardline.in/sitemap.xml`.
- **Bing Webmaster Tools:** import from Search Console, or verify with its own TXT record.
- **IndexNow:** `.github/workflows/indexnow.yml` tells Bing and its partners which pages changed after
  each production deploy. It needs no secret: the key is public, in `public/<key>.txt` and
  `src/lib/indexnow.ts`. Preview what it would send with `bun scripts/indexnow.ts`; submit every page
  again by running the workflow by hand after clearing its cache.
- **AI crawlers:** `robots.txt` allows them, but Cloudflare can still block them at the edge. Check
  AI Crawl Control and the "Block AI bots" setting for the zone.

## Operational checks (after go-live and after DNS changes)

```sh
dig +short wardline.in                       # Cloudflare anycast IPs
curl -sI http://wardline.in/                 # 301 → https://wardline.in/
curl -sI https://www.wardline.in/platform    # 301 → https://wardline.in/platform
curl -sI https://wardline.in/platform/       # 301 → https://wardline.in/platform
curl -sI https://wardline.in/ | grep -i x-robots-tag    # prints nothing: the live site is indexable
curl -sI https://wardline-website.wardline-in.workers.dev/ | grep -i x-robots-tag    # noindex
curl -s https://wardline.in/robots.txt       # no Cloudflare-managed block added
curl -s https://wardline.in/llms.txt | head -3
curl -sI https://wardline.in/                # 200, strict-transport-security present
curl -s https://wardline.in/ | grep -o '<link rel="canonical"[^>]*>'
curl -s https://wardline.in/sitemap.xml      # seven URLs with dates, all https://wardline.in/…
curl -sI https://wardline.in/og/home.jpg     # 200 image/jpeg
```

- Check the share preview with each platform's link inspector (LinkedIn Post Inspector, the
  Facebook Sharing Debugger).
- Check that `/privacy` and `/terms` return `<meta name="robots" content="noindex, follow">` until
  the legal text is approved.

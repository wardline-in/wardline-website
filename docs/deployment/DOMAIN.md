# Domain: wardline.in

## Current state (verified 2026-12-17)

- The nameservers are `davina.ns.cloudflare.com` and `hans.ns.cloudflare.com`, so the zone is on
  Cloudflare.
- `wardline.in` has no A or AAAA record, and `www.wardline.in` does not resolve. Nothing is live,
  so connecting the Worker cannot break an existing site.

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

Do this only when ready to go live. It changes production DNS.

1. **Connect the apex:**
   - In **Workers & Pages → wardline-website → Settings → Domains & Routes**, add the custom domain
     `wardline.in`.
   - Cloudflare creates the proxied DNS record and the edge certificate. You don't create an A
     record yourself.
2. **Connect `www`:**
   - Add the custom domain `www.wardline.in` to the same Worker. This gives the hostname DNS and a
     certificate.
   - Then go to **Rules → Redirect Rules** and create a rule: when the hostname equals
     `www.wardline.in`, do a dynamic redirect to
     `concat("https://wardline.in", http.request.uri.path)`.
   - Status 301, preserve the query string.
3. **Email Service records:** onboarding `wardline.in` for sending adds SPF/DKIM (and, for Email
   Routing, MX) records. Before accepting them, check whether `wardline.in` already receives mail
   somewhere else. MX records from Email Routing would take over that mail.

## HTTPS

Set these under **SSL/TLS**:

| Setting                  | Value         |
| ------------------------ | ------------- |
| Encryption mode          | Full (strict) |
| Always Use HTTPS         | On            |
| Minimum TLS version      | 1.2           |
| Automatic HTTPS Rewrites | On            |

- The Worker already sends `Strict-Transport-Security: max-age=31536000`, without
  `includeSubDomains` or `preload`.
- Add `includeSubDomains` only once every `*.wardline.in` host serves HTTPS.
- Submit to the HSTS preload list only after that has been stable for months; leaving the list is
  slow.

## Verification

- **Google Search Console:** add a Domain property for `wardline.in`, add the TXT record Google
  gives you to the zone, then submit `https://wardline.in/sitemap.xml`.
- **Bing Webmaster Tools:** import from Search Console, or verify with its own TXT record.

## Operational checks (after go-live and after DNS changes)

```sh
dig +short wardline.in                       # Cloudflare anycast IPs
curl -sI http://wardline.in/                 # 301 → https://wardline.in/
curl -sI https://www.wardline.in/platform    # 301 → https://wardline.in/platform
curl -sI https://wardline.in/                # 200, strict-transport-security present
curl -s https://wardline.in/ | grep -o '<link rel="canonical"[^>]*>'
curl -s https://wardline.in/sitemap.xml      # five URLs, all https://wardline.in/…
curl -sI https://wardline.in/og/home.jpg     # 200 image/jpeg
```

- Check the share preview with each platform's link inspector (LinkedIn Post Inspector, the
  Facebook Sharing Debugger).
- Check that `/privacy` and `/terms` return `<meta name="robots" content="noindex, follow">` until
  the legal text is approved.

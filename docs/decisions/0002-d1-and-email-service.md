# 0002: Store demo requests in D1 and notify through Cloudflare Email Service

- Status: accepted
- Date: 2026-12-17

## Context

The demo form stored rows in a Supabase database run by Lovable Cloud (`*.lovable.cloud`). It
emailed the owner through `@lovable.dev/email-js`, authenticated with `LOVABLE_API_KEY`. Both
stop working once the project leaves Lovable. The endpoint was also public, with only a honeypot
and CSRF protection against abuse.

## Decision

- **Storage:** Cloudflare D1, binding `DB`. Table `demo_requests` is defined in
  `migrations/0001_create_demo_requests.sql` with the same columns. `request_id` is UNIQUE, and
  the insert uses `ON CONFLICT DO NOTHING`; zero changed rows means duplicate.
- **Notification:** Cloudflare Email Service `send_email` binding `EMAIL`, using the structured
  `send()` API. The sender is `notifications@wardline.in`, restricted with
  `allowed_sender_addresses`; the recipient is the `DEMO_NOTIFY_TO` secret.
- **Abuse:** Workers Rate Limiting binding `DEMO_RATE_LIMITER`, 5 requests per 60 s, keyed by
  `cf-connecting-ip`.
- `processDemoRequest` and its rules are unchanged: store first, then notify, duplicate counts as
  success, spam-trap rows are never emailed. Only the injected dependencies changed.

## Alternatives considered

- **Own Supabase project + an email API (for example Resend).** This keeps Postgres, but adds two
  external vendors, their keys, and a database client in the Worker.
- **Keep Lovable Cloud.** It would leave a runtime dependency on the platform being removed.

## Consequences

- No new runtime npm dependencies. `@supabase/supabase-js`, `@lovable.dev/email-js`, drizzle and
  `postgres` are removed.
- **Data:** demo requests already stored in Lovable Cloud are not migrated automatically. Export
  them from Lovable before the project is closed.
- **Email limits:**
  - Email Sending is in beta.
  - On the Workers Free plan it delivers only to verified destination addresses, which is enough
    for owner notifications.
  - `wardline.in` must be onboarded to Email Service.
- **Rate limiter:** approximate and per Cloudflare location. It stops floods, not a distributed
  bot. Turnstile remains an option if spam appears.
- **Previews:** previews likely share the production bindings; check on the first preview (see CLOUDFLARE.md).
- **Legal copy:** the privacy draft now names Cloudflare as host, database and email provider.
  This needs legal review.

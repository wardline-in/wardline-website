import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { SITE_URL } from "./lib/page-head";
import { noindexOffCanonicalHost } from "./lib/robots-header";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Baseline headers for every Worker response (pages, server functions, sitemap). They do not
// restrict scripts or styles; a script/style CSP needs nonces for TanStack's in-page hydration
// scripts and is tracked separately. Static files get theirs from public/_headers.
const SECURITY_HEADERS: Record<string, string> = {
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
  "content-security-policy":
    "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

function withSecurityHeaders(response: Response): Response {
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!secured.headers.has(name)) secured.headers.set(name, value);
  }
  return secured;
}

// Cloudflare compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
const canonicalHost = new URL(SITE_URL).host;

/**
 * One permanent redirect to the canonical address of a page: www (routed to this Worker so it has
 * DNS and a certificate) goes to the bare domain, and trailing slashes are dropped. Without the
 * latter the router answers "/platform/" with a temporary 307. Static files are served before the
 * Worker runs, so only pages redirect. Form posts and server functions keep their exact path.
 */
function redirectToCanonicalUrl(request: Request): Response | undefined {
  const url = new URL(request.url);
  const requested = url.href;
  if (url.host === `www.${canonicalHost}`) {
    url.host = canonicalHost;
    url.protocol = "https:";
  }
  const isPageRequest =
    (request.method === "GET" || request.method === "HEAD") &&
    !url.pathname.startsWith("/_serverFn/");
  if (isPageRequest) url.pathname = url.pathname.replace(/\/+$/, "") || "/";
  if (url.href === requested) return undefined;
  return withSecurityHeaders(Response.redirect(url.href, 301));
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = redirectToCanonicalUrl(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return noindexOffCanonicalHost(
        request,
        withSecurityHeaders(await normalizeCatastrophicSsrResponse(response)),
      );
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};

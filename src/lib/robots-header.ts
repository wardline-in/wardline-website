import { SITE_URL } from "./page-head";

/** Keeps public copies of the site (workers.dev and branch previews) out of search results. */
export function noindexOffCanonicalHost(request: Request, response: Response): Response {
  if (new URL(request.url).host !== new URL(SITE_URL).host) {
    response.headers.set("x-robots-tag", "noindex");
  }
  return response;
}

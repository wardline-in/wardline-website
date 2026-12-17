# 0003: Keep site images in the repository as Vite assets

- Status: accepted
- Date: 2026-12-17

## Context

Lovable stored every site image in its own object storage. The repository held only
`*.asset.json` pointers to `/__l5e/assets-v1/...` URLs, which only Lovable's hosting serves (the
preview hosts returned 401). Off Lovable, all 38 used images 404:

- 36 3D renders
- the logo mark
- the founder portrait

## Decision

- Export the files from Lovable and verify each one byte-for-byte against the size in its
  pointer. Commit them next to where the pointers were (`src/assets/`, `src/assets/3d/`), and
  import them as ordinary Vite assets.
- `visuals.ts` keeps its shape, so `Render3D` and its callers are unchanged.

## Consequences

- The site has no external image host. Images are fingerprinted under `/assets/` and cached
  immutably by `public/_headers`.
- The repository grows by about 0.9 MB. That is fine at this size. Revisit (R2, or Cloudflare
  Images) if the media library grows substantially.
- The unused full-size `wardline-mark.png` was dropped. The exported file stays outside the
  repository.

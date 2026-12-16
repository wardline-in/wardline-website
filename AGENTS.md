<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Routing is TanStack Router file routes in `src/routes/`; the brief asked for React Router, which this stack does not support. Why: the template's router is fixed.
- Shared header and footer live in `src/routes/__root.tsx` around `<Outlet />`; pages never render their own. Why: one navigation system for every route.
- Marketing copy, navigation items and placeholders live in `src/content/site.ts`; preview sample data in `src/content/sample-data.ts`. Why: copy and placeholders change in one place.
- Product previews are real components in `src/components/dashboard/`, wrapped in `PreviewFrame`, which scales them with the `.ui-scale` rules in `src/styles.css`. Inside a preview use Tailwind spacing/text classes (they scale) and `text-2xs`/`text-3xs`, never fixed px or a nested `@container`. Why: previews scale by re-basing tokens on container width, with no JS.
- Each preview is one `role="img"` with a descriptive label and `aria-hidden` contents. Why: sample UI must not pollute headings, tables or tab order.
- Per-page metadata goes through `pageHead()` in `src/lib/page-head.ts`. Why: every route needs the same set of tags.
- The demo form validates in the browser and again in `sendDemoRequest`; `processDemoRequest` (`src/lib/demo-request.server.ts`) stores the row in `demo_requests` (service role only), then calls `notifyOwner`. Success shows only on `ok: true`; one `requestId` per submission survives retries. Why: no confirmation without a stored request, no duplicate rows.
- The interactive bed demo (`src/components/demo/`) is real, focusable UI, not a `PreviewFrame`; its state rules live in the pure reducer `src/lib/bed-demo.ts` (tested in `src/test/bed-demo.test.ts`) and its sample data in `src/content/bed-demo-data.ts`. Why: visitors operate it, so it must be accessible and its rules testable without the DOM.
- No invented customers, statistics, testimonials or compliance claims in site copy. Why: brief restriction.
- Motion timing, easing and presets live in `src/lib/motion.ts`, mirrored by the `--dur-*`/`--ease-out` variables in `src/styles.css`; never hard-code a duration elsewhere. Why: one motion language for the whole site.
- Motion for React drives scroll reveals (`Reveal`/`RevealItem`), the page enter (`PageTransition`, the only page transition) and tab swaps; server-rendered content always uses `initial={false}`. Why: nothing may be hidden before hydration.
- GSAP + ScrollTrigger are loaded only through `loadGsap()` and used only for the preview entrance timeline in `src/components/dashboard/use-preview-motion.ts` the scroll-linked workflow progress in `src/components/home/use-workflow-progress.ts` and the `Parallax` wrapper in `src/components/site/Parallax.tsx`; dashboard elements opt in with `data-anim`, `data-anim-bar`, `data-anim-fill`, `data-anim-clip`, `data-anim-donut` and `data-count`. Why: keeps GSAP out of the server bundle and the timeline in one place.
- First-paint text animation (`TextReveal`, `.animate-rise-in`) and endless ambient loops are CSS inside the `prefers-reduced-motion: no-preference` block. Why: no hydration flash, and loops stay off the main thread.
- Official website, email and social profiles live in `contactDetails`/`socialLinks` in `src/content/site.ts`; social icons render only through `src/components/site/SocialLinks.tsx`. Why: every page shows the same destinations with the same new-tab and label behaviour.
- Platform module stories (`src/components/platform/`) and Solutions team stories (`src/components/solutions/`) take all copy, workflow-step coverage and problem-to-screen mapping from `modules`/`solutions` in `src/content/site.ts`, and show product UI only through `ScreenPreview`. Why: one source for claims, and no duplicate preview implementations.
- Marketing headings, leads and eyebrows use the `type-*` roles in `src/styles.css` (`type-display`, `type-title`, `type-h2`, `type-h3`, `type-card`, `type-label`, `type-lead`, `type-eyebrow`), never ad-hoc size/leading/tracking stacks; previews keep the `.ui-scale` tokens. Why: one fluid type scale keeps every page's hierarchy identical.
- `src/start.ts` deliberately omits `attachSupabaseAuth`; re-add it with the first sign-in feature. Why: it pulls the database client into every first page load.
- Canonical origin is `SITE_URL` in `src/lib/page-head.ts`; canonical, `og:url`, share images (`public/og/*.jpg`), JSON-LD and the sitemap derive from it, and every route sets `staticData.sitemap`. Why: one place to change the domain.
- Legal text lives in `src/content/legal.ts`; `[[...]]` marks unconfirmed information. Draft routes stay `noindex` and out of the sitemap. Why: drafts must not read as approved policy.
- ScrollTrigger consumers call `watchLayout()` after `loadGsap()` and release it in cleanup. Why: one shared ResizeObserver, disconnected when unused.
- 3D renders are listed with their sizes and alt text in `src/content/visuals.ts` (pointers in `src/assets/3d/`, two WebP widths each) and shown only through `src/components/site/Render3D.tsx`; scroll drift goes through `Parallax`, hover lean through `.render-tilt`. Why: reserved dimensions, lazy loading and motion limits stay in one place.

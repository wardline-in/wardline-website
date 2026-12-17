# Wardline visual depth and 3D enhancement

## What the audit found

I looked at every page at desktop width. These sections are text-only and feel empty or flat:

| Page      | Section                                                               | What is missing                                           |
| --------- | --------------------------------------------------------------------- | --------------------------------------------------------- |
| Home      | "Technology that brings healthcare together."                         | Text and three small icons in a tall white band           |
| Home      | Clinical Operations, Billing and Department cards in the feature grid | Three near-identical text cards in a row                  |
| Home      | "Every workflow, working together."                                   | Six small flat icons on a line                            |
| Home      | "Built for the people who keep healthcare moving."                    | Four identical text columns                               |
| Home      | "Built with healthcare operations in mind."                           | Empty left half under the heading                         |
| Platform  | Opening block                                                         | Right half of the page is blank                           |
| Platform  | "How a visit moves through the platform."                             | Same flat icon row as the homepage                        |
| Solutions | Opening block                                                         | Right half blank; the four team sections share one layout |
| Solutions | "Four teams, one visit."                                              | Text cards only                                           |
| About     | Opening block, "What we work on." and the values list                 | Text only, wide empty columns                             |
| All       | Final call-to-action panel                                            | Flat dark panel                                           |

Left as they are, on purpose: the main product previews, the interactive bed demo, the product tabs, the module stories on Platform, the leadership block, the Contact page and the legal pages. Their whitespace is doing its job, or the form needs to stay undistracted.

## What will be added

One consistent set of 3D renders: soft matte white and teal forms, a little translucent aqua glass, soft shadows, one shared isometric angle, transparent backgrounds. No people, no cartoon characters.

1. **Isometric hospital** (Platform opening block, right side): a small cut-away building whose six zones match the six modules (reception desk, appointment board, consulting room, records, billing counter, reports room). The product preview below it stays untouched.
2. **Six department tiles** (workflow, on Home and Platform): one small isometric tile per visit step, replacing the flat icon boxes. Step numbers, titles, text, connector lines and the scroll-linked progress all stay; tiles not yet reached appear muted.
3. **Four team objects** (Solutions team sections and the homepage Solutions cards): reception desk for Front Desk, clinical clipboard with stethoscope for Doctors and Clinicians, billing terminal with receipt for Finance, a control-room console for Administrators. The brief also mentions nursing; the site has no nursing section, so I will not add one.
4. **Floating healthcare objects** (hero): three small objects (a glass medical cross, a calendar tile, a heartbeat chip) placed behind and in front of the dashboard for depth, on larger screens only. The dashboard remains the focal point.
5. **Abstract compositions**: a cluster of connected rounded blocks for the homepage positioning section, the Solutions and About opening blocks and "What we work on."; a shield-and-layers piece for the Security section; a dimmed glass form in the corner of the final call-to-action panel.
6. **Feature grid**: small objects in the Clinical Operations and Department Management cards only, so the three text cards stop looking identical. Billing stays as it is.

## Motion

- At most one slow float per section, using the existing float animation.
- Gentle scroll parallax on the hero objects and the isometric hospital only, on wide screens.
- A small tilt on hover for team objects and department tiles.
- Soft fade-and-rise entrance using the existing reveal.
- No motion at all when the visitor's device asks for reduced motion; no parallax on phones and tablets.

## Not changing

Brand colours, fonts, logo, copy, the dashboard previews and their scaling, the bed demo, the contact form and everything behind it, navigation, and page structure. No new libraries.

## Technical details

- Assets: generate transparent renders with the media CLI from one shared style prompt, review each one, and regenerate any that drift in angle, material or colour. Convert to WebP at two widths (1x/2x), target under 60 KB for small objects and under 180 KB for the hospital, upload with `lovable-assets`, keep pointers in `src/assets/3d/`.
- New `src/components/site/Render3D.tsx`: one `<picture>`/`<img>` wrapper with explicit `width`/`height`, `loading="lazy"`, `decoding="async"`, `srcSet`, and either `alt` text (hospital, department tiles, team objects) or `alt=""` + `aria-hidden` (floating and abstract pieces). Hero objects load lazily too so the headline and dashboard remain the largest paint.
- Asset list and alt text live in `src/content/visuals.ts`, keyed by module, workflow step and team id from `src/content/site.ts`.
- Parallax: a small `useParallax` hook in `src/components/site/` using the existing `loadGsap()` + `watchLayout()`, enabled only at `min-width: 1024px` with `prefers-reduced-motion: no-preference`; durations and distances added to `src/lib/motion.ts`. Hover tilt and float are CSS inside the existing reduced-motion block in `src/styles.css`.
- All images render the same on server and client (`initial={false}` rule kept); nothing depends on `window` at render.
- Edited files: `HeroSection`, `PositioningSection`, `FeatureBentoGrid`, `WorkflowVisualization`, `SolutionsGrid`, `SecuritySection`, `FinalCTA`, `PageHero` (optional `visual` slot), `TeamStory`, `TeamsAcrossVisit`, `routes/platform.tsx`, `routes/solutions.tsx`, `routes/about.tsx`.
- Project notes: update the brand memory, which currently says "never medical illustrations" and "no heavy glass effects", to allow this restrained 3D set; add an `AGENTS.md` rule that 3D renders go through `Render3D` and `visuals.ts`.
- Checks: existing tests, lint and build; browser pass on all pages at 390, 820, 1280 and 1920 for overflow, overlap with text, keyboard order and reduced motion; layout shift and largest-paint timing before and after; total added image weight per page.
- Final report: sections changed, assets added with sizes, dependencies added (expected: none), and the performance numbers.

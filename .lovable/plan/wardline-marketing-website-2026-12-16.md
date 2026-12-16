# Wardline marketing website

A premium B2B healthcare software website for Wardline: seven pages, a shared header and footer, and realistic hospital dashboard previews built as live interface pieces rather than pictures.

## Brand and look

- Logo: your flat teal W+ mark (the "Teal Ribbon W" file) in the header next to the WARDLINE wordmark, cut out from its white background so it sits cleanly on any surface. The same mark becomes the browser tab icon. The dark-green app-icon version is used in the dark footer and final call-to-action area.
- The Clinexa screenshot is treated as inspiration only (dashboard-under-headline composition, calm spacing). Nothing from it is copied.
- Colours exactly as specified: teal #14967F, dark teal #087D6B, aqua #73D8C5, near-black #191919, muted #697875, white canvas, #F4F8F7 alternate sections, #E6ECEA borders.
- Manrope for headings, Inter for body text. Corners 12–20px, thin borders, very soft shadows, 8px spacing rhythm, no heavy gradients or glass effects.

## Pages

1. Home (`/`) with the nine sections in your brief, in order:
   - Split hero with your exact headline, eyebrow, paragraph, both buttons and trust line; on the right a full dashboard with two floating panels for depth.
   - "Technology that brings healthcare together." with three positioning statements.
   - "One platform. Connected workflows." as a bento grid of six features in mixed card sizes, several containing small interface previews.
   - "Designed around the way hospitals work." with three tabs (Patient Operations, Clinical Workflows, Hospital Administration) that swap both the preview screen and the text.
   - "Every workflow, working together." as six connected steps from Patient Registration to Reporting.
   - "Built for the people who keep healthcare moving." with four audience cards.
   - "Built with healthcare operations in mind." covering the five focus areas, with no certification or compliance claims.
   - Dark-teal final call to action.
   - Footer.
2. Platform (`/platform`): introduction, unified operations, then one detailed block per module (patients, appointments, clinical, billing, departments, analytics), each with a larger preview screen, plus the workflow visual and a demo call to action.
3. Solutions (`/solutions`): four sections by team (administrators, clinicians, front desk, finance), each stating the problems addressed beside a relevant preview screen.
4. About (`/about`): positioning, your mission and vision wording verbatim, four values. No founding story, headcount or milestones.
5. Contact (`/contact`): demo request form with full name, work email, organization name, organization type (Hospital, Clinic, Healthcare group, Other), phone and message; inline validation and a confirmation state.
6. Privacy (`/privacy`) and Terms (`/terms`): clearly labelled placeholder pages.

## Header and footer

- Sticky header: logo left; Platform, Solutions, About, Resources centre; Contact and "Book a Demo" right. Platform and Solutions open dropdowns linking to sections of their pages. The current page is marked. The background turns from clear to solid white with a border after scrolling.
- Phones and tablets get a hamburger button that opens a slide-in menu.
- "Resources" has no page in the brief, so it jumps to the Resources column in the footer, where Documentation and Blog are marked "Coming soon".
- Footer: four link columns (Company, Platform, Resources, Legal), logo, short description, social links kept in one settings list as placeholders, copyright.

## Dashboard previews

One consistent interface kit reused everywhere: sidebar, top bar with search, summary cards, appointment schedule, patient activity table, department overview, doctor availability and charts. Screens composed from it: hospital overview, patient list and profile, appointment calendar with queue, case sheet, billing ledger, department board, reports. All names and figures are sample data, with a small "Illustrative data" label on each preview. On small screens previews scale down and drop secondary panels rather than overflow.

## Motion and accessibility

- Gentle fade-and-rise as sections enter view, soft hover states, smooth tab and dropdown transitions, smooth scrolling to page sections. All of it switches off for visitors who prefer reduced motion.
- One main heading per page, proper heading order, labelled form fields with error messages announced to screen readers, full keyboard access to menus, tabs and the mobile menu.
- Each page gets its own title, description and sharing text.

## What is deliberately not included

- No customer logos, testimonials, statistics, partnerships or compliance badges.
- The demo form does not send anything anywhere. The confirmation says plainly that this is a prototype and the request was not transmitted. Connecting it to real delivery is a later step.

## Technical details

- The project runs on TanStack Start with file-based routing, so pages are built with TanStack Router instead of React Router; behaviour for visitors is the same (seven real URLs, working links). Everything else in the brief's stack applies: React, TypeScript, Vite, Tailwind, shadcn/ui, lucide-react.
- Routes: `src/routes/index.tsx`, `platform.tsx`, `solutions.tsx`, `about.tsx`, `contact.tsx`, `privacy.tsx`, `terms.tsx`, each with its own `head()` (title, description, og tags, canonical). Header and footer go in `__root.tsx` around the outlet; root metadata is renamed from the template defaults.
- Tokens in `src/styles.css`: the palette mapped onto the shadcn variables in oklch, plus `--surface`, `--aqua`, `--primary-dark`, font tokens and shadow tokens. Fonts loaded with a `<link>` in the root head.
- Components under `src/components/`: `site/` (Navbar, MobileNav, Footer, Logo, SectionHeading, Reveal, CTAButtons, FinalCTA), `home/` (HeroSection, PositioningSection, FeatureBentoGrid, ProductShowcase, WorkflowVisualization, SolutionsGrid, SecuritySection), `dashboard/` (DashboardFrame, Sidebar, TopBar, StatCard, ScheduleList, ActivityTable, DepartmentList, charts as inline SVG, and the composed screens), `contact/DemoRequestForm`.
- Content (navigation, features, solutions, workflow steps, social links, sample dashboard data) in `src/content/` so copy and placeholders change in one place.
- shadcn pieces added as needed: button, navigation-menu, sheet, tabs, input, textarea, select, label.
- Form validation with zod; rules covered by a small test (required fields, email format, organization type options, length limits).
- Reveal uses IntersectionObserver with a `prefers-reduced-motion` check; in-page section links use hash links with smooth scroll and a header offset.
- Logo: background removed from the uploaded PNG, uploaded as an asset; a 64px square copy saved as `public/favicon.png` and the old icon removed.
- Checks before handing over: build log clean, tests pass, browser pass at desktop, tablet and phone widths covering navigation, dropdowns, mobile menu, tabs and the form's error and success states.

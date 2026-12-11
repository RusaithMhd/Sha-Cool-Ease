# Full-site UI/UX audit and refinement

## Audit scope

The existing Next.js application was reviewed across 24 published routes and the homepage’s 12 major sections. The responsive route sweep checked widths of 2560, 1920, 1440, 1280, 1024, 768, 430, 390 and 360 pixels. Desktop and mobile route screenshots and a machine-readable route report are in `docs/design/screenshots/audit-before-2026-12-10/` and `docs/design/screenshots/audit-after-2026-12-10/`.

## Findings and changes

- Shared `container-editorial` and `section-space` classes were used throughout the site but had no definitions. Added a centered 1440px container with responsive `clamp()` gutters, then applied it to page heroes, navigation, footer, major homepage sections and internal page content.
- Standardized section vertical spacing. A 390px browser capture exposed the sticky header covering the discipline section label; the shared section spacing now clears the 81px header.
- Refined the Engineering Disciplines layout: heading and introduction share a grid, service rows align their numbers, titles and arrows, inactive copy is easier to read, and the active discipline has a restrained copper marker. Product imagery remains contained and service selection behavior remains intact.
- Refined System Components: categories use a consistent responsive grid, tabs support arrow/Home/End keyboard navigation, the viewer and specification panel use a balanced desktop ratio and stack on narrow screens, image framing retains the full equipment assembly, and hotspots have larger targets. Existing 3D, exploded view and detail interactions remain available.
- The equipment image tilt now respects reduced-motion preferences. Tab selection and panel relationships are exposed to assistive technology.
- Replaced several page-specific wide wrappers with the shared content grid, improving alignment between the header, page content and footer.

## Verification

- Route sweep: 24/24 routes returned HTTP 200; 0 broken images; 0 runtime errors; 0 horizontal overflow findings across all nine widths.
- Section checks: 62 rendered `main section` elements inventoried across the audited routes.
- Browser interaction checks: service selection, equipment category selection, arrow-key tab navigation, technical notes, hotspots, 3D canvas activation and return to the studio image all worked.
- `npm run lint`, `npm run typecheck` and `npm run build` passed.
- `npm run test:e2e`: 11 passed, 1 skipped. The responsive breakpoint sweep is configured to run only in the desktop project; mobile duplicates are intentionally skipped.

## Before and after captures

- Engineering Disciplines before: `docs/design/screenshots/after/engineering-disciplines-before-1440.png` and `docs/design/screenshots/after/engineering-disciplines-390.png`.
- Engineering Disciplines after: `docs/design/screenshots/audit-after-2026-12-10/engineering-disciplines-desktop.png` and `engineering-disciplines-mobile.png`.
- System Components after: `docs/design/screenshots/audit-after-2026-12-10/equipment-showcase-desktop.png`, `equipment-showcase-tablet.png` and `equipment-showcase-mobile.png`.
- Route-level desktop and mobile captures, plus the viewport and section inventory, are stored alongside these images in `audit-after-2026-12-10/`.

## Remaining observations

- The production browser run has no JavaScript errors. An interactive development run emitted non-blocking warnings from the pre-existing hero image `sizes` hint and Three.js (`THREE.Clock` deprecation and a GPU shader precision warning); these did not prevent image loading or 3D rendering.
- The mobile responsive sweep is verified by route measurements and the shared Playwright suite’s desktop-only breakpoint test configuration. The duplicate mobile breakpoint test is skipped by the existing test definition.

## Main source files updated

- `src/app/globals.css`
- `src/components/sections/EquipmentShowcaseSection.tsx`
- `src/components/sections/ServicesSection.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/components/sections/CompressorScrollSection.tsx`
- `src/components/sections/IndustriesSection.tsx`
- `src/components/sections/ProcessSection.tsx`
- `src/components/sections/RefrigerationCycleSection.tsx`
- `src/components/sections/ServicesIndexSection.tsx`
- `src/components/sections/AboutSection.tsx`
- `src/components/sections/ContactSection.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/sections/EfficiencyAndMaintenanceSection.tsx`
- `src/components/layout/PageHero.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/navigation/Navbar.tsx`
- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/careers/page.tsx`
- `src/app/insights/page.tsx`
- `src/app/projects/page.tsx`
- `src/app/projects/[slug]/page.tsx`
- `src/app/services/[slug]/page.tsx`
- `scripts/ui-audit.mjs`

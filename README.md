<div align="center">

# SHA CoolEase Ltd

### ENGINEERING BELOW ZERO.

Precision refrigeration engineering for commercial and industrial environments across the United Kingdom.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?logo=tailwindcss)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?logo=threedotjs)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-Motion-263238?logo=greensock)](https://gsap.com/)
[![Playwright](https://img.shields.io/badge/Playwright-E2E-245B38?logo=playwright)](https://playwright.dev/)

[Company website](https://shacoolease.co.uk) · [Sales enquiries](mailto:sales@shacoolease.co.uk) · [Contact](#contact)

</div>

---

## Project at a glance

| Area | Details |
| --- | --- |
| Purpose | Commercial and industrial refrigeration service discovery and enquiry experience |
| Stack | Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis and Three.js/R3F |
| Code | App Router, shared components, configuration, content, hooks and utilities under `src/` |
| Validation | ESLint, TypeScript checks and Playwright are configured; results must be verified |

**Deployment status:** the company website is linked below, but production rendering was not established during the portfolio review. Validate the deployed site and all enquiry actions before treating it as a working live demo.

### Quick development

Use a supported Node.js release compatible with the lockfile and Next.js 16. Review the existing environment template without copying any real credentials into the repository.

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Run `npm run test:e2e` in an appropriately configured Playwright environment. Validate responsive layouts, keyboard interaction and reduced-motion fallbacks. The detailed documentation below remains the source for design intent, asset requirements and pre-launch checks.

## Overview

SHA CoolEase is an immersive, engineering-led corporate website for **SHA CoolEase Ltd**, specialising in commercial and industrial refrigeration, chiller and freezer rooms, monoblock systems, installation, commissioning and maintenance across the United Kingdom.

The experience combines editorial typography, charcoal-black surfaces, natural metallic finishes, technically focused imagery, interactive 3D equipment and scroll-driven storytelling. Its design prioritises engineering credibility, clear service discovery, responsive layouts and straightforward customer enquiries.

> **Documentation status:** This README is based on the supplied project description and subsequent design requirements. The backend-free enquiry architecture reflects the latest supplied documentation. Features and reported bug fixes must be checked against the current repository before release. No live deployment or test success is asserted here.

## Contents

- [Experience and features](#experience-and-features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Configuration and enquiries](#configuration-and-enquiries)
- [Visual assets and 3D](#visual-assets-and-3d)
- [Design system](#design-system)
- [Quality assurance](#quality-assurance)
- [Deployment](#deployment)
- [Pre-launch checklist](#pre-launch-checklist)
- [Maintenance and documentation](#maintenance-and-documentation)
- [Contact](#contact)

## Experience and features

### Engineering presentation

- Immersive homepage centred on the **Engineering Below Zero** identity.
- Progressive, 150-frame compressor animation with desktop and mobile WebP sequences.
- Interactive Three.js equipment viewer using a Draco-compressed GLB model.
- Technical equipment categories, engineering disciplines, service descriptions and industry applications.
- Project briefs, technical insights and lifecycle-support information.
- Responsive navigation and project enquiry flows.

### Design enhancements

The following are the latest requested design directions; confirm implementation in the current branch:

- **Liquid Glass navigation:** compact, header-anchored mobile dropdown with translucent surfaces, restrained reflections and fluid opening motion; no full-screen overlay.
- **Precision Fragmentation footer:** geometric typography fragments that respond locally to pointer movement and return to their original positions, with a static reduced-motion fallback.
- **Project carousel:** compact responsive cards, tactile hover interactions and accessible navigation.
- **Dedicated image library:** 20 replacement concepts (R01–R20) mapped to specific services, components, industries and engineering briefs.
- **Consistent spacing:** shared content alignment, independent section padding and responsive typography without disturbing special scroll-driven layouts.

## Technology stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16, App Router |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, `@tailwindcss/postcss` |
| Typography | Space Grotesk, Inter, IBM Plex Mono via `next/font/google` |
| Animation | GSAP, ScrollTrigger, Motion (`motion/react`) |
| Smooth scrolling | Lenis |
| 3D rendering | Three.js, React Three Fiber, `@react-three/drei` |
| 3D compression | Draco GLB and local WASM/JS decoders |
| Image sequence | Progressive WebP canvas rendering |
| Forms | React Hook Form, Zod |
| Enquiry handoff | Client-side `mailto:`, WhatsApp Click-to-Chat, Web Share API and Clipboard API |
| Document packaging | `fflate` — browser-side ZIP generation |
| Code quality | ESLint, TypeScript, Prettier |
| Browser testing | Playwright E2E and responsive screenshots |

## Project structure

The following is a high-level map based on the supplied repository description. Individual component filenames and the current route count should be verified in the source tree.

```text
.
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   └── production/       # R01–R20 replacement imagery (if integrated)
│   │   └── models/
│   │       └── shacoolease-compressor.glb
│   └── draco/                    # Local Draco decoders
├── src/
│   ├── app/                      # App Router pages and layouts
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/               # Navigation, forms, sections, animation and 3D
│   └── content/
│       └── site-data.ts          # Site copy and illustrative project briefs
├── docs/
│   └── ASSET_AND_CONTENT_MANIFEST.md
├── tests/                        # Browser tests
├── .env.example
├── package.json
└── README.md
```

The supplied baseline also includes deployment and QA/performance documentation under `docs/`, plus a custom 404 page. Discover the current page inventory from `src/app/` rather than relying on a fixed route count.

## Getting started

### Prerequisites

- Node.js version compatible with the installed Next.js 16 release (use the repository's pinned version if present).
- npm and Git.
- A modern browser with WebGL support for interactive 3D features.

### Installation

From the repository root:

```bash
npm install
```

The backend-free enquiry workflow requires no SMTP credentials, messaging API keys or server-side storage configuration. Review `.env.example` if other application features require environment variables.

Start the development server:

```bash
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

For clean, reproducible installations in CI, use `npm ci` when a valid committed lockfile is available.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run TypeScript checks |
| `npm run lint` | Run ESLint across source and tests |
| `npm run test:e2e` | Run Playwright browser tests and responsive screenshot checks |

For Playwright environments without installed browser binaries:

```bash
npx playwright install
```

Confirm script definitions and test configuration in `package.json` before running the release pipeline.

## Configuration and enquiries

### Official contact information

| Channel | Details |
| --- | --- |
| Company | SHA CoolEase Ltd |
| Sales email | [sales@shacoolease.co.uk](mailto:sales@shacoolease.co.uk) |
| UK telephone | 07495 786293 |
| International telephone | +44 7495 786293 |
| Website | https://shacoolease.co.uk |
| WhatsApp | [Open chat](https://wa.me/447495786293) — confirm registration before launch |

Maintain these values in a single shared company configuration and reuse them in navigation, footer, enquiry forms and relevant structured data.

### Backend-free enquiry and document handling

The current documented architecture operates client-side without external mail relays, SMTP credentials, messaging API keys or server-side file storage.

```text
Customer details + project requirements + local documents
                          |
                 Validation and consent
                          |
                  Prepared enquiry
        +---------+-------+-------+---------+
      Email    WhatsApp  Share    ZIP      Copy
```

| Action | Behaviour |
| --- | --- |
| Direct Email | Opens an encoded `mailto:sales@shacoolease.co.uk` URL with the subject and complete customer/project details. |
| Direct WhatsApp | Opens `https://wa.me/447495786293?text=...` in a new tab with the formatted enquiry ready to review and send. |
| Share enquiry with documents | Uses `navigator.share()` and `navigator.canShare()` to share text and supported local files through the native device share sheet. The user selects the destination manually. |
| Download enquiry package | Uses `fflate` to generate `SHA-CoolEase-Enquiry-YYYYMMDD.zip` in browser memory. |
| Copy enquiry | Copies the complete formatted enquiry, with a manual-copy fallback where clipboard access is unavailable. |

### Supporting documents

- Accepted extensions: PDF, DWG, DXF, JPG, JPEG, PNG and WEBP.
- Maximum three documents, 10 MB per file.
- ZIP contents: `enquiry-summary.txt` plus selected supporting documents with collision-safe filenames.
- Selected files remain in browser memory and are not uploaded to a server or persisted in `localStorage`.
- Validate required fields, privacy consent and document constraints before preparing the enquiry. Preserve entered data when moving between steps.

### Browser and platform limitations

- `mailto:` and `wa.me` links cannot automatically attach local documents. Customers must attach files manually, download the ZIP package, or use native sharing where supported.
- Native sharing is shown only when files are selected and the browser supports the actual share payload. Support varies by browser, OS, receiving app and file type, particularly CAD formats.
- Native sharing cannot guarantee the destination recipient or that the receiving application retains both the text and documents.
- Unsupported browsers fall back to Email, WhatsApp, ZIP download and Copy Enquiry. Email requires a configured mail handler; WhatsApp requires an active account for the destination number.
- The customer must review and send the enquiry. Opening a composer or share sheet does not confirm delivery.
- Use HTTPS in production and invoke permission-sensitive browser actions directly from user interaction.

### Legacy API migration

No Resend, EmailJS, SMTP or WhatsApp Business API configuration is required for this workflow. Local enquiry actions must not depend on `/api/quote` or legacy server-side honeypot and submission checks. Audit any remaining legacy endpoint references before retiring them; preserve security controls on any retained server endpoints.

> **Verification status:** The architecture above reflects the supplied updated project documentation. The previously reported `Invalid submission detected.` error and final action functionality still require regression testing against the actual repository. This README does not certify that the bug has been resolved.

## Visual assets and 3D

| Asset | Specification |
| --- | --- |
| Compressor model | `/assets/models/shacoolease-compressor.glb` |
| Draco decoders | `/draco/` |
| Desktop sequence | 150 frames, 1920 × 1080 WebP |
| Mobile sequence | 150 frames, 960 × 540 WebP |
| Replacement image collection | R01–R20, WebP, intended for `public/assets/images/production/` |

Preserve the original hero compressor, desktop/mobile animation sequences and model dependencies when replacing shared imagery. Update references at the intended placement instead of overwriting assets used by unrelated sections.

### Asset governance

- Maintain accurate alternative text and appropriate image aspect ratios.
- Preserve image proportions; avoid unintended stretching and cropping.
- Keep generated illustrative imagery distinct from verified client photography.
- Do not publish invented client names, installation results, performance metrics or accreditation claims.
- Review refrigeration equipment imagery for technical accuracy.
- Verify asset ownership, licensing and usage rights before public deployment.

See [Asset & Content Manifest](docs/ASSET_AND_CONTENT_MANIFEST.md).

## Design system

The baseline design uses pure charcoal-black surfaces and monochromatic typography, with natural copper/brass finishes in machinery imagery. The subsequent brand direction introduces restrained navy and ice-blue accents derived from the company logo.

| Token | Suggested value |
| --- | --- |
| Carbon black | `#090D12` |
| Deep navy | `#082238` |
| Secondary surface | `#101820` |
| Industrial blue | `#105579` |
| Ocean blue | `#208AB5` |
| Ice cyan | `#65C1DB` |
| Ice white | `#F2F7FA` |
| Muted text | `#A6B5C2` |
| Border | `#233644` |

These are proposed brand-aligned tokens, not a verified dump of the current stylesheet. Prefer the existing approved tokens in the codebase.

Use Space Grotesk for display typography, Inter for readable interface and body copy, and IBM Plex Mono for technical labels where appropriate. Maintain shared containers and responsive spacing. Scope changes to components rather than introducing broad CSS overrides.

### Motion and accessibility

- Keep navigation and content accessible without decorative animation.
- Respect `prefers-reduced-motion`.
- Provide a static fallback for Canvas/WebGL interactions.
- Pause unnecessary rendering outside the viewport or when idle.
- Preserve keyboard navigation, visible focus indicators and accessible touch targets.
- Avoid blocking mobile scrolling with interactive components.

## Quality assurance

Before release, run:

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Use the existing Playwright configuration to verify the actual rendered website, including the production build. A passing build alone is not evidence of correct visual behaviour.

### Verification checklist

- [ ] Every public route reviewed, including the custom 404 page.
- [ ] Desktop, tablet and mobile navigation tested.
- [ ] Standard sections have consistent top and bottom padding.
- [ ] No accidental horizontal overflow or clipped content.
- [ ] Hero image blends with the surrounding background.
- [ ] Desktop/mobile compressor sequences and 3D viewer load correctly.
- [ ] Project sliders and equipment interactions work.
- [ ] All intended R01–R20 image placements verified.
- [ ] Liquid Glass navigation and Precision Fragmentation footer tested if implemented.
- [ ] Reduced-motion fallbacks and keyboard navigation tested.
- [ ] Multi-step enquiry validation, privacy consent and document state persistence verified.
- [ ] Valid enquiries do not trigger the legacy `Invalid submission detected.` error.
- [ ] Email and WhatsApp links include complete encoded enquiry details without requests to `/api/quote`.
- [ ] Native share capability checks and unsupported-browser fallbacks verified.
- [ ] Downloaded ZIP contains `enquiry-summary.txt` and all selected original documents.
- [ ] Clipboard and manual-copy fallback verified; file limits and duplicate handling tested.
- [ ] Email, telephone and WhatsApp destinations verified.
- [ ] No unexpected browser console errors or failed asset requests.
- [ ] Metadata, sitemap and robots configuration reviewed.
- [ ] Production build and automated tests pass.

Suggested viewport widths: 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 pixels. Prioritise real-device checks for mobile scrolling, touch interactions and WebGL performance.

## Deployment

Deploy to a hosting environment compatible with the project's Next.js runtime and configuration.

```bash
npm ci
npm run build
npm run start
```

For managed Next.js hosting, configure the repository build settings, production environment variables where required, and custom domain `shacoolease.co.uk`. Verify DNS, HTTPS, redirects, canonical URLs and asset delivery after deployment.

Do not assume the project supports static export while server-side route handlers or other server-dependent features remain active. If targeting static hosting, audit compatibility and remove or adapt unsupported features first.

## Pre-launch checklist

The following items require explicit review before public release:

- [ ] Confirm registered company name, registered office, company registration details and other required corporate disclosures.
- [ ] Confirm the supplied sales email and telephone number are operational.
- [ ] Verify WhatsApp Business availability if using the WhatsApp contact action.
- [ ] Verify the backend-free enquiry workflow, including document sharing and ZIP download.
- [ ] Audit remaining legacy API references and remove obsolete messaging environment requirements where safe.
- [ ] Replace illustrative project placeholders with verified client photography and approved metrics, or retain clear illustrative-concept disclosures.
- [ ] Verify all certifications, accreditation IDs and technical claims before publication.
- [ ] Review privacy policy, cookie policy and terms with qualified UK legal counsel.
- [ ] Review actual data handling, external contact services and any analytics/cookies used.
- [ ] Confirm asset licences, accessibility, responsive behaviour and production performance.

Review the [Asset & Content Manifest](docs/ASSET_AND_CONTENT_MANIFEST.md) before deployment.

## Maintenance and documentation

- `src/content/site-data.ts` — baseline website copy and illustrative project data.
- `docs/ASSET_AND_CONTENT_MANIFEST.md` — asset provenance and content governance.
- `docs/` — deployment guidance and QA/performance documentation.

Keep the README, contact configuration, asset manifest and tests synchronized with implementation changes. Record unresolved issues honestly. Do not mark planned features as complete without inspecting the current branch.

## Contact

**SHA CoolEase Ltd**  
Commercial & Industrial Refrigeration Engineering · United Kingdom

- Website: [shacoolease.co.uk](https://shacoolease.co.uk)
- Sales: [sales@shacoolease.co.uk](mailto:sales@shacoolease.co.uk)
- Telephone: [07495 786293](tel:+447495786293)
- WhatsApp: [Open chat](https://wa.me/447495786293)

---

<div align="center">

**SHA CoolEase Ltd**

*Engineering Below Zero.*

</div>

# Redesign QA report

## Production validation

Validated on 10 December 2026 with the installed project toolchain: Next.js 16.5.1, React 19.2.4, TypeScript, Tailwind CSS v4 and Playwright.

| Check | Result |
| --- | --- |
| `npm run lint` | Passed, no ESLint findings |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; 30 static pages generated, dynamic quote page and API retained |
| `npm run test:e2e` | 11 passed, 1 skipped (the responsive sweep is desktop-only) |

## Browser coverage

- All 24 published content routes returned HTTP 200 in desktop Chromium and mobile Chromium, with no collected console errors or uncaught page errors during the route sweep.
- The unknown route returned HTTP 404 and displayed the custom not-found page.
- Horizontal overflow was checked at 390×844, 768×1024, 1024×768, 1280×720, 1440×900, 1920×1080 and 2560×1440 on `/`, `/services`, `/industries` and `/request-a-quote`; no overflow was detected.
- Playwright exercised the service selector, industry selector, process-stage buttons, refrigeration-cycle selection and Next control, compressor canvas and chapter selection, and quote form validation.
- The quote test stopped at validation and did not submit an enquiry.
- The render sequence has 150 desktop and 150 mobile WebP frames. Prior browser network inspection confirmed distinct frame requests; a canvas and chapter-selection check passed in this production test run.
- Fresh desktop and mobile hero captures plus compressor and cycle section captures are in `screenshots/after/final-*.png`; baseline captures are in `screenshots/before/`.

## Accessibility review

Interactive selectors use native buttons with pressed/selected state, the cycle diagram has an accessible title and description, the page has visible focus styling, and reduced-motion handling is present in the sequence, cycle and global CSS. This run did not include a screen-reader session, automated WCAG scan, keyboard-only full-site traversal or numerical contrast audit. Do not describe the site as WCAG certified.

## Performance review

Next Image is used in the redesigned image panels and the sequence assets are WebP. The production build succeeded. No Lighthouse, Web Vitals, JavaScript bundle analysis, memory profiling or measured transfer-budget run was completed, so no numeric performance or Core Web Vitals claim is made.

## Remaining work

- Add authentic, distinct sector photography when approved assets are available.
- Consider a future dedicated keyboard/reduced-motion pass for every interactive route.
- Run real-user or lab performance measurements before making performance claims.
- The pre-existing development browser retained transient HMR errors from file moves during implementation; production Playwright runs use the production build and collected no route-sweep console or uncaught errors.

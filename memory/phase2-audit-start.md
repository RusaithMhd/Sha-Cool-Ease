---
name: phase2-audit-start
description: Starting Phase 2 UI/UX creative audit and improvements for SHACOOLEASE
metadata:
  type: project
---

## Phase 2 Creative Audit Started - 2026-12-09

### Current State Assessment

The website has been through an initial UI/UX audit that addressed:
- 5 source files modified (globals.css, CycleStageNavigation, IndustriesSection, ProcessSection, MultiStepQuoteForm)
- 4 already-compliant components (MagneticButton, CompressorScrollSection, Navbar)
- Basic accessibility: focus-visible, touch targets 48px, contrast fixes
- Render sequences preserved (150-frame WebP compressor animation)

### Phase 2 Brief Requirements (from pasted creative brief)

**Mandatory skills to use:**
- ui-ux-pro-max
- frontend-design
- impeccable (if installed)
- web-design-guidelines
- vercel-react-best-practices

**Key objectives:**
1. Visual redesign - move beyond code-compliant to truly distinctive industrial design
2. Establish browser evidence via screenshots at desktop/tablet/mobile
3. Upgrade design system (typography, tokens, color)
4. Improve global layout system (asymmetric grids, full-bleed media)
5. Navigation and mega menu refinement
6. Hero section overhaul
7. Preserve and actively use original Render Sequences (150-frame WebP)
8. Compressor experience redesign
9. Services section editorial redesign
10. Refrigeration cycle rebuild with accurate equipment
11. Industries editorial image-led explorer
12. Engineering process visual timeline
13. Contact/quotation experience improvement
14. Image art direction audit
15. Motion design system definition
16. Animation lifecycle safety (no recursive GSAP ctx.revert())
17. Responsive creative design (390, 768, 1024, 1280, 1440, 1920, 2560px)
18. Performance measurements (actual, not claimed)
19. Accessibility verification (manual + automated)
20. Mandatory visual critique workflow per section
21. Final deliverables with before/after evidence

**Section-by-section creative priorities:**

1. **Hero** - Immersive industrial product presentation; "Engineering below zero"; cinematic photography; subtle entrance animation; pointer parallax
2. **Render Sequences** - Preserve 150-frame WebP (frames 1-150); chapters: Assembly 1-50, Compression 51-90, Internals 91-120, Integration 121-150; NO replacement with static images
3. **Compressor experience** - Full-width cinematic; minimal header; large machinery; chapter navigation; synchronized playback
4. **Services** - Replace generic cards with editorial service explorer; compact navigation + large visual; mask reveals; relevant images
5. **Refrigeration cycle** - Accurate individual equipment (compressor, condenser, expansion valve, evaporator); shared coordinate system; correct flow direction
6. **Industries** - Editorial image-led; large visual transitions; concise descriptions; accessible controls
7. **Engineering process** - Visual timeline; consultation→system design→installation→commissioning→maintenance; authentic imagery; scroll-responsive
8. **MultiStepQuoteForm** - Clarity, usability, conversion; input hierarchy; step indicators; validation; dimensions; keyboard nav
9. **Image art direction** - Audit every image; asset manifest; consistent photographic direction (charcoal, directional white lighting, no neon, no AI)
10. **Motion design system** - Micro-interactions 150-220ms; content transitions 250-450ms; image transitions 400-700ms; reduced-motion alternatives
11. **Animation lifecycle** - No ctx.revert() from same context; clean up externally; React Strict Mode compatible
12. **Responsive** - Test at 390, 768, 1024, 1280, 1440, 1920, 2560px; design tablet/mobile compositions, not just scaled-down desktop
13. **Performance** - Actual LCP, CLS, INP measurements; JS bundle impact; image transfer sizes; render sequence transfer size
14. **Accessibility** - Manual verification: keyboard nav, focus visibility, focus order, mobile menu, contrast, forms, reduced motion, screen reader, zoom
15. **Final deliverables** - Before/after screenshots, design system docs, section improvements, asset manifest, confirmed render sequence usage, responsive screenshots, functional tests, accessibility findings, performance results, changed-file summary, limitations

---

**Next Steps:**
1. Launch website at localhost:3001
2. Capture baseline screenshots at desktop (2560px), tablet (1024px), mobile (390px)
3. Capture each section individually
4. Begin section-by-section creative redesign per the 25-section workflow
5. Document all findings and changes
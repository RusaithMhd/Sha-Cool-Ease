# SHACOOLEASE visual audit

## Direction

The redesign uses a charcoal engineering environment with a Swiss editorial layout: quiet navigation, restrained copper/brass accents, large but controlled sentence-case headings, ruled selector lists and equipment imagery. The homepage sequence and refrigeration cycle explain the machinery rather than acting as decoration. Existing URLs and the quote journey remain in place.

## Before-and-after register

| Area | Observed before | Implemented | Evidence |
| --- | --- | --- | --- |
| Header and footer | Empty square mark; missing favicon | Inline machined-square mark and branded `icon.svg` | `screenshots/after/final-home-1440.png` |
| Homepage hero | Mobile controls crowded the lower cue; product crop lost context | Stacked mobile actions, tighter mobile spacing, full assembly framing, cue hidden on narrow screens | `screenshots/before/mobile-home.png`, `screenshots/after/final-home-390.png`, `screenshots/after/final-home-1440.png` |
| Compressor sequence | Duplicate/unused sequence code and unavailable legacy paths | One canvas sequence component, four chapters, frame count shown, keyboard-accessible chapter buttons | `screenshots/after/final-compressor-1440.png`; browser requests previously confirmed multiple distinct frames |
| Services overview | Repetitive six-card grid and mismatched glowing-arrow image | Editorial ruled service selector and one contextual image/detail panel | `screenshots/before/desktop-services.png`, `screenshots/after/services-index.png` |
| Industries | Duplicate page introduction, pill controls and dark overlay obscured imagery | Sector selector with a detail/image panel; duplicate intro removed on the index route | `screenshots/before/desktop-industries.png`, `screenshots/after/industries.png` |
| Refrigeration cycle | Invalid grid class, overlay blocking diagram, tiny/mismatched equipment thumbnails | Responsive SVG circuit, adjacent stage explanation and working previous/play/next/select controls | `screenshots/before/section-cycle-1440.png`, `screenshots/after/final-cycle-1440.png`, `screenshots/after/cycle-390.png` |
| Process section | Sticky translated frame overflow, missing `stage-*.png` references and non-button interaction | Six native stage buttons with a single image and stage detail panel | `screenshots/before/section-process-1440.png`, `screenshots/after/process-390.png` |
| Service imagery | Some service visuals repeated or showed diagram overlays | Reassigned selected service/sector images to clean, relevant plant imagery | `screenshots/after/services-index.png` |

## Remaining visual limitations

- The library contains a small number of industrial plant and compressor renders, not a distinct authentic photograph for every industry. Some sector views therefore reuse a neutral plant/compressor image. This is documented in the asset manifest; avoid presenting these as named client installations.
- Several source assets are exact duplicates under different filenames. They remain in place to avoid breaking content references.
- The homepage sequence is a rendered image sequence, not a real-time 3D viewer. The repository also contains a GLB model, but this redesign does not present the sequence as 3D interaction.
- Full-page screenshots with a sticky header can place the header at the scroll position where the capture stitched; use the viewport and section captures linked above for layout review.

## Screenshot sets

- Baseline captures: `screenshots/before/`
- Redesign captures: `screenshots/after/`
- Desktop/mobile route coverage and measured viewport sweep are recorded in `QA-REPORT.md`.

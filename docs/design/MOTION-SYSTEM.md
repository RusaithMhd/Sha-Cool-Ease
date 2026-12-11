# Motion system

## Active motion

- The homepage compressor narrative uses GSAP ScrollTrigger to map scroll progress to the 150-frame canvas sequence. The chapter buttons jump to defined sequence points; Replay and Skip provide direct control.
- The refrigeration cycle offers manual stage selection and optional timed progression. SVG flow dashes move while playback is active.
- Selector panels update in place when a service, industry or process stage is selected.
- Focus and hover transitions remain subtle and do not move essential controls away from their layout position.

## Accessibility and cleanup

- `useReducedMotion` disables scroll-scrub updates and cycle auto-advance when the user requests reduced motion.
- CSS includes a global reduced-motion override and suppresses the SVG flow animation.
- ScrollTrigger and interval resources are cleaned up by React effects.
- No decorative parallax or delayed page transition is used.

## Boundaries

The hero uses optimized static imagery. The interactive sequence is pre-rendered frames drawn to canvas; no live WebGL/Three.js interaction is claimed for that component. Reduced-motion behavior has been reviewed in source but was not covered by a dedicated automated browser assertion in this run.

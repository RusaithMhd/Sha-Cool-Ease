# Design system

## Foundations

| Role | Token | Value |
| --- | --- | --- |
| Primary canvas | `--bg-pure` | `#080808` |
| Charcoal surface | `--bg-charcoal` | `#101010` |
| Raised surface | `--bg-carbon` | `#161616` |
| Graphite | `--bg-graphite` | `#1c1c1c` |
| Subtle rule | `--border-gunmetal` | `#292929` |
| Strong rule | `--border-strong` | `#3a3a3a` |
| Muted / secondary / primary text | `--text-steel` / `--text-silver` / `--text-ice` | `#909090` / `#b5b5b5` / `#f5f5f2` |
| Copper | `--accent-copper` | `#c87a4b` |
| Brass | `--accent-brass` | `#c29b48` |

## Type

The site uses the existing Geist Sans for display and body text, and Geist Mono for technical labels. Fluid styles in `globals.css` set hero, page, section, subheading and body scales with `clamp()`. Large headings use compact line-height and negative tracking; paragraph copy uses a more open line-height. The system stays within two families.

## Layout and components

- Tailwind CSS v4 theme variables map semantic colors and font families to project tokens.
- Responsive content widths use a 1600px maximum, with breakpoint-aware gutters.
- Section spacing varies by content density; paired layouts become a single column on narrow screens.
- Buttons and selector rows use native `<button>` semantics, visible focus outlines, and pressed/selected states where applicable.
- Buttons on the refrigeration cycle are 44px or larger; mobile navigation and selection controls retain touch-friendly spacing.
- Image panels use native Next Image sizing and context-appropriate aspect ratios.

## Current limits

Tokens document the implemented palette and typography. This is not a formal contrast certification; verify any future color changes with measured contrast. Some legacy pages retain their own layout patterns pending asset-rich content.

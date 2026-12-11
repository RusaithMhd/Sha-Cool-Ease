# Hero Image Asset Specification

## Asset Filename
hero-refrigeration-compressor.webp

## Target Location
public/assets/images/hero/hero-refrigeration-compressor.webp

## Purpose
Primary hero image for the SHACOOLEASE homepage. Displayed in the machinery column (55-60% of hero width) alongside the "Engineering below zero." headline.

## Image Subject
Ultra-photorealistic industrial refrigeration compressor assembly in a seamless pure charcoal-black studio environment.

## Composition Requirements
- Machinery positioned predominantly on the RIGHT side of a wide cinematic composition
- Approximately 40% clean negative space on the LEFT for website typography
- Wide horizontal format to accommodate the asymmetric hero layout
- Machinery should not be centred — offset to the right third
- Leave clean, uncluttered negative space on the left side for text overlay

## Visual Style
- Photorealistic industrial engineering
- Charcoal-black cinematic atmosphere
- Precision-engineered graphite housing
- Brushed stainless steel surfaces
- Physically plausible copper pipework
- Controlled white directional rim lighting
- Natural metallic reflections
- Realistic surface roughness
- Restrained cinematic colour grading
- No excessive smoke, no blue background, no neon, no typography, no watermarks

## Camera & Lighting
- Camera angle: 3/4 front view, slightly elevated
- Lighting: Single dominant white directional rim light from upper-left
- Fill: Subtle ambient charcoal-black fill
- Shadow: Soft, natural contact shadow beneath the machinery
- No harsh specular highlights
- No dramatic under-lighting

## Material Specifications
- Graphite housing: Matte, slightly textured, dark charcoal
- Stainless steel: Brushed finish, subtle reflections, cool grey
- Copper pipework: Natural copper tone, slightly oxidised, realistic patina
- Brass fittings: Warm gold tone, subtle, not dominant
- Rubber seals/gaskets: Matte black, realistic texture
- Bolts/fasteners: Realistic metallic, slightly weathered

## Aspect Ratios
- Desktop: 16:9 (1920x1080 minimum, 3840x2160 preferred)
- Mobile: Separate crop at 4:3 (1080x1440 minimum)
- Web format: WebP with AVIF fallback

## Colour Grading
- Overall tone: Charcoal-black, desaturated
- No blue, purple, or cyan tints
- Natural metallic colours only within machinery
- Background: Pure charcoal-black (#080808)
- Subtle contrast enhancement on machinery edges
- No colour grading filters that alter material colours

## Image Generation Prompt

Ultra-photorealistic industrial refrigeration compressor assembly in a seamless pure charcoal-black studio environment. Precision-engineered graphite housing, brushed stainless steel, physically plausible copper pipework, controlled white directional rim lighting, natural metallic reflections and realistic surface roughness. Machinery positioned predominantly on the right side of a wide cinematic composition, with approximately 40% clean negative space on the left for website typography. Premium industrial product photography, restrained cinematic grading, no excessive smoke, no blue background, no neon, no typography, no watermarks. Aspect ratio 16:9.

## Negative Prompt

cartoon, illustration, 3D render, plastic-looking, unrealistic geometry, excessive gloss, neon lighting, cyberpunk, holographic, smoke, oversaturated colours, unrealistic reflections, stock photography, text overlay, watermark, logo, border, frame, people, hands, tools, construction site, outdoor, sky, grass, blue background, purple, cyan, futuristic, sci-fi

## Alternative Text
"Shacoolease industrial refrigeration screw compressor assembly in charcoal studio lighting"

## Source & Usage Rights
Generated asset — for use on shacoolease.co.uk homepage hero section only.
Must not be presented as a photograph of an actual company project or completed installation.

## Technical Implementation
- Use Next.js Image component with priority loading
- Responsive sizes: (max-width: 1024px) 100vw, 60vw
- Object-fit: cover
- Object-position: center right (to keep machinery visible on mobile)
- Format: WebP with AVIF fallback
- Quality: 90

## Mobile Crop Specification
For mobile viewports (< 768px), create a separate crop:
- Aspect ratio: 4:3
- Machinery centred or slightly right-of-centre
- Reduce negative space to approximately 20%
- Maintain the same lighting and material quality
- Filename: hero-refrigeration-compressor-mobile.webp
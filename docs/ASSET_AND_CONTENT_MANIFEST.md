# SHACOOLEASE — Asset & Content Requirements Manifest

This manifest tracks all visual assets and company copy used across the **SHACOOLEASE ("ENGINEERING BELOW ZERO.")** website, separating verified/supplied assets from placeholder items awaiting client confirmation.

---

## 1. Supplied & Generated Production Assets (Ready in `/public/assets/`)

| Asset Path | Source | Dimensions / Format | Usage |
| :--- | :--- | :--- | :--- |
| `/assets/models/shacoolease-compressor.glb` | Exported from `industrial_refrigeration_master.blend` (Draco level 6) | ~505 KB `.glb` (62 named sub-assemblies) | Interactive R3F 3D viewport & live exploded-view inspection |
| `/assets/sequences/compressor/frame-0001.webp` … `frame-0150.webp` | Rendered from `industrial_refrigeration_master.blend` (Cycles OptiX, 1920x1080) | `1920x1080` (16:9 WebP, 150 frames) | Desktop scroll-driven compressor sequence engine |
| `/assets/sequences/compressor-mobile/frame-0001.webp` … `frame-0150.webp` | Downscaled from desktop Cycles sequence | `960x540` (16:9 WebP, 150 frames) | Mobile scroll-driven compressor sequence engine |
| `/assets/images/hero/hero-skid.webp` | `render_sequence/frame_0028.png` (charcoal-graded) | `1920x1080` (16:9 WebP) | Hero backdrop & reduced-motion fallback |
| `/assets/images/hero/hero-rim.webp` | `render_sequence/frame_0014.png` (charcoal-graded) | `1920x1080` (16:9 WebP) | Rim-lit emergence poster |
| `/assets/images/equipment/compressor-exploded.webp` | `render_sequence/frame_0108.png` | `1920x1080` (16:9 WebP) | Exploded assembly showcase & fallback |
| `/assets/images/equipment/screw-rotors-macro.webp` | `render_sequence/frame_0115.png` | `1920x1080` (16:9 WebP) | About / maintenance macro visual |
| `/assets/images/equipment/copper-stator-macro.webp` | `render_sequence/frame_0123.png` | `1920x1080` (16:9 WebP) | Energy efficiency / motor coil visual |
| `/assets/images/equipment/plate-heat-exchanger.webp` | `render_sequence/frame_0056.png` | `1920x1080` (16:9 WebP) | Heat exchanger equipment preview |
| `/assets/images/equipment/valve-deck-open.webp` | `render_sequence/frame_0078.png` | `1920x1080` (16:9 WebP) | Valve assembly preview |
| `/assets/images/equipment/piston-exploded.webp` | `Assets/Exploded Industrial Compressor Assembly-3.png` | `1440x1600` (WebP) | Reciprocating compressor detail |
| `/assets/images/equipment/condenser-skid.webp` | `Assets/Photorealistic Refrigeration Cycle Skid-4.png` | `16:9` WebP | Condenser / cycle skid equipment preview |
| `/assets/images/services/*.webp` | Charcoal-graded studio & supplied plant visuals | `16:9` WebP | Interactive Services showcase & service subpages |
| `/assets/images/industries/plant-environment.webp` | `Assets/Cinematic Blue Industrial Refrigeration Plant-2.png` (charcoal-graded) | `16:9` WebP | Industrial environment & sectors backdrop |
| `/assets/images/projects/*.webp` | Charcoal-graded plant & skid stills | `16:9` WebP | Development placeholder project briefs |

---

## 2. Missing / Recommended Bespoke Photography & Brand Assets

The following assets were **not** present in the initial workspace and are currently represented by consistent charcoal-studio engineering renders or clean vector wordmarks. Replace these before commercial launch:

| Required Filename | Subject | Dimensions | Aspect Ratio | Usage | Image Generation / Photography Prompt |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/public/assets/branding/shacoolease-logo.svg` | Official SHACOOLEASE vector logomark & wordmark | Vector SVG | Variable | Header, Footer, Loader, OG templates | Supply official vector brand logo from company brand guidelines. |
| `/public/assets/images/equipment/evaporator-unit.webp` | Commercial / industrial ceiling-mounted twin-fan unit cooler evaporator | `1920x1080` | `16:9` | Equipment Showcase (Evaporators) | "Matte graphite and brushed stainless steel industrial refrigeration evaporator unit with triple axial fans, subtle natural copper coil headers, pure charcoal-black studio background `#0A0A0A`, crisp white rim lighting, zero neon, photorealistic commercial launch photography." |
| `/public/assets/images/equipment/control-panel.webp` | Industrial refrigeration PLC & telemetry control enclosure | `1920x1080` | `16:9` | Equipment Showcase (Controls) | "Brushed stainless steel and dark gunmetal industrial refrigeration control cabinet with monochrome telemetry readout and precision rotary isolator, pure charcoal-black studio `#0A0A0A`, directional white rim light, editorial product photography." |
| `/public/assets/images/industries/cold-room-interior.webp` | Modular insulated cold room / blast freezer interior | `1920x1080` | `16:9` | Cold Room Solutions & Cold Storage sector | "Architectural monochrome interior photograph of a clean industrial walk-in cold storage facility, insulated stainless steel panels, overhead brushed aluminium evaporators, subtle condensation mist, deep charcoal shadows, high contrast white architectural lighting." |
| `/public/assets/images/industries/food-beverage.webp` | Hygienic food & beverage process cooling line | `1920x1080` | `16:9` | Industries — Food & Beverage | "Minimalist dark architectural shot of stainless steel food processing refrigeration manifolds and insulated piping in a modern UK facility, moody charcoal shadows, crisp rim light." |
| `/public/assets/images/industries/retail-hospitality.webp` | Commercial retail & hospitality back-of-house condensing system | `1920x1080` | `16:9` | Industries — Retail & Hospitality | "Sleek low-noise dark gunmetal commercial refrigeration condensing unit with natural copper suction lines, pure charcoal studio lighting, minimal editorial photography." |
| `/public/assets/images/industries/healthcare-pharma.webp` | Precision temperature-controlled pharmaceutical storage suite | `1920x1080` | `16:9` | Industries — Healthcare | "Ultra-clean monochrome pharmaceutical cold storage chamber with brushed stainless racking and digital temperature validation sensors, moody dark charcoal architectural lighting." |
| `/public/assets/images/projects/verified-*.webp` | Real completed UK Shacoolease installation photography | `1920x1080` | `16:9` | `/projects` & `/projects/[slug]` | Replace development placeholders with photographed Shacoolease client installations once signed off. |

---

## 3. Unverified Company Content Checklist (Requires Client Sign-Off)

1. **Registered Office & Operational Address:** Currently displayed as `[Registered UK Address — Pending Confirmation]`.
2. **Verified Telephone & Emergency Support Policy:** Currently displayed as placeholder `[Telephone — Pending Confirmation]`; 24/7 SLA wording is intentionally omitted until verified.
3. **Accreditations & Registrations:** Verify and supply exact registration numbers (e.g., REFCOM / F-Gas Company Certification, SafeContractor, CHAS, Companies House number for Sha CoolEase Ltd).
4. **Completed Projects & Client Case Studies:** Current entries on `/projects` are explicitly labelled as **Illustrative Engineering Briefs (Development Placeholders)**.
5. **Legal & Compliance Drafts:** `/privacy-policy`, `/cookie-policy`, and `/terms` are marked as **Draft Templates Requiring Legal Review** under UK GDPR & the Data Protection Act 2018.

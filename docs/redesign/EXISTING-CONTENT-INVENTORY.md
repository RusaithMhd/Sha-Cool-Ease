# SHA CoolEase LTD — Existing Content & Route Preservation Inventory

**Company:** SHA CoolEase LTD (`https://shacoolease.co.uk`)  
**Market:** United Kingdom (`en-GB`)  
**Official Contact:** `sales@shacoolease.co.uk` | `07495 786293` (`+44 7495 786293`)  

---

## 1. Existing Routes & Preservation Mapping

| Existing Route | Page Title / Purpose | Retained Business Content | Associated Assets | Redesigned Route |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Homepage | Positioning, all 6 services, 6 equipment categories, 4-stage cooling cycle, About overview, 7 industries, 3 illustrative project briefs, 6-stage process, operational efficiency, maintenance, 3-step backend-free quote form | `r01`, `r02`, `r08`, `r17`, `r19`, etc. | `/` (Clean corporate B2B homepage prioritising Remote Chillers & Cold Rooms while retaining all solutions, services, industries, capabilities & enquiry form) |
| `/solutions` *(new hub)* | Complete Refrigeration Solutions | Centralised overview of Remote Chillers, Cold Rooms, and all 6 equipment/solution categories | `r08`, `r02`, `r01`, `r03`, `r04`, `r05`, `condenser-skid`, `plate-heat-exchanger` | `/solutions` |
| `/solutions/remote-chillers` *(new primary landing)* | Remote Chillers | Open-front & glass-door multideck chillers, remote display cabinets, serve-over counters, applications, services, FAQs & quote CTA | `r08-retail-refrigerated-display-cases.webp`, `r01-commercial-refrigeration-back-of-house.webp` | `/solutions/remote-chillers` |
| `/solutions/cold-rooms` *(new primary landing)* | Cold Rooms | Walk-in chillers, walk-in freezers, modular & bespoke cold rooms, commercial & industrial cold storage, requirements, FAQs & quote CTA | `r02-walk-in-cold-room-solution.webp`, `r07`, `r09`, `r12`, `r18` | `/solutions/cold-rooms` (preserved alongside `/services/cold-room-solutions`) |
| `/services` | Engineering Services Overview | All 6 verified service disciplines | `r01`, `services/*.webp`, `r02`, `r13`, `r15`, `r17` | `/services` |
| `/services/commercial-refrigeration` | Commercial Refrigeration | Commercial chilled/frozen retail, hospitality & back-of-house systems | `r01-commercial-refrigeration-back-of-house.webp`, `r08` | `/services/commercial-refrigeration` |
| `/services/industrial-refrigeration` | Industrial Refrigeration | High-capacity industrial plant, secondary cooling, heat exchangers | `industrial-refrigeration.webp`, `r17`, `r19` | `/services/industrial-refrigeration` |
| `/services/cold-room-solutions` | Cold Room Solutions | Insulated walk-in chiller & freezer chambers, vapour barriers | `r02-walk-in-cold-room-solution.webp`, `r07` | `/services/cold-room-solutions` |
| `/services/installation` | Installation & Commissioning | Mechanical pipework, electrical control, pressure testing & commissioning | `r13-refrigeration-installation-engineer.webp`, `r14` | `/services/installation` |
| `/services/maintenance` | Service & Maintenance | Preventive inspections, coil cleaning, thermodynamic diagnosis & repair | `r15-refrigeration-preventive-maintenance-inspection.webp`, `r06` | `/services/maintenance` |
| `/services/energy-efficiency` | Energy Efficiency | Heat recovery, head-pressure balance, lifecycle optimisation | `r17-refrigeration-heat-recovery-plant.webp` | `/services/energy-efficiency` |
| `/industries` | Industries & Applications | Food & Beverage, Retail, Hospitality, Cold Storage, Logistics, Manufacturing, Healthcare | `r08`, `r09`, `r10`, `r11`, `r18`, `plant-environment.webp`, `plate-heat-exchanger.webp` | `/industries` |
| `/about` | About SHA CoolEase LTD | Company identity, engineering philosophy, UK scope (no fabricated claims) | `r16`, `r20`, `r13` | `/about` |
| `/projects` & `/projects/[slug]` | Illustrative Project Briefs | Dual-Stage Process Chiller Skid, Multi-Zone Cold Storage Plant, Modular Chiller & Freezer Suite (marked as illustrative templates) | `project-skid.webp`, `r19`, `r12`, `project-chiller.webp` | `/projects` & `/projects/[slug]` |
| `/insights` & `/insights/[slug]` | Technical Resources / Insights | Superheat & compressor longevity, Condenser fouling & head pressure, Cold room envelope integrity | `screw-rotors-macro.webp`, `r06`, `r07` | `/insights` & `/insights/[slug]` |
| `/careers` | Careers | Open engineering enquiry details (`sales@shacoolease.co.uk`) | — | `/careers` |
| `/contact` | Contact SHA CoolEase LTD | Official email, UK telephone, WhatsApp, multi-step enquiry form | — | `/contact` |
| `/request-a-quote` | Request a Quote | Pre-selectable solution/service quote form with Email, WhatsApp, Native Share, ZIP Package & Copy | — | `/request-a-quote` |
| `/privacy-policy`, `/cookie-policy`, `/terms` | Legal & Governance | UK GDPR notice, cookie storage disclosure, website terms | — | `/privacy-policy`, `/cookie-policy`, `/terms` |

---

## 2. Preserved Verified Equipment & Service Entities (`src/content/site-data.ts`)
- **Primary Highlighted Solutions:** Remote Chillers (`r08`), Cold Rooms (`r02`, `cold-room-solutions`).
- **Equipment Categories (6):** Industrial Compressors, Condensers, Evaporators, Heat Exchangers, Expansion Valves, Refrigeration Control Systems.
- **Services (6):** Commercial Refrigeration, Industrial Refrigeration, Cold Room Solutions, Installation and Commissioning, Service and Maintenance, Energy Efficiency.
- **Industries (7):** Food & Beverage, Retail, Hospitality, Cold Storage, Logistics, Manufacturing, Healthcare.
- **Working Workflows Retained:** Backend-free `MultiStepQuoteForm` (`clientEnquirySchema`, `mailto:`, `wa.me`, `navigator.share` file sharing, `fflate` ZIP download, clipboard copy), SEO JSON-LD, `sitemap.ts`, `robots.ts`, and `CookieBanner`.

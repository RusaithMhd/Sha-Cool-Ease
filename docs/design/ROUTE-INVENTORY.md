# Route inventory

Discovered from the App Router source and confirmed against the production build. Dynamic content routes are listed as their generated slugs.

| Route | Kind |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services index |
| `/services/commercial-refrigeration` | Service detail |
| `/services/industrial-refrigeration` | Service detail |
| `/services/cold-room-solutions` | Service detail |
| `/services/installation` | Service detail |
| `/services/maintenance` | Service detail |
| `/services/energy-efficiency` | Service detail |
| `/industries` | Industry index |
| `/projects` | Project index |
| `/projects/chilled-process-skid-brief` | Project detail |
| `/projects/multi-rack-cold-storage-brief` | Project detail |
| `/projects/modular-cold-room-monoblock-brief` | Project detail |
| `/insights` | Insights index |
| `/insights/superheat-and-compressor-longevity` | Insight detail |
| `/insights/condenser-fouling-and-head-pressure` | Insight detail |
| `/insights/cold-room-envelope-integrity` | Insight detail |
| `/careers` | Careers |
| `/contact` | Contact |
| `/request-a-quote` | Quote form |
| `/privacy-policy` | Privacy policy |
| `/cookie-policy` | Cookie policy |
| `/terms` | Terms |
| `/_not-found` | Custom 404 (served for unknown paths with HTTP 404) |
| `/api/quote` | Quote API route |
| `/icon.svg`, `/robots.txt`, `/sitemap.xml` | App metadata endpoints |

The production build classifies the static pages as prerendered and the content details as statically generated. `/request-a-quote` and `/api/quote` are dynamic.

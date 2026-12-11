# Sha-Cool-Ease

Official Next.js website for **SHA CoolEase LTD** — Commercial and industrial refrigeration engineering across the United Kingdom.

## Official Contact Channels
- **Sales Email:** `sales@shacoolease.co.uk`
- **UK Telephone / WhatsApp:** `07495 786293` (`+44 7495 786293`)

## Backend-Free Enquiry & Document Handling
All contact and quotation workflows operate client-side without external mail relays, SMTP credentials, or server-side file storage:

- **Direct Email (`mailto:`):** Constructs an encoded `mailto:sales@shacoolease.co.uk` link prefilled with subject and complete customer/project details.
- **Direct WhatsApp (`wa.me`):** Opens `https://wa.me/447495786293?text=...` in a new tab with the formatted enquiry ready to review and send.
- **Native Document Sharing (`navigator.share` / `navigator.canShare`):** Automatically surfaces a **Share enquiry with documents** primary action when files are attached and the user's browser supports Web Share Level 2 file sharing (common on iOS Safari and Android Chrome). Users choose the destination app manually in the system share sheet.
- **Client-Side ZIP Enquiry Package (`fflate`):** Generates `SHA-CoolEase-Enquiry-YYYYMMDD.zip` directly in browser memory containing `enquiry-summary.txt` plus up to 3 selected supporting documents (`PDF`, `DWG`, `DXF`, `JPG`, `JPEG`, `PNG`, `WEBP`; max `10 MB` per file) with collision-safe filenames.
- **Copy Enquiry Fallback:** Copies the complete formatted enquiry text to the clipboard if external applications are unavailable.

### Browser & Platform Limitations
- Browsers cannot automatically attach local files via `mailto:` or `https://wa.me/` links; when documents are selected, the enquiry explicitly reminds customers to attach them manually or use **Download enquiry package** / **Share enquiry with documents**.
- Desktop browsers typically do not support sharing arbitrary files via `navigator.canShare({ files })`, in which case the UI gracefully falls back to direct Email, WhatsApp, ZIP package download, and Copy Enquiry.
- Selected documents remain in browser memory only and are never persisted to `localStorage` or uploaded to a server.

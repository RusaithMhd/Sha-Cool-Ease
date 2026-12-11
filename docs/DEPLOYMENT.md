# SHACOOLEASE — Deployment Guide

## 1. Environment Variables

Configure the following environment variables on your hosting provider (Vercel, Netlify, or Node.js container):

| Variable | Required | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical UK domain (`https://shacoolease.co.uk`) |
| `RESEND_API_KEY` | Recommended | Resend API key for live quotation email dispatch (`re_...`) |
| `QUOTE_RECIPIENT_EMAIL` | Recommended | Live destination inbox (e.g. `enquiries@shacoolease.co.uk`) |
| `QUOTE_FROM_EMAIL` | Optional | Verified sender domain address |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Optional | Sanity project ID if enabling headless CMS sync |
| `NEXT_PUBLIC_SANITY_DATASET` | Optional | Sanity dataset name (default `production`) |
| `SANITY_API_READ_TOKEN` | Optional | Sanity read token |

> If `RESEND_API_KEY` or `QUOTE_RECIPIENT_EMAIL` are omitted, `/api/quote` validates requests server-side and returns an explicit `development` mode notice without claiming an email was dispatched.

## 2. Production Build & Verification

```bash
npm ci
npm run typecheck
npm run lint
npm run build
npm run start
```

## 3. Caching & Static Assets

- `/assets/sequences/compressor/*.webp` and `/assets/models/shacoolease-compressor.glb` are static assets under `public/`. Ensure long-lived immutable CDN caching (`Cache-Control: public, max-age=31536000, immutable`) on `/assets/**` and `/draco/**` once asset versions are stable.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`) are configured directly in `next.config.ts`.

## 4. Post-Deployment Smoke Checks

1. Verify `https://shacoolease.co.uk/sitemap.xml` and `https://shacoolease.co.uk/robots.txt`.
2. Verify `/request-a-quote` submits cleanly and returns `deliveryMode: "live"` with Resend configured.
3. Confirm Lighthouse scores on mobile and desktop profiles.

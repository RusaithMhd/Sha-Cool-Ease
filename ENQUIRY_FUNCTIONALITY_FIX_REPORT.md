# SHA CoolEase LTD — Enquiry System Functionality Fix Report

## 1. Confirmed Root Causes
1. **Async Validation Breaking Browser User Activation:** Previously, `handleSendViaEmail`, `handleSendViaWhatsApp`, `handleNativeShare`, and `handleCopyEnquiry` awaited React Hook Form's asynchronous `trigger()` before invoking `window.open(...)`, `navigator.share(...)`, or `navigator.clipboard.writeText(...)`. In iOS Safari, Android Chrome, and popup-blocking desktop browsers, `await` breaks transient user activation, causing `NotAllowedError` on `navigator.share` and blocked popups on `window.open`.
2. **Indirect Navigation Instead of Genuine Anchors:** `Email` and `WhatsApp` were rendered solely as `<button>` handlers calling `window.location.href` / `window.open` after an async tick rather than genuine `<a href="mailto:...">` and `<a href="https://wa.me/...">` elements when form data is valid.
3. **Cross-Step Validation Recovery:** When `trigger()` failed on a previous unrendered step, the user received no automatic step navigation or focus management to the invalid input.
4. **Incomplete `ShareData` & Secure-Context Feature Detection:** `canShareFilesNatively` previously checked `{ files }` without checking `window.isSecureContext` or testing the actual `{ title, text, files }` payload, and lacked specific handling for `NotAllowedError`, `InvalidStateError`, `TypeError`, and `DataError`.
5. **Clipboard Manual Fallback Missing:** If `navigator.clipboard.writeText` threw or ran in a non-secure context, no selectable `<textarea>` fallback was rendered.
6. **ZIP Archive Path Structure:** Generated archives previously placed files at root (`enquiry-summary.txt` + filenames) instead of `01-Enquiry-Summary.txt` + `Supporting-Documents/`.

---

## 2. Modified & Added Files
| File | Role & Changes |
| :--- | :--- |
| `src/config/site.ts` | Centralized official company contacts (`sales@shacoolease.co.uk`, `07495 786293`, `+44 7495 786293`, `447495786293`, `https://wa.me/447495786293`). |
| `src/lib/enquiry.ts` | Shared `formatEnquiryMessage`, `buildMailtoUrl`, and `buildWhatsAppUrl` with `CUSTOMER DETAILS`, `PROJECT DETAILS`, `PROJECT REQUIREMENTS`, and `SUPPORTING DOCUMENTS` (plus manual attachment reminder). |
| `src/lib/enquiry-package.ts` | Client-side `validateEnquiryFiles`, `buildSharePayload`, `canShareFilesNatively`, synchronous `startNativeShare` (with `AbortError`/`NotAllowedError`/`InvalidStateError`/`TypeError`/`DataError` handling), and `generateEnquiryZipBlob` outputting `SHA-CoolEase-Enquiry-YYYYMMDD.zip` (`01-Enquiry-Summary.txt` + `Supporting-Documents/...`). |
| `src/components/forms/MultiStepQuoteForm.tsx` | Added `shouldUnregister: false`, reactive `useWatch` precomputed `preparedEnquiry`, synchronous `prepareEnquiry()` with step-back & focus recovery, genuine `<a href>` Email & WhatsApp anchors when valid, synchronous `shareEnquiryWithDocuments()`, real ZIP download, clipboard copy with selectable `<textarea>` fallback, and `goToPreviousStep()`. |
| `tests/e2e.spec.ts` | Added end-to-end Playwright suite covering `TEST 01`–`TEST 15` across desktop (`1440px`) and mobile (`390px`) viewports. |
| `README.md` | Documented backend-free enquiry architecture, supported formats, and browser/OS limitations. |

---

## 3. Verification Results (Production Build + Playwright)

| Check | Outcome | Details |
| :--- | :--- | :--- |
| `npm run typecheck` | Pass (exit 0) | Zero TypeScript errors across `src/` and `tests/e2e.spec.ts`. |
| `npm run build` | Pass (exit 0) | Next.js `16.5.1` (Turbopack) compiled and generated all 30 routes. |
| `npm run test:e2e` | **15 passed, 1 skipped (0 failed)** | Ran across `desktop` and `mobile` Playwright projects (`21.2s`). |
| Email (`TEST 01–02`) | Verified | `form a[href^='mailto:sales@shacoolease.co.uk']` contains encoded subject (`Project Enquiry — ...`) and complete body with customer, project, multiline description, and document filenames. |
| WhatsApp (`TEST 03–04`) | Verified | `a[href^='https://wa.me/447495786293?text=']` contains encoded complete enquiry and preserves `\n` and special characters (`&`, `°C`). |
| Native Share (`TEST 05–06`) | Verified | Button hidden on desktop (`desktop` unsupported); visible and invokes `navigator.share({ title, text, files })` synchronously on supported mobile context with real `File` objects. |
| ZIP Package (`TEST 07–08`) | Verified | Downloads `SHA-CoolEase-Enquiry-YYYYMMDD.zip`; `fflate.unzipSync` verified `01-Enquiry-Summary.txt` + `Supporting-Documents/plant-layout.pdf` + `Supporting-Documents/coldroom-cad.dwg` intact. |
| Clipboard (`TEST 09`) | Verified | Copies complete formatted text to `navigator.clipboard.writeText` and displays `"Enquiry copied"`; renders selectable `<textarea>` fallback on permission/context failure. |
| Back & State (`TEST 10`) | Verified | Returning from Step 3 to Step 2 and back preserves entered values (`Birmingham B1`) and attached `File` objects. |
| Validation & Privacy (`TEST 11–12`) | Verified | Empty fields and missing privacy consent block communication actions and display inline errors. |
| Network / Runtime / Overflow (`TEST 13–15`) | Verified | `0` `/api/quote` requests, `0` console/page errors, `0px` horizontal overflow on desktop (`1440px`) and mobile (`390px`). |
| `npm run lint` | Not configured | Exits with missing `eslint.config.(js|mjs|cjs)` in repository root (pre-existing). |

---

## 4. Remaining Browser Limitations & Manual Testing Checklist
- **Automated vs. OS Handoff:** Playwright verifies exact URLs, ZIP bytes, clipboard writes, and `navigator.share` payloads via controlled browser mocks without sending live customer messages. Actual mail app / WhatsApp Desktop / iOS Share Sheet app handoff requires manual verification on physical iOS Safari, Android Chrome, and Windows/macOS desktop clients.
- **Direct Link Attachment Restriction:** Standard browser `mailto:` and `https://wa.me/` protocols cannot auto-attach local files. Customers using Email or WhatsApp directly are explicitly prompted to attach selected files manually or download `SHA-CoolEase-Enquiry-YYYYMMDD.zip`.
- **Desktop Web Share Support:** Desktop browsers generally return `false` from `navigator.canShare({ files })`; the UI automatically hides **Share enquiry with documents** and prioritizes Email, WhatsApp, ZIP package download, and Copy enquiry.

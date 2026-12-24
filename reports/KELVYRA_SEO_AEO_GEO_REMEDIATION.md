# Kelvyra — Master SEO + AEO + GEO Remediation Report

- **Date:** 2026-12-24
- **Website:** `https://www.kelvyra.in/` (preferred canonical hostname)
- **Business:** Kelvyra (Lucknow, Uttar Pradesh, India — remote worldwide)
- **Practices:** Custom Next.js Web Development & B2B Lead Generation / Data Research
- **Audit Reference:** OpenSEO Domain Audit `0cfe4398-178d-4094-b57b-9c0d828f49c4`
- **Deployment Policy:** Repository changes verified locally **without pushing or deploying** pending explicit authorization.

---

## A. Executive Summary

Investigation of the Kelvyra Next.js 16 (App Router) repository confirmed the exact root causes behind the OpenSEO, Google Search Console, GA4, and Lighthouse findings:

1. **P0 Canonical Host Mismatch (23 audit hits):** Live Vercel hosting redirects `https://kelvyra.in/` → `https://www.kelvyra.in/` (HTTP 308), and Google selected `https://www.kelvyra.in/` as canonical. However, every codebase file (`app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `lib/config/site.ts`, page-level JSON-LD, and `public/llms.txt`) defaulted to non-www `https://kelvyra.in` (and `lib/email/templates.ts` defaulted to `https://kelvyra.vercel.app`).
2. **P1 Metadata Lengths (5 long titles, 6 long descriptions):** Page titles combined with the `%s | Kelvyra` template exceeded 60 characters on About (66), Contact (68), and Services (65), and homepage/hub descriptions exceeded 160 characters (homepage was 228 characters).
3. **P1 Heading Hierarchy Skips (6 hits):**
   - `components/LeadFlowVisual.tsx` rendered `<h4>` and `<h5>` headings out of order.
   - `components/LeadIntakeForm.tsx` rendered `<h3>` step headings before the page's `<h2>`.
   - `components/ProjectCard.tsx` rendered `<h3>` project titles directly under `/work`'s `<h1>` without a preceding `<h2>`.
4. **P1 GA4 / GTM Contamination & Mobile LCP Block:** `app/layout.tsx` loaded `https://www.googletagmanager.com/gtm.js?id=GTM-TPL9RRGP` unconditionally on `localhost`, Vercel preview URLs, and production, contributing both to development traffic contamination (24 localhost views, 1 preview view) and ~80 KiB unused JS on mobile Lighthouse.
5. **P1 Accessibility (Contrast & Label-in-Name):**
   - Muted `#64748B` footer text on `#05080F` fell below WCAG AA 4.5:1 contrast.
   - Navbar and Footer logo links used `aria-label="Kelvyra Home"` while visible text read `"Kelvyra. Agency"`.
6. **P1 AEO / GEO Service Content:** Expanded `/web-development` and `/lead-generation` with the exact 5 high-intent buyer FAQs each (strictly mirrored in `FAQPage` JSON-LD) and added `BreadcrumbList` + `WebPage` JSON-LD to `/start-a-project`.

All unrelated uncommitted user changes (`app/globals.css`, `app/page.tsx`, `components/SpatialHeroVisual.tsx`, `components/TiltCard3D.tsx`, `AGENTS.md`) were preserved untouched.

---

## B. Modified & Added Files

| File | Purpose |
|---|---|
| `lib/config/site.ts` | Exported single-source-of-truth `CANONICAL_HOST = 'www.kelvyra.in'` and `SITE_URL` (`https://www.kelvyra.in`). |
| `lib/email/templates.ts` | Replaced legacy `https://kelvyra.vercel.app` fallback with `https://www.kelvyra.in`. |
| `app/robots.ts` | Aligned `sitemap` and `host` to `SITE_URL` (`https://www.kelvyra.in`). |
| `app/sitemap.ts` | Aligned all canonical URLs to `SITE_URL` (`https://www.kelvyra.in`). |
| `public/llms.txt` | Updated all URLs to preferred `https://www.kelvyra.in` host. |
| `components/AnalyticsLoader.tsx` *(new)* | Production-only (`window.location.hostname === 'www.kelvyra.in'`), idle-deferred GTM loader (`GTM-TPL9RRGP`). |
| `app/layout.tsx` | Switched to `SITE_URL`, tightened homepage meta description (119 chars), replaced render-blocking unconditional GTM with `<AnalyticsLoader />`. |
| `app/about/page.tsx` | Set `title: { absolute: 'About Kelvyra | Web & B2B Data Agency' }`, tightened description, switched to `SITE_URL`. |
| `app/contact/page.tsx` | Set `title: { absolute: 'Contact Kelvyra | Start a Project' }`, tightened description, switched to `SITE_URL`. |
| `app/services/page.tsx` | Set `title: { absolute: 'Web & B2B Data Services | Kelvyra' }`, tightened description, switched to `SITE_URL`. |
| `app/work/page.tsx` | Switched JSON-LD `siteUrl` to `SITE_URL`. |
| `app/blog/page.tsx` | Switched JSON-LD `siteUrl` to `SITE_URL`. |
| `app/blog/[slug]/page.tsx` | Switched canonical/JSON-LD `siteUrl` to `SITE_URL`. |
| `app/services/[slug]/page.tsx` | Switched canonical/JSON-LD `siteUrl` to `SITE_URL`. |
| `app/web-development/page.tsx` | Switched to `SITE_URL`, tightened metadata, expanded visible + JSON-LD FAQs to all 5 buyer questions. |
| `app/lead-generation/page.tsx` | Switched to `SITE_URL`, tightened metadata, expanded visible + JSON-LD FAQs to all 5 buyer questions. |
| `app/start-a-project/page.tsx` | Added `WebPage` + `BreadcrumbList` JSON-LD using `SITE_URL`. |
| `components/ProjectCard.tsx` | Promoted card title `<h3>` → `<h2>` (fixes `/work` heading skip). |
| `components/LeadFlowVisual.tsx` | Changed decorative pipeline labels `<h4>`/`<h5>` → `<p>` (fixes heading skips). |
| `components/LeadIntakeForm.tsx` | Promoted step headings `<h3>` → `<h2>` and timeline `<h4>` → `<h3>` (fixes `/start-a-project` heading skip). |
| `components/Footer.tsx` | Raised muted `#64748B` text to `#94A3B8` (WCAG AA/AAA) and aligned logo accessible name to visible text. |
| `components/Navbar.tsx` | Raised `"Agency"` subtitle `#64748B` → `#94A3B8` and aligned logo accessible name to visible text. |

---

## C. Fix Verification Table

| Issue | Previous State | Correction | Verification |
|---|---|---|---|
| Canonical host mismatch (23 hits) | Code defaulted to `https://kelvyra.in` while Vercel redirected to `www` | Unified `CANONICAL_HOST` & `SITE_URL` = `https://www.kelvyra.in` everywhere | Code grep + `next build` |
| Long titles (5 hits) | About 66, Contact 68, Services 65 chars | Concise 33–58 char titles | Verified lengths |
| Long meta descriptions (6 hits) | Homepage 228 chars, verbose hub descriptions | Concise 118–140 char descriptions | Verified lengths |
| Heading hierarchy skips (6 hits) | `h4`/`h5` in `LeadFlowVisual`, `h3` in `ProjectCard` & `LeadIntakeForm` | Fixed to logical `h1 → h2 → h3` / `<p>` | Verified across TSX |
| GA4 dev/preview contamination | GTM loaded on `localhost` & preview URLs | `AnalyticsLoader` allows only `www.kelvyra.in` | Verified logic |
| Mobile GTM unused JS (~80 KiB) | Eager `<script async>` in `<head>` | Deferred via `requestIdleCallback` (timeout 3s) | Local build verified; live Lighthouse retest pending deploy |
| Footer contrast & logo accessible names | `#64748B` on `#05080F`, mismatched `aria-label` | Raised to `#94A3B8`, visible text + `.sr-only` `" — Home"` | Verified in TSX |
| AEO buyer questions | 3 FAQs on pillar pages | 5 core buyer FAQs each (visible + JSON-LD parity) | Verified in TSX |

---

## D. Remaining Issues & Ownership

### Fixed (Locally Verified — Pending Authorization to Push/Deploy)
- Canonical host standardization (`https://www.kelvyra.in`) across metadata, sitemap, robots.txt, JSON-LD, `llms.txt`, and email templates.
- Title/description lengths, heading hierarchy, footer contrast, logo accessible names, prod-only deferred GTM loader, and expanded AEO FAQs.

### Requires Hosting-Side Action (Vercel `kelvyra-8dzh`)
- **Update `NEXT_PUBLIC_SITE_URL` on Vercel `kelvyra-8dzh`** from `https://kelvyra.in` to **`https://www.kelvyra.in`** so runtime env matches the canonical host!
- Connect **Supabase Marketplace Integration** (or add `SUPABASE_SERVICE_ROLE_KEY` as Sensitive) and add `RESEND_API_KEY` on `kelvyra-8dzh`.
- Check Cloudflare email-decode script (if proxied externally; not injected by Next.js repo code).

### Requires Google-Side Action (GSC & GA4)
1. **Google Search Console (`sc-domain:kelvyra.in`)** — after authorized deploy:
   - Resubmit sitemap: **`https://www.kelvyra.in/sitemap.xml`**
   - Request indexing for:
     - `https://www.kelvyra.in/`
     - `https://www.kelvyra.in/services`
     - `https://www.kelvyra.in/web-development`
     - `https://www.kelvyra.in/lead-generation`
     - `https://www.kelvyra.in/about`
     - `https://www.kelvyra.in/work`
     - `https://www.kelvyra.in/blog`
     - `https://www.kelvyra.in/start-a-project`
2. **Bing Webmaster Tools:** Import from GSC or submit `https://www.kelvyra.in/sitemap.xml` (supports ChatGPT Search / Copilot indexing).
3. **GA4 (`G-9TD9ZG5WZW`):** Verify in Realtime that only `www.kelvyra.in` sends hits and zero `localhost`/preview hits appear after deploy. Audit GTM container `GTM-TPL9RRGP` to remove unused legacy tags/triggers (reduces the remaining GTM JS payload).

### Requires User Approval
- Confirm whether to switch public contact email from `contact@kelvyra.in` to a verified `@kelvyra.in` mailbox (NOT changed because no verified mailbox was provided).
- Authorize `git commit`, `git push origin main`, and Vercel production deployment.

### Cannot Be Verified Yet (Pre-Deploy)
- Post-deploy live Lighthouse mobile scores (90+ target), live HTTP response codes on `www`, and live GSC canonical convergence.

---

## E. Deployment Checklist (When Authorized)
1. Set `NEXT_PUBLIC_SITE_URL=https://www.kelvyra.in` in Vercel `kelvyra-8dzh` Environment Variables (Production, Preview, Development).
2. Confirm `git diff` includes only intended changes (preserving unrelated UI edits).
3. Commit and push to `main` (Vercel `kelvyra-8dzh` deploys automatically).
4. Verify live `https://www.kelvyra.in/robots.txt`, `https://www.kelvyra.in/sitemap.xml`, and `https://www.kelvyra.in/llms.txt` return HTTP 200 and reference `https://www.kelvyra.in` exclusively.
5. Re-run Google Rich Results Test, `validator.schema.org`, and Lighthouse Mobile + Desktop.
6. Resubmit `https://www.kelvyra.in/sitemap.xml` in GSC and Bing Webmaster Tools.

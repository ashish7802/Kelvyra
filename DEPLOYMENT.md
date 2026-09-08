# Kelvyra Production Deployment & Infrastructure Guide

This guide details the exact steps to configure, deploy, and verify the Kelvyra full-stack website and lead management platform on **Vercel**, **Supabase**, and **Resend**.

---

## 1. Supabase Setup (Database & Authentication)

### Step 1.1: Create a New Supabase Project
1. Log into your Supabase Dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard).
2. Click **New Project**, select your organization, and choose a region closest to your target audience (e.g., `ap-south-1` Mumbai or `eu-central-1` Frankfurt).
3. Set a strong database password and copy your project URL and API keys.

### Step 1.2: Execute Database Schema & Policies
1. In your Supabase Dashboard, navigate to the **SQL Editor** tab (left sidebar).
2. Open the file `SUPABASE_SETUP.sql` located at the root of this repository.
3. Paste the entire contents into the SQL Editor and click **Run**.
4. This script executes:
   - Enables `pgcrypto` extension for cryptographic UUIDs.
   - Creates the `leads`, `lead_activities`, `lead_notes`, and `portfolio_projects` tables.
   - Sets up deterministic scoring constraints and audit triggers.
   - Configures Row Level Security (RLS) policies.
   - Seeds the verified Studio Concept Projects & Architecture Demos.

### Step 1.3: Enable Email / Password Authentication
1. Go to **Authentication** > **Providers** > **Email**.
2. Ensure **Email provider** is enabled.
3. In **Authentication** > **Users**, click **Add user** > **Create user**.
4. Enter the email matching your admin address (e.g., `kelvyra@outlook.com`) and assign a secure password.
5. In your environment variables, configure `ADMIN_EMAIL=kelvyra@outlook.com`.

---

## 2. Resend Setup (Transactional Emails)

1. Sign up / log into [Resend](https://resend.com).
2. Go to **Domains** > **Add Domain** (e.g., `kelvyra.com`).
3. Add the generated MX, SPF, and DKIM DNS records to your domain DNS manager (e.g., Cloudflare or Namecheap) and click **Verify**.
4. Once verified, go to **API Keys** > **Create API Key** with "Sending access".
5. Set `RESEND_FROM_EMAIL=Kelvyra Studio <contact@kelvyra.com>` (or an authorized sender address).

---

## 3. Vercel Deployment & Environment Configuration

### Step 3.1: Deploy to Vercel (Git Integration)
1. Push your repository to GitHub (`ashish7802/Kelvyra`).
2. Log into [Vercel](https://vercel.com) and click **Add New...** > **Project**.
3. Select the `Kelvyra` repository.
4. Keep the default settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
5. The repository includes `.npmrc` (`legacy-peer-deps=true`) and standard package specifications, ensuring npm resolves dependencies without peer collision errors.

### Step 3.2: Environment Variables (Optional for Preview, Required for Production Persistence)
The app is designed with a resilient fallback system: it will build and run immediately even before environment variables are added. To enable cloud database persistence and transactional emails, add these in Vercel (**Project Settings** > **Environment Variables**):

| Variable Name | Environment | Description | Example / Note |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Production, Preview, Dev | Supabase project URL | `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production, Preview, Dev | Supabase anonymous public key | `eyJhbGci...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Production, Preview, Dev | Server-only admin key (never prefix with NEXT_PUBLIC) | `eyJhbGci...` (Server Secret) |
| `RESEND_API_KEY` | Production, Preview, Dev | Resend transactional email key | `re_xxxxxxxxxxxx` |
| `RESEND_FROM_EMAIL` | Production, Preview, Dev | Sender email address | `Kelvyra Studio <notifications@kelvyra.com>` |
| `ADMIN_EMAIL` | Production, Preview, Dev | Authorized administrator login address | `kelvyra@outlook.com` |
| `GEMINI_API_KEY` | Optional (Production) | Server-side Gemini API key for automated lead briefing | Server Secret |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical site URL | `https://kelvyra.vercel.app` |

---

## 4. Production Resilience & Behavior Safeguards

The codebase enforces strict production reliability:
1. **Zero-Config Resilient Fallback:** If Supabase or Resend are unconfigured during initial preview or branch deployments, public inquiry forms, lead scoring, and the admin console remain operational using an in-memory data store with clear preview indicators rather than crashing or returning 503 errors.
2. **Deterministic Qualification Scoring:** Inbound leads are scored across budget, timeline, and requirement detail according to deterministic rules with audit trails.
3. **CSV Formula Injection Defense:** All CSV exports sanitize cell values starting with `=, +, -, @, \t, \r` per OWASP guidelines (CWE-1236).
4. **Honeypot & Bot Defense:** All public forms include invisible honeypots (`website_confirm`) and server-side Zod validation.

---

## 5. Verification & Testing Suite

Run the full engineering verification pipeline locally or in CI:

```bash
# 1. Run unit test suite (Vitest)
npm run test

# 2. Run TypeScript strict type-checking
npm run type-check

# 3. Run ESLint code quality checks
npm run lint

# 4. Compile Next.js production build
npm run build
```

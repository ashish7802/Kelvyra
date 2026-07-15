# Kelvyra Web Platform

A production-ready full-stack web platform built for **Kelvyra** using Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase, and Resend.

---

## ⚡ Technical Stack

- **Framework**: Next.js 15 (App Router, React Server Components)
- **Styling**: Tailwind CSS (Tailwind v4 theme variables)
- **Animations**: Framer Motion
- **Database & Auth**: Supabase (PostgreSQL tables, auth cookies, route middleware protection)
- **Email Dispatcher**: Resend (Transactional client notifications & admin alerts)
- **Validations**: Zod & React Hook Form
- **Monitoring**: Vercel Analytics & Speed Insights

---

## ⚙️ Project Structure

- `/app`: App router layout, globals, dynamic services/portfolio/blog CMS pages, and protected admin node.
- `/components`: Modular UI primitives, Mega Menu navigation, Footer newsletter, and Inquiry modal.
- `/lib`: Helper configs for cookie sessions and Resend alerts templates.
- `/actions`: Server Actions for contact submissions, newsletter, and database CRUD.
- `/public`: Static branding files and favicon assets.

---

## 🛠️ Supabase Database Setup

1. Create a project in [Supabase](https://supabase.com).
2. Go to the **SQL Editor** in the Supabase Dashboard.
3. Open the [SUPABASE_SETUP.sql](file:///C:/Users/KASHIF/.gemini/antigravity/scratch/kelvyra/SUPABASE_SETUP.sql) file located in this project root.
4. Copy the SQL statements and execute them. This will construct:
   - Tables: `services`, `portfolio`, `blog`, `testimonials`, `contacts`, `newsletter`, `projects`, and `settings`.
   - Security: Enable Row Level Security (RLS) policies allowing public read permissions and authenticated admin write capabilities.
   - Seed: Populate tables with premium, realistic developer services and portfolio projects.

---

## 📧 Resend Setup

1. Create a developer account on [Resend](https://resend.com).
2. Go to **API Keys** and click **Create API Key**.
3. Create a key and paste it as `RESEND_API_KEY` in your environment variables.
4. Set up your **Verified Domain** in Resend to enable emails sent from `@yourdomain.com`.

---

## 🚀 Local Development

1. Duplicate `.env.example` as `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Insert your actual Supabase URL, Anon Key, and Resend API key.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local Next.js node:
   ```bash
   npm run dev
   ```

---

## 🌐 Vercel Deployment

1. Initialize a Git repository, commit all files, and push to GitHub/GitLab.
2. In the Vercel dashboard, click **Add New** -> **Project** and select your repository.
3. Expand **Environment Variables** and insert the keys defined in `.env.example`.
4. Click **Deploy**. Vercel will build, optimize assets, and deploy to their edge network automatically.

# Syvon AI — syvonai.com

> **Custom Software, Web Development & AI Automations for Every Business — With or Without AI.**

An agency-grade web platform and operational showcase engineered for **Syvon AI**, an enterprise venture of **Syvon Technologies Pvt Ltd**. Built to deliver high-performance, tailored software solutions—from first-time online storefronts and custom restaurant/hotel order systems to multi-branch inventory tracking, automated CRM pipelines, and autonomous AI agents.

---

## ⚡ Key Highlights & Architecture

- **Next.js 15 App Router & React 19**: Server components, static route optimization, and client transitions.
- **Reactive Cloud Database (Convex)**: Real-time queries and mutations for client inquiry intake and project scoping.
- **Micro-UI Software Previews**: Code-native, interactive previews of live systems (KDS kitchen display, SKU inventory tracker, WhatsApp AI concierge, reactive database sync).
- **Zero AI-Slop Design**: Built under strict typographic, contrast, and alignment standards inspired by `taste-skill`, `hallmark`, and `web-design-guidelines`—no generic purple glow blobs or fake metrics.
- **Ultra-Lean Bundle**: Sub-second TTFB with `<170 kB` first load JS and 0 Cumulative Layout Shift (CLS).
- **Tactile UX**: Smooth Lenis scrolling, 3D perspective card tilting, debounced inputs (350ms), and Vercel/Linear carbon styling.

---

## 🛠️ Solutions Delivered

| Solution | Discipline | Focus & Deliverables |
| :--- | :--- | :--- |
| **Starter Websites & Web Apps** | Non-AI by Default | High-speed Next.js websites, appointment booking, local SEO, and sub-second page loads for first-time online businesses. |
| **Hotel & Restaurant Order Systems** | With or Without AI | Contactless QR table & room ordering, live Kitchen Display System (KDS), automated bill calculation, and manager controls. |
| **Inventory & Warehouse Tracking** | With or Without AI | Multi-branch real-time stock balances, barcode/QR lookup, automated low-stock vendor reorder triggers, and PO generation. |
| **Organizational DBs & Tool Sync** | Automation Core | Eliminates manual copy-pasting by syncing web inquiries, WhatsApp chats, billing tools, and Google Sheets into one live database. |
| **AI Task Automations & Custom Agents** | AI-Powered | 24/7 autonomous WhatsApp assistants, automated PDF/invoice OCR data extraction, and intelligent inquiry qualification. |
| **Bespoke SaaS & Internal Portals** | Custom Engineering | Scalable web platforms, role-based access control (Admin, Staff, Customer), and custom billing workflows built on Convex. |

---

## 📂 Project Structure

```text
├── .agents/                 # Local AI agent skills (hallmark, taste-skill, etc.) [gitignored]
├── convex/                  # Convex reactive database schema & backend mutations
│   ├── schema.ts            # Data models (inquiries, automations, telemetry)
│   └── inquiries.ts         # Mutation handlers for lead intake
├── src/
│   ├── app/
│   │   ├── api/inquiries/   # API route handling inquiry submissions
│   │   ├── globals.css      # Design tokens, typography, and base CSS
│   │   ├── layout.tsx       # Root layout with metadata & smooth scroll provider
│   │   └── page.tsx         # Main landing page assembling all sections
│   ├── components/
│   │   ├── motion/          # Smooth scrolling (Lenis) provider
│   │   ├── providers/       # Convex client context provider
│   │   ├── react-bits/      # Tactile components (TiltedCard, SpotlightCard, etc.)
│   │   ├── sections/        # Section modules (Hero, Solutions, Estimator, Case Studies, Form, Footer)
│   │   │   └── ServiceMicroUIs.tsx # Code-native software & agent UI previews
│   │   └── ui/              # Atom components (Vercel/Linear button specs, skeleton loaders)
│   └── lib/                 # Utilities (debounce, Redis client, clsx helpers)
├── AGENTS.md                # Workspace engineering guidelines and quality mandates
├── DESIGN.md                # Visual design system specification & color tokens
└── package.json             # Dependencies and build scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.18.0 or newer
- **npm** or **pnpm** / **yarn**

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/syvon-ai.git
cd syvon-ai
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Convex Reactive Backend
NEXT_PUBLIC_CONVEX_URL=https://your-convex-deployment.convex.cloud

# Optional: Upstash Redis (for hot caching & rate limiting)
UPSTASH_REDIS_REST_URL=https://your-redis-instance.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_upstash_token
```

### 3. Start Convex Backend

To link your Convex cloud database and generate types:

```bash
npx convex dev
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🧪 Verification & Production Build

To test type safety, bundle size, and build health:

```bash
npm run build
```

Production builds compile in `< 3.0s` with zero warnings and static page pre-rendering.

---

## 🌐 Deployment Guide

### Deploying to Vercel

1. Push this repository to GitHub.
2. In the [Vercel Dashboard](https://vercel.com/new), select **Import Project** and link your repo.
3. In **Environment Variables**, add:
   - `NEXT_PUBLIC_CONVEX_URL`: your live Convex deployment URL.
4. Click **Deploy**. Vercel will build and assign your production deployment.

### Custom Domain Configuration (`syvonai.com`)

In your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.), configure DNS records pointing to Vercel:

| Type | Name / Host | Value | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` | `76.76.21.21` | Automatic / 300 |
| **CNAME** | `www` | `cname.vercel-dns.com` | Automatic / 300 |

---

## 🏢 Company Heritage

**Syvon AI** (`syvonai.com`) is an enterprise venture of **Syvon Technologies Pvt Ltd**.  
All rights reserved. Designed and engineered for high-availability enterprise automation and practical business software.

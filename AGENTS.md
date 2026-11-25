# Syvon AI (syvonai.com) — Workspace Standards & Architecture

**Brand**: **Syvon AI**  
**Domain**: `syvonai.com`  
**Parent Entity**: Syvon Technologies Pvt Ltd  
**Core Mission**: "Custom Software, Web Development & AI Automations for Every Business" — We engineer practical, high-performance software tailored to each client's exact needs, with or without AI. From starter websites and mobile/web apps for first-time online founders to dedicated business systems (Hotel & Restaurant Order Management, Inventory Tracking, Billing/POS) up to automated organizational databases, CRM automations, and autonomous AI agent workflows.

---

## 1. Anti-AI-Slop Design & Craft Standards

### A. Hallmark Anti-Slop Discipline ([Skill Guide](.agents/skills/hallmark/SKILL.md))
* **Banish AI Clichés**: No random purple glow blobs, no fake matrix terminal tickers (`SYS_AUTONOMY`), no invented metrics.
* **Grounded, Real-World Copy**: Address small and growing business owners directly. Speak in terms of real business tools (Hotel Order Management, Inventory Systems, Automated WhatsApp/Email CRM Sync, Next.js Web Apps).
* **Job-Driven Layouts**: The page structure must guide visitors through concrete solutions based on what they are trying to build.

### B. Impeccable Craft & Vocabulary ([Skill Guide](.agents/skills/impeccable/SKILL.md))
* Typographic clarity with high contrast (crisp `#ffffff` headings, readable `#cbd5e1` body).
* Clean architectural borders (`border-slate-800`), purposeful interactive states, and realistic UI mockups.

### C. React Bits & MotionSites
* Tactile micro-interactions (3D card perspective tilt, magnetic buttons, Lenis smooth scrolling) used with restraint to enhance UX, not distract.

---

## 2. Technology Stack & Mandates

* **Frontend**: Next.js 15 (App Router, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide React).
* **Smooth Scrolling**: Lenis.
* **Backend & Database**: **Convex** (Reactive real-time queries and mutations).
* **Caching**: **Upstash Redis** (Hot data caching, rate-limiting).
* **Non-Negotiables**:
  1. Shimmer geometric skeleton loaders (0 CLS).
  2. AVIF / WebP image optimization.
  3. Debounced inputs (350ms window).
  4. Paginated API and database queries.
  5. Redis caching for frequently accessed data.
  6. Zero unused dependencies; lean bundle size (<170 kB first load JS).

---

## 3. Workflow Rule: Manual Localhost Execution
* **Do NOT start `npm run dev` automatically**: The user runs `npm run dev` manually on their end in their terminal.
* Only run builds (`npm run build`) or non-daemon verification commands when testing code changes.

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->

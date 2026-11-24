---
name: ui-ux-pro-max
description: >-
  UI/UX design intelligence for web, mobile, and desktop. Use this skill when designing,
  building, reviewing, or fixing interfaces, enforcing design systems, component states,
  accessible typography, palettes, and production-grade UX standards.
---

# UI/UX Pro Max Design Intelligence Skill

This skill incorporates the **UI/UX Pro Max** framework ([nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)) for building elite, user-centric, production-ready interfaces.

---

## 1. Design System First Philosophy

Never generate ad-hoc UI code without establishing or adhering to a clear design system.

### Visual Tokens & Hierarchy
* **Color Palette**:
  * **Backgrounds**: Slate/Obsidian layers (`#030712`, `#0B0F17`, `#111827`) with subtle border delineations (`border-white/10`).
  * **Accents**: High-contrast, brand-specific primary (e.g., Electric Indigo `#6366F1` or Cyan `#06B6D4`) and luminous accents.
  * **Text Tones**: `text-white` (Headings, 100%), `text-slate-300` (Body, ~85%), `text-slate-400` (Supporting, ~65%), `text-slate-500` (Muted/Placeholders, ~45%).
* **Typography Hierarchy**:
  * Display: Clamp-based fluid sizing with negative letter spacing (`tracking-tight` or `-0.03em`).
  * Body: Readable line-height (`leading-relaxed`), comfortable reading length (65–75 characters max per line).
* **Elevation & Surfaces**:
  * Use multi-layered borders (`border border-white/[0.08]`) and glassmorphic blurs (`backdrop-blur-xl bg-slate-900/60`) over flat gray containers.

---

## 2. The 4 Essential Component States

Every interactive UI component or view MUST handle all 4 states:

1. **Loading State (Skeleton Screens)**:
   * Always match the exact geometry of incoming content to eliminate Cumulative Layout Shift (CLS).
   * Use smooth shimmering pulse gradients rather than generic spinners for page sections.
2. **Empty State**:
   * Informative illustration or subtle icon + human-readable message + clear call-to-action button (e.g., "No active automations yet. Create your first agentic workflow").
3. **Error State**:
   * Non-destructive visual feedback with clear recovery options (Retry button, diagnostic code, or help link).
4. **Success / Active State**:
   * Satisfying micro-feedback: subtle scale bounce, checkmark morph, or non-intrusive toast notification.

---

## 3. Mandatory Performance & UX Standards

### 1. Skeleton Loading Screen Architecture
```tsx
export const CardSkeleton = () => (
  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-sm animate-pulse">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-slate-800" />
      <div className="space-y-2 flex-1">
        <div className="h-4 w-1/3 rounded bg-slate-800" />
        <div className="h-3 w-1/2 rounded bg-slate-800/60" />
      </div>
    </div>
    <div className="mt-6 space-y-3">
      <div className="h-3 w-full rounded bg-slate-800/80" />
      <div className="h-3 w-4/5 rounded bg-slate-800/60" />
    </div>
  </div>
);
```

### 2. High-Efficiency Media (WebP & AVIF)
* Always use Next.js `<Image>` with explicit width, height, and responsive `sizes` attribute.
* Configure `next.config.js` to serve `image/avif` and `image/webp`:
```js
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};
```

### 3. Debounced Search & Autocomplete
* Never trigger API or filter queries on every single keystroke.
* Debounce input events by 300ms–400ms using a clean custom hook:
```tsx
import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay = 350): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}
```

### 4. Paginated API & Data Results
* Implement cursor-based pagination or infinite scroll for data collections.
* In Convex: Utilize `usePaginatedQuery` with batch size defaults (e.g., 10 or 20 items per page) to prevent payload bloat.

### 5. Redis Caching for Hot Data
* Cache high-frequency, read-heavy queries with Upstash Redis or memory-backed caching with TTL expiration.
* Stale-while-revalidate pattern for instant UI delivery.

### 6. Zero Unused Dependencies
* Maintain lean bundles. Periodically audit `package.json` and tree-shake imports (e.g., import specific icons from `lucide-react` rather than heavyweight icon bundles).

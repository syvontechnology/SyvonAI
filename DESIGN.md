# Design System Specification (DESIGN.md)

Inspired by Linear, Vercel, and VoltAgent/awesome-design-md.

## 1. Aesthetic Foundations
* **Archetype**: Precision Engineering & Crafted Utility (Linear + Vercel aesthetic).
* **Atmosphere**: Deep carbon/obsidian (`#000000` to `#090a0f`), razor-sharp 1px structural borders (`rgba(255, 255, 255, 0.08)`), crisp typography, zero fuzzy neon glow blobs.
* **Tone**: Authoritative, pragmatic, human-understandable, and high-craft.

---

## 2. Color Palette & Tokens

### Surfaces & Backgrounds
* **Canvas Background**: `#030712` / `#000000`
* **Card Surface**: `#0B0F17` (rgba(11, 15, 23, 0.8))
* **Elevated Surface**: `#111827` (rgba(17, 24, 39, 0.9))
* **Borders**:
  * Default: `rgba(255, 255, 255, 0.08)`
  * Active / Highlight: `rgba(255, 255, 255, 0.16)`
  * Inner Top Bevel: `inset 0 1px 0 0 rgba(255, 255, 255, 0.06)`

### Typography Tokens
* **Headings**: `#FFFFFF` (Solid, high-contrast) or `#FFFFFF` fading to `#94A3B8` (Slate-400). Never gaudy rainbow gradients.
* **Body Text**: `#CBD5E1` (Slate-300, readable, high WCAG contrast).
* **Muted / Labels**: `#64748B` / `#94A3B8` (Slate-400/500).
* **Accents**:
  * Active States: `#6366F1` (Indigo-500) or `#10B981` (Emerald-500) for operational status.

---

## 3. Component Standards (Vercel & TasteSkill Rules)

### Buttons
* **Primary Button**: Solid white background (`bg-white text-black font-medium hover:bg-neutral-200 active:scale-[0.98]`). Crisp, sharp, authoritative. No fuzzy colored drop shadows.
* **Secondary Button**: Carbon surface (`bg-white/[0.04] border border-white/[0.08] text-white hover:bg-white/[0.08] active:scale-[0.98]`).

### Cards & Layout Discipline
* **Equal Padding & Alignment**: Grid items strictly align to vertical and horizontal baselines (12-column grid or clean 2/3 column splits).
* **No AI Slop Badges**: Remove arbitrary floating pill badges in the hero.
* **Real Operational Data**: Every mockup displays realistic, believable data (Table numbers, SKU codes, kitchen timestamps, inventory units) rather than abstract shapes or fake terminal outputs.

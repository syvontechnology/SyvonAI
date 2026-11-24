---
name: web-design-guidelines
description: >-
  Vercel Web Interface Guidelines from vercel-labs/agent-skills. Use to enforce accessible
  typography, touch targets, state completeness, and high-performance frontend layout standards.
---

# Vercel Web Interface Guidelines

Inspired by [vercel-labs/agent-skills/skills/web-design-guidelines](https://github.com/vercel-labs/agent-skills).

## 1. Typography & Contrast
* Contrast ratio must be at least 4.5:1 for body text.
* Display titles: Tight letter-spacing (`tracking-tight` or `-0.025em`) with comfortable line height (`leading-[1.1]`).
* Solid white headings (`#ffffff`) with subtle slate-400 secondary text (`#94a3b8`).

## 2. Interactive Components & States
* Every button, input, and interactive card must support:
  - Default state
  - Hover state (subtle brightness or border change)
  - Active/Pressed state (`active:scale-[0.98]`)
  - Focus state (clear focus ring `focus-visible:ring-2 focus-visible:ring-white/50`)
  - Disabled state (`opacity-50 pointer-events-none`)
* Touch targets must be at least 44px on mobile devices.

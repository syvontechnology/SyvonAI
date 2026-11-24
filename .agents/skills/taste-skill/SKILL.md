---
name: taste-skill
description: >-
  Taste Skill standards inspired by leonxlnx/taste-skill and tasteskill.dev. Use to eliminate
  generic AI slop (floating pill badges, lazy purple drop shadows, disconnected floating cards)
  and enforce mathematical alignment, editorial typography, and high-craft frontend standards.
---

# Taste Skill (Anti-Slop Design Guidelines)

Inspired by [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) and [tasteskill.dev](https://www.tasteskill.dev).

## 1. The Core House Rules
* **No Floating Cliché Badges in Hero**: Do not place arbitrary floating rounded pill badges in the hero. Let the headline and product speak with confidence.
* **No Fuzzy Neon Drop Shadows**: Never use glowing purple/cyan drop shadows (`shadow-indigo-600/30`) that look like AI templates. Use crisp, physical 1px borders (`border-white/[0.08]`) and subtle inner highlights (`inset 0 1px 0 rgba(255,255,255,0.06)`).
* **Strict Alignment & Margin Discipline**: Left and right margins must align strictly to the grid container. Every element must share a mathematical baseline.
* **Real Operational UI Over Placeholders**: Display actual product data (Table numbers, SKU balances, timestamps, order amounts) rather than abstract gradient rectangles or fake terminal dots.
* **Button Discipline (Linear / Vercel Standard)**:
  - Primary button: Solid crisp white with high-contrast black text.
  - Secondary button: Carbon surface with subtle white border.
  - Tactile active depression: `active:scale-[0.98]`.

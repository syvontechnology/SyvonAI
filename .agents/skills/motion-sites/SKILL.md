---
name: motion-sites
description: >-
  Use this skill when designing, choreographing, or building award-winning, agency-grade website animations,
  smooth scrolling experiences, and cinematic landing page interactions inspired by motionsites.ai.
---

# MotionSites Cinematic Web Animation Skill

This skill guides the design and implementation of top-tier, motion-driven websites inspired by [MotionSites.ai](https://motionsites.ai). It prioritizes smooth inertia scrolling, fluid typography, dark-mode atmospheric lighting, and scroll-linked storytelling that avoids generic AI website layouts.

---

## 1. Aesthetic & Design System Standards

### Visual Language
* **Backgrounds**: Deep tones (`#050508`, `#0A0A0E`, `#0D0D12`) paired with subtle noise texture overlays (`mix-blend-overlay` at 2–4% opacity).
* **Atmospheric Lighting**: Soft, blurred radial light cones (glow blobs) behind key headings and cards using gradients like `radial-gradient(ellipse at top, rgba(120,119,198,0.15), transparent 70%)`.
* **Glassmorphism**: Border definition using `border border-white/[0.08]`, `backdrop-blur-md`, and layered shadows (`0 8px 32px 0 rgba(0, 0, 0, 0.37)`).
* **Typography**: Expressive, oversized display headings (e.g., tight tracking `-0.04em`, line-height `1.05`, clamp-based sizing `clamp(2.5rem, 6vw, 5.5rem)`).

---

## 2. Animation Architecture & Rules

### Core Rules
1. **Never Animate Layout Properties**: Only animate `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
2. **Spring Physics Over Linear Easing**:
   * For UI snappiness: `stiffness: 260, damping: 20`
   * For smooth hero reveals: `ease: [0.16, 1, 0.3, 1]` (Cubic Bezier / Quintic Out)
   * For floating ambient elements: gentle sine loops with varying periods.
3. **Respect Reduced Motion**: Always wrap motion components with `@media (prefers-reduced-motion: reduce)` fallbacks.

---

## 3. Smooth Scrolling & Scroll-Driven Animation

### Lenis Integration
Smooth inertia scrolling is foundational for fluid animations:

```tsx
// components/SmoothScrollProvider.tsx
'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

export const SmoothScrollProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};
```

---

## 4. Choreographed Hero & Scroll Sequences

### Staggered Entrance Choreography
```tsx
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const HeroSection = () => {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 text-center"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/20 blur-[140px] pointer-events-none rounded-full" />

      <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-neutral-300 mb-6 backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Next-Gen AI System
      </motion.div>

      <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white max-w-4xl">
        Intelligence, accelerated to perfection.
      </motion.h1>

      <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-neutral-400 max-w-2xl">
        Harness ultra-fast fine-tuning and cinematic web automation with unprecedented precision.
      </motion.p>
    </motion.section>
  );
};
```

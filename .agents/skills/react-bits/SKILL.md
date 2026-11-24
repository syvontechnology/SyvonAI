---
name: react-bits
description: >-
  Use this skill when building or styling UI components, interactive text, animations,
  canvas/WebGL backgrounds, micro-interactions, and creative frontend elements inspired by reactbits.dev.
---

# React Bits UI & Interaction Skill

This skill provides patterns, architecture, and implementations inspired by [React Bits](https://reactbits.dev) — a curated library of animated, interactive, and customizable React components.

## Core Philosophy
1. **Self-Contained & Modular**: Zero bloat. Components are self-contained, copy-paste friendly units using React, TypeScript, Tailwind CSS, and Framer Motion or Canvas/WebGL.
2. **GPU-Accelerated**: Heavy animations rely on `transform`, `opacity`, Canvas 2D, or WebGL shaders for consistent 60+ FPS.
3. **Physics & Spring Feel**: Micro-interactions use springs rather than linear easings for natural tactile feedback.

---

## Component Catalog & Patterns

### 1. Text Animations
* **SplitText / BlurText / FadeText**: Characters or words reveal sequentially with blur and staggered translate-y.
* **DecryptedText / Scramble**: Text unscrambles character-by-character into the final word on hover or scroll view.
* **ShinyText / TrueFocus**: Dynamic gradient sweeps across headings or selective focus highlights on hovered words.
* **VariableProximity**: Text weight/size dynamically reacts to cursor distance.

#### Implementation Pattern: Staggered Blur Reveal (Framer Motion)
```tsx
import { motion } from 'framer-motion';

export const BlurTextReveal = ({ text, delay = 0.05 }: { text: string; delay?: number }) => {
  const words = text.split(" ");
  return (
    <h1 className="flex flex-wrap gap-x-2 text-4xl sm:text-6xl font-bold tracking-tight">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: "blur(12px)", opacity: 0, y: 16 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * delay, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
};
```

---

### 2. Immersive Canvas & Shader Backgrounds
* **Hyperspeed / Starfield**: High-speed warp drive streaks in HTML5 Canvas.
* **Aurora / Mesh Gradients**: Multi-color fluid gradients drifting subtly across dark backgrounds.
* **Interactive Grid / Squares**: Dot/grid patterns where tiles highlight or ripple on mouse movement.
* **Particles & Ballpit**: Floating or gravity-affected particles interacting with cursor velocity.

#### Implementation Pattern: Interactive Dot Grid Canvas
```tsx
import { useEffect, useRef } from 'react';

export const InteractiveGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const spacing = 36;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 120;
          const scale = dist < maxDist ? 1 + (1 - dist / maxDist) * 1.5 : 1;
          const alpha = dist < maxDist ? 0.6 : 0.15;

          ctx.fillStyle = `rgba(147, 51, 234, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.5 * scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none -z-10 bg-neutral-950" />;
};
```

---

### 3. Interactive Components & Micro-Interactions
* **Spotlight Card**: Radial gradient follows the cursor inside card boundaries to create glowing borders and reflections.
* **Tilted 3D Card**: Reacts to mouse coordinates with 3D perspective transforms (`rotateX`, `rotateY`).
* **Magnetic Button**: Snaps toward the cursor on hover within a bounding threshold.
* **Floating Dock**: Mac OS-style dock with proximity magnification.

#### Implementation Pattern: Spotlight Card (Tailwind + React)
```tsx
import React, { useRef, useState } from 'react';

export const SpotlightCard: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60 p-6 backdrop-blur-xl transition-colors hover:border-white/20 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(500px circle at ${position.x}px ${position.y}px, rgba(168, 85, 247, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
```

"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltedCardProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  maxTilt?: number;
  scale?: number;
  glareEnable?: boolean;
}

/**
 * True 3D Tilted Card inspired by React Bits & TasteSkill.
 * Ensures strict full-height stretching across CSS Grid rows (h-full cascaded).
 */
export const TiltedCard: React.FC<TiltedCardProps> = ({
  children,
  className = "",
  containerClassName = "",
  maxTilt = 14,
  scale = 1.02,
  glareEnable = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for natural inertial feel
  const springConfig = { stiffness: 300, damping: 25, mass: 0.5 };
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);
  const cardScale = useSpring(useMotionValue(1), springConfig);

  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPct = (x / width - 0.5) * 2;
    const yPct = (y / height - 0.5) * 2;

    rotateX.set(-yPct * maxTilt);
    rotateY.set(xPct * maxTilt);
    cardScale.set(scale);

    setGlarePosition({
      x: (x / width) * 100,
      y: (y / height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    cardScale.set(1);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      style={{ perspective: "1000px" }}
      className={cn("w-full h-full flex flex-col", containerClassName)}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale: cardScale,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative rounded-2xl border border-white/[0.08] bg-slate-900/60 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-white/20 h-full flex flex-col justify-between flex-1",
          className
        )}
      >
        {/* Dynamic Specular Glare */}
        {glareEnable && isHovered && (
          <div
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-40 transition-opacity duration-300"
            style={{
              background: `radial-gradient(400px circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.12), transparent 70%)`,
            }}
          />
        )}
        <div
          style={{ transform: "translateZ(20px)" }}
          className="relative z-10 h-full flex flex-col justify-between flex-1"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};

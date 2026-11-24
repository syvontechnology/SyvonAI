"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * BlurText reveal inspired by React Bits.
 * Words arrive with progressive unblur and vertical spring physics.
 */
export const BlurText: React.FC<BlurTextProps> = ({ text, className = "", delay = 0.04 }) => {
  const words = text.split(" ");

  return (
    <span className={cn("inline-flex flex-wrap gap-x-2.5", className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: "blur(12px)", opacity: 0, y: 18 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: i * delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

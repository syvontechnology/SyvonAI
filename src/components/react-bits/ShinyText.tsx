"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  className?: string;
  shimmerWidth?: number;
}

/**
 * ShinyText inspired by React Bits.
 * Sweeps an animated metallic light sheen across headings and hero badges.
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = "",
}) => {
  return (
    <span
      className={cn(
        "inline-block bg-[linear-gradient(110deg,#94a3b8,45%,#ffffff,55%,#94a3b8)] bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer font-semibold",
        className
      )}
    >
      {text}
    </span>
  );
};

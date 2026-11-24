"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

/**
 * Professional Button conforming to Vercel & TasteSkill standards.
 * Solid crisp white primary, subtle carbon secondary, zero fuzzy neon drop shadows.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) => {
  const baseStyles =
    "relative inline-flex items-center justify-center font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer select-none";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs rounded-lg gap-1.5 h-8",
    md: "px-4.5 py-2 text-xs sm:text-sm rounded-lg gap-2 h-10",
    lg: "px-6 py-2.5 text-sm sm:text-base rounded-xl gap-2.5 h-12",
  };

  const variantStyles = {
    // Vercel standard: Solid crisp white with rich black text
    primary:
      "bg-white text-black font-semibold hover:bg-neutral-200 border border-white shadow-sm",
    // Linear standard: Carbon surface with subtle 1px border & inner top bevel
    secondary:
      "bg-white/[0.05] text-white hover:bg-white/[0.08] border border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    outline:
      "border border-white/[0.14] text-slate-200 hover:text-white hover:border-white/30 hover:bg-white/[0.04]",
    ghost:
      "text-slate-400 hover:text-white hover:bg-white/[0.04]",
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

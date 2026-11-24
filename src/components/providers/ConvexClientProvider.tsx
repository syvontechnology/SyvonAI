"use client";

import React, { useMemo } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";

/**
 * Convex Client Provider.
 * Connects Next.js to Convex real-time reactive backend.
 * Gracefully renders children if NEXT_PUBLIC_CONVEX_URL is not yet configured.
 */
export function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

  const convex = useMemo(() => {
    if (!convexUrl) return null;
    return new ConvexReactClient(convexUrl);
  }, [convexUrl]);

  if (!convex) {
    return <>{children}</>;
  }

  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}

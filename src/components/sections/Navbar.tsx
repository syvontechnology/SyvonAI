"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-white/[0.08] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo - Minimal, High-Contrast */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <picture className="shrink-0">
            <source srcSet="/syvon-logo.webp" type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/syvon-logo.png"
              alt="Syvon Logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
            />
          </picture>
          <span className="font-semibold text-base tracking-tight text-white">
            Syvon
          </span>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/[0.08] text-slate-300 ml-1 border border-white/[0.06]">
            Software
          </span>
        </Link>

        {/* Clean, Intentional Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-400">
          <Link href="#services" className="hover:text-white transition-colors">
            Solutions
          </Link>
          <Link href="#estimator" className="hover:text-white transition-colors">
            Scope Estimator
          </Link>
          <Link href="#cases" className="hover:text-white transition-colors">
            Case Studies
          </Link>
        </nav>

        {/* Action Button - Vercel style solid white */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="#contact">
            <Button size="sm" variant="primary">
              <span>Get Project Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 opacity-70" />
            </Button>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-400 hover:text-white p-1.5"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-b border-white/[0.08] px-6 py-6 space-y-4">
          <Link
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-white text-sm py-1"
          >
            Solutions
          </Link>
          <Link
            href="#estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-white text-sm py-1"
          >
            Scope Estimator
          </Link>
          <Link
            href="#cases"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-white text-sm py-1"
          >
            Case Studies
          </Link>
          <div className="pt-2">
            <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <Button size="md" variant="primary" className="w-full">
                Get Project Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

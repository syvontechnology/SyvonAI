"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-black pt-16 pb-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/[0.08]">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <picture className="shrink-0">
              <source srcSet="/syvon-logo.webp" type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/syvon-logo.png"
                alt="Syvon Logo"
                width={24}
                height={24}
                className="w-6 h-6 object-contain"
              />
            </picture>
            <span className="font-semibold text-base text-white">Syvon</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400 border border-white/[0.06]">
              ai.syvontechnology.com
            </span>
          </Link>

          <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
            Custom software, web engineering, and automated business workflows. From starter websites to hotel order systems, inventory trackers, and AI agent pipelines.
          </p>

          <div className="pt-2 text-xs text-slate-400">
            A venture of{" "}
            <a
              href="https://syvontechnology.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 font-medium hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors"
            >
              Syvon Technologies Pvt Ltd
            </a>
          </div>
        </div>

        {/* Solutions */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
            Solutions
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Websites for New Businesses
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Hotel & Restaurant Order Systems
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Inventory & Stock Trackers
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Database & WhatsApp Sync
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                AI Task Automations & Agents
              </Link>
            </li>
          </ul>
        </div>

        {/* Planning & Scope */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
            Scope & Proof
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <Link href="#estimator" className="hover:text-white transition-colors">
                Interactive Scope Planner
              </Link>
            </li>
            <li>
              <Link href="#cases" className="hover:text-white transition-colors">
                Real Client Case Studies
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-white transition-colors">
                Get a Direct Project Quote
              </Link>
            </li>
          </ul>
        </div>

        {/* Parent Entity Info */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
            Syvon Group
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <a
                href="https://syvontechnology.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 font-medium hover:text-white transition-colors"
              >
                Syvon Technologies Pvt Ltd &nearr;
              </a>
            </li>
            <li className="text-slate-500">EV • Renewable Solar • Drones</li>
            <li className="pt-2">
              <a
                href="mailto:ceo@syvontechnology.com"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                ceo@syvontechnology.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          &copy; {new Date().getFullYear()} Syvon AI. Operated by Syvon Technologies Pvt Ltd. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <Link href="#contact" className="hover:text-slate-300 transition-colors">
            Privacy Policy
          </Link>
          <Link href="#contact" className="hover:text-slate-300 transition-colors">
            Terms of Service
          </Link>
          <Link href="#contact" className="hover:text-slate-300 transition-colors">
            Direct Engineering Support
          </Link>
        </div>
      </div>
    </footer>
  );
};

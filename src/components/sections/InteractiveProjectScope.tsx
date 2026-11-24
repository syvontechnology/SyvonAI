"use client";

import React, { useState } from "react";
import { useDebounce } from "@/lib/debounce";
import { TiltedCard } from "@/components/react-bits/TiltedCard";
import { Button } from "@/components/ui/Button";
import {
  Clock,
  CheckCircle2,
  ArrowRight,
  Calculator,
} from "lucide-react";
import Link from "next/link";

interface ScopeOptions {
  projectType: string;
  hasAI: string;
  businessSize: string;
  hasExistingSoftware: string;
}

export const InteractiveProjectScope: React.FC = () => {
  const [scope, setScope] = useState<ScopeOptions>({
    projectType: "hotel-or-inventory",
    hasAI: "hybrid",
    businessSize: "5-25",
    hasExistingSoftware: "no",
  });

  const debouncedScope = useDebounce(scope, 350);

  const getEstimate = () => {
    let timelineWeeks = "2-4 Weeks";
    let recommendedStack = "Next.js 15 + Convex Realtime DB";
    let description = "Custom business application with real-time operational dashboard.";
    let keyDeliverable = "Order/Inventory Portal + Staff Permissions";

    if (debouncedScope.projectType === "starter-web") {
      timelineWeeks = "1-2 Weeks";
      recommendedStack = "Next.js + Tailwind + Lead Sync";
      description = "High-speed website/app for getting your business online with instant lead capture.";
      keyDeliverable = "Mobile-first responsive site + Google SEO + Booking Form";
    } else if (debouncedScope.projectType === "hotel-or-inventory") {
      timelineWeeks = "2-4 Weeks";
      recommendedStack = "Next.js + Convex + QR Ordering Engine";
      description = "Complete Hotel Order or Inventory Tracking System tailored to your specific daily operations.";
      keyDeliverable = "Table/Room QR Ordering OR Multi-Warehouse Stock Tracker";
    } else if (debouncedScope.projectType === "db-automation") {
      timelineWeeks = "1-3 Weeks";
      recommendedStack = "Convex DB + Redis + WhatsApp/Webhook Sync";
      description = "Connecting your website, emails, WhatsApp inquiries, and spreadsheets into one live database.";
      keyDeliverable = "Zero-copy-paste automated data synchronization across your tools";
    } else if (debouncedScope.projectType === "ai-workflows") {
      timelineWeeks = "3-5 Weeks";
      recommendedStack = "Next.js + Convex + Tool-Using AI Agents";
      description = "Autonomous AI agents handling customer queries, document data extraction, and task execution.";
      keyDeliverable = "24/7 AI WhatsApp assistant + Automated Invoice/Doc Parser";
    }

    return { timelineWeeks, recommendedStack, description, keyDeliverable };
  };

  const estimate = getEstimate();

  return (
    <section id="estimator" className="py-24 px-6 max-w-6xl mx-auto relative border-t border-white/[0.08]">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Estimate Your Project Scope in 30 Seconds
        </h2>
        <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
          Select what you want to build. Get an instant realistic overview of timeline, architecture, and deliverables—no sales jargon.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step-by-Step Configuration Panel */}
        <div className="lg:col-span-7 space-y-6 bg-[#0B0F17]/90 p-6 sm:p-8 rounded-2xl border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
          {/* Question 1: What do you want to build? */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3 font-mono">
              1. What is your primary project goal?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  id: "starter-web",
                  label: "Starter Website or App",
                  desc: "Launching business online for the first time",
                },
                {
                  id: "hotel-or-inventory",
                  label: "Hotel Orders or Inventory System",
                  desc: "Custom operations software for staff & clients",
                },
                {
                  id: "db-automation",
                  label: "Automate Database & Sync Tools",
                  desc: "Connect WhatsApp, forms, CRM & Google Sheets",
                },
                {
                  id: "ai-workflows",
                  label: "AI Task Automations & Agents",
                  desc: "24/7 smart assistant & automated document extraction",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setScope({ ...scope, projectType: opt.id })}
                  className={`p-3.5 rounded-xl text-left border transition-all ${
                    scope.projectType === opt.id
                      ? "bg-white/[0.08] border-white text-white"
                      : "bg-black/40 border-white/[0.06] text-slate-300 hover:border-white/[0.14]"
                  }`}
                >
                  <div className="font-semibold text-xs sm:text-sm">{opt.label}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Question 2: Do you need AI? */}
          <div className="pt-4 border-t border-white/[0.06]">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3 font-mono">
              2. Do you need AI built into this?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: "no-ai",
                  label: "No AI Needed",
                  desc: "Just clean, reliable custom software",
                },
                {
                  id: "hybrid",
                  label: "Yes, Helpful AI",
                  desc: "Automate repetitive customer queries & tasks",
                },
                {
                  id: "not-sure",
                  label: "Not Sure Yet",
                  desc: "Advise me based on practical ROI",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setScope({ ...scope, hasAI: opt.id })}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    scope.hasAI === opt.id
                      ? "bg-white/[0.08] border-white text-white"
                      : "bg-black/40 border-white/[0.06] text-slate-300 hover:border-white/[0.14]"
                  }`}
                >
                  <div className="font-semibold text-xs">{opt.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Question 3: Team / Business Size */}
          <div className="pt-4 border-t border-white/[0.06]">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3 font-mono">
              3. Business Size & Volume
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: "1-5", label: "1 - 5 Staff", sub: "Solo / Startup" },
                { id: "5-25", label: "5 - 25 Staff", sub: "Growing Business" },
                { id: "25+", label: "25+ Staff", sub: "Established Operations" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setScope({ ...scope, businessSize: opt.id })}
                  className={`p-3 rounded-xl text-center border transition-all ${
                    scope.businessSize === opt.id
                      ? "bg-white/[0.08] border-white text-white"
                      : "bg-black/40 border-white/[0.06] text-slate-300 hover:border-white/[0.14]"
                  }`}
                >
                  <div className="font-semibold text-xs">{opt.label}</div>
                  <div className="text-[10px] text-slate-400">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Real-time Project Breakdown Card */}
        <div className="lg:col-span-5">
          <TiltedCard
            maxTilt={4}
            className="p-8 border-white/[0.08] bg-[#0B0F17]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] space-y-6"
          >
            <div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-slate-300 border border-white/[0.08] uppercase font-semibold">
                Scope Summary
              </span>
              <h3 className="text-xl font-bold text-white mt-3">{estimate.keyDeliverable}</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {estimate.description}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.06] text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> Estimated Timeline:
                </span>
                <span className="font-semibold text-white font-mono bg-white/[0.06] px-2.5 py-0.5 rounded">
                  {estimate.timelineWeeks}
                </span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Engineering Architecture:</span>
                <span className="font-semibold text-slate-200 font-mono text-[11px]">
                  {estimate.recommendedStack}
                </span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">AI Implementation:</span>
                <span className="font-semibold text-emerald-400 font-mono text-[11px]">
                  {scope.hasAI === "no-ai"
                    ? "Pure Custom Software (No AI)"
                    : scope.hasAI === "hybrid"
                    ? "Targeted Task Automations"
                    : "Tailored to Budget & Needs"}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>100% Owned Code & Dedicated Database</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero Hidden Vendor Locks</span>
              </div>
            </div>

            <div className="pt-2">
              <Link href="#contact">
                <Button size="lg" variant="primary" className="w-full">
                  <span>Get Exact Quote For This Scope</span>
                  <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
                </Button>
              </Link>
            </div>
          </TiltedCard>
        </div>
      </div>
    </section>
  );
};

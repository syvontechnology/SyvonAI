"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  ArrowRight,
  CheckCircle2,
  UtensilsCrossed,
  Boxes,
  Zap,
  Globe,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export const HeroSection: React.FC = () => {
  const [activePreview, setActivePreview] = useState<"hotel" | "inventory" | "automation">("hotel");

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 max-w-6xl mx-auto">
      {/* Editorial Content Block - Perfectly Centered, Mathematical Hierarchy */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]">
          Custom Software, Websites & Automations.
          <span className="block text-slate-400 font-normal mt-2 text-3xl sm:text-5xl md:text-6xl">
            Engineered for your exact business.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          From first websites to hotel order systems, multi-branch inventory trackers, and automated workflows. We build working software tailored to your operational needs—<strong>with or without AI</strong>.
        </p>

        {/* Buttons - Vercel / Linear Precision Standard */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="#estimator" className="w-full sm:w-auto">
            <Button size="lg" variant="primary" className="w-full sm:w-auto">
              <span>Estimate Project Scope</span>
              <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
            </Button>
          </Link>
          <Link href="#services" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              <span>Explore Solutions</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Architectural Product Showcase - TasteSkill / Awesome-Design-MD Standards */}
      <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0B0F17]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] overflow-hidden">
        {/* Clean Sub-Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-black/40 gap-3">
          <div className="text-xs font-medium text-slate-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Interactive Systems Showcase</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 font-mono text-[11px]">Click to view software interface</span>
          </div>

          <div className="flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-lg border border-white/[0.06] text-xs">
            <button
              onClick={() => setActivePreview("hotel")}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activePreview === "hotel"
                  ? "bg-white text-black shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Hotel Order System
            </button>
            <button
              onClick={() => setActivePreview("inventory")}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activePreview === "inventory"
                  ? "bg-white text-black shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Inventory Manager
            </button>
            <button
              onClick={() => setActivePreview("automation")}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activePreview === "automation"
                  ? "bg-white text-black shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              CRM & Lead Auto-Sync
            </button>
          </div>
        </div>

        {/* Viewport 1: Hotel Order System */}
        {activePreview === "hotel" && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base">
                  Grand Horizon Hotel & Restaurant — Live Order Board
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Contactless QR table ordering & room service tickets syncing straight to kitchen and front desk billing.
                </p>
              </div>
              <div className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 w-fit">
                KITCHEN DISPLAY ACTIVE
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-white text-sm">Table #14</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      Kitchen Prep
                    </span>
                  </div>
                  <div className="space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span>2x Truffle Pasta</span>
                      <span className="text-slate-500">$38.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>1x Sparkling Water</span>
                      <span className="text-slate-500">$10.50</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex justify-between text-slate-400 text-[11px] font-mono">
                  <span>Bill: $48.50</span>
                  <span>4 mins ago</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-white text-sm">Room 304</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20">
                      Out for Delivery
                    </span>
                  </div>
                  <div className="space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span>1x Continental Breakfast</span>
                      <span className="text-slate-500">$22.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>2x Fresh Orange Juice</span>
                      <span className="text-slate-500">$12.00</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex justify-between text-slate-400 text-[11px] font-mono">
                  <span>Bill: $34.00</span>
                  <span>11 mins ago</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-white text-sm">Table #08</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      Ready to Serve
                    </span>
                  </div>
                  <div className="space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span>1x Woodfired Margherita</span>
                      <span className="text-slate-500">$18.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>2x Craft Lemonade</span>
                      <span className="text-slate-500">$8.00</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex justify-between text-slate-400 text-[11px] font-mono">
                  <span>Bill: $26.00</span>
                  <span>16 mins ago</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Viewport 2: Inventory Manager */}
        {activePreview === "inventory" && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base">
                  Apex Supply & Retail — Multi-Warehouse Inventory Tracker
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Real-time stock balance across 2 physical stores with automatic supplier purchase order triggers.
                </p>
              </div>
              <div className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/20 w-fit">
                AUTO-SYNC ON
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white">Wireless Handheld Barcode Scanners (Model X-200)</span>
                  <div className="text-[11px] text-slate-400 mt-0.5">SKU: WBS-200-BL • Main Depot</div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-bold font-mono">142 units</span>
                  <div className="text-[10px] text-slate-500">In stock</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-amber-500/30 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white">Thermal Receipt Paper Rolls (50-pack carton)</span>
                  <div className="text-[11px] text-amber-400 mt-0.5">Low Stock Alert: 14 rolls left (Threshold: 25)</div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    Auto-PO Generated: 100 units
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white">Heavy-Duty Packaging Tape (72mm x 100m)</span>
                  <div className="text-[11px] text-slate-400 mt-0.5">SKU: PKG-TP-72 • Branch Store 02</div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-bold font-mono">310 rolls</span>
                  <div className="text-[10px] text-slate-500">In stock</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Viewport 3: CRM & Lead Auto-Sync */}
        {activePreview === "automation" && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base">
                  Automated Inbound Lead & WhatsApp Dispatch Pipeline
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Customer submits inquiry via website or WhatsApp &rarr; Instantly stored in database &rarr; Team notified.
                </p>
              </div>
              <div className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20 w-fit">
                ZERO COPY-PASTE
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider mb-1">
                  Step 1 • Inbound Event
                </div>
                <div className="text-white font-semibold">Client submits WhatsApp or Website Form</div>
                <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed">
                  Name, phone, and requirements captured with zero data loss in 120ms.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider mb-1">
                  Step 2 • Database Sync
                </div>
                <div className="text-white font-semibold">Synced to Convex DB & Google Sheets</div>
                <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed">
                  Customer profile created, tagged by requirement, and ready for team review.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider mb-1">
                  Step 3 • Instant Notification
                </div>
                <div className="text-white font-semibold">Team Alert + Client Booking Link</div>
                <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed">
                  Staff alerted on phone; client receives personalized auto-confirmation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

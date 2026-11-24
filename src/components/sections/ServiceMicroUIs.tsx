"use client";

import React from "react";
import {
  Zap,
  Smartphone,
  Monitor,
  Clock,
  QrCode,
  ArrowRight,
  RefreshCw,
  Check,
  Calendar,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from "lucide-react";

export const WebAppsMicroUI: React.FC = () => (
  <div className="w-full h-36 rounded-lg bg-[#070A0F] border border-white/[0.08] p-3 flex flex-col justify-between font-mono relative overflow-hidden select-none mb-5">
    {/* Browser Chrome Header */}
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-[10px]">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-red-500/70" />
        <span className="w-2 h-2 rounded-full bg-amber-500/70" />
        <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
        <span className="ml-1 text-slate-500 text-[10px]">app.syvon-client.com</span>
      </div>
      <div className="flex items-center gap-1 text-emerald-400 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
        <Zap className="w-2.5 h-2.5" />
        <span>98ms TTFB</span>
      </div>
    </div>

    {/* Viewport Simulation */}
    <div className="grid grid-cols-12 gap-2 my-auto items-center">
      <div className="col-span-8 space-y-1.5">
        <div className="h-2 w-3/4 bg-white/20 rounded" />
        <div className="h-1.5 w-full bg-white/10 rounded" />
        <div className="h-1.5 w-1/2 bg-white/10 rounded" />
        <div className="pt-1 flex items-center gap-2">
          <div className="h-4 px-2 bg-white text-black text-[9px] font-sans font-semibold rounded flex items-center">
            Book Consult
          </div>
          <span className="text-[9px] text-slate-500">100 Lighthouse</span>
        </div>
      </div>
      <div className="col-span-4 h-16 rounded border border-white/[0.08] bg-white/[0.02] p-1.5 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[9px] text-slate-400">
          <span>Mobile</span>
          <Smartphone className="w-2.5 h-2.5 text-slate-400" />
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-full bg-indigo-400/30 rounded" />
          <div className="h-1 w-2/3 bg-white/10 rounded" />
        </div>
        <div className="text-[8px] text-emerald-400 font-sans">0 CLS · Instant</div>
      </div>
    </div>

    {/* Status Bar */}
    <div className="flex items-center justify-between text-[9px] text-slate-500 border-t border-white/[0.06] pt-1.5">
      <span className="flex items-center gap-1">
        <Monitor className="w-2.5 h-2.5 text-slate-400" /> Next.js 15 App Router
      </span>
      <span className="text-slate-400">SEO & Core Web Vitals Ready</span>
    </div>
  </div>
);

export const HotelOrdersMicroUI: React.FC = () => (
  <div className="w-full h-36 rounded-lg bg-[#070A0F] border border-white/[0.08] p-3 flex flex-col justify-between font-mono relative overflow-hidden select-none mb-5">
    {/* Ticket Header */}
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-[10px]">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-white font-semibold">TICKET #104 · TABLE 06</span>
      </div>
      <div className="flex items-center gap-1 text-slate-400 text-[9px]">
        <Clock className="w-2.5 h-2.5 text-amber-400" />
        <span>03:42 elapsed</span>
      </div>
    </div>

    {/* Order Items List */}
    <div className="space-y-1.5 my-auto text-[10px]">
      <div className="flex items-center justify-between bg-white/[0.03] px-2 py-1 rounded border border-white/[0.04]">
        <span className="text-slate-200">1x Truffle Rigatoni</span>
        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
          PREP
        </span>
      </div>
      <div className="flex items-center justify-between bg-white/[0.03] px-2 py-1 rounded border border-white/[0.04]">
        <span className="text-slate-200">2x Fresh Iced Latte</span>
        <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          READY
        </span>
      </div>
    </div>

    {/* KDS Footer */}
    <div className="flex items-center justify-between text-[9px] text-slate-400 border-t border-white/[0.06] pt-1.5">
      <span className="flex items-center gap-1 text-slate-500">
        <QrCode className="w-2.5 h-2.5 text-slate-400" /> Guest QR Scan
      </span>
      <span className="text-emerald-400 font-semibold">$38.50 Paid (Room 204)</span>
    </div>
  </div>
);

export const InventoryMicroUI: React.FC = () => (
  <div className="w-full h-36 rounded-lg bg-[#070A0F] border border-white/[0.08] p-3 flex flex-col justify-between font-mono relative overflow-hidden select-none mb-5">
    {/* Warehouse Header */}
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-[10px]">
      <div className="flex items-center gap-2">
        <span className="text-white font-semibold">MAIN WAREHOUSE · BAY 4</span>
      </div>
      <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
        96% HEALTH
      </span>
    </div>

    {/* SKU Row 1 - Optimal */}
    <div className="my-auto space-y-2">
      <div className="space-y-1">
        <div className="flex justify-between text-[9px]">
          <span className="text-slate-300 font-medium">SKU-7740 Industrial Valves</span>
          <span className="text-slate-400">280 / 300</span>
        </div>
        <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <div className="h-full bg-emerald-400 rounded-full" style={{ width: "93%" }} />
        </div>
      </div>

      {/* SKU Row 2 - Low stock trigger */}
      <div className="space-y-1">
        <div className="flex justify-between text-[9px]">
          <span className="text-amber-300 font-medium">SKU-2091 Hex Fasteners</span>
          <span className="text-amber-400">12 / 100 (Reorder)</span>
        </div>
        <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <div className="h-full bg-amber-400 rounded-full" style={{ width: "12%" }} />
        </div>
      </div>
    </div>

    {/* Trigger Action */}
    <div className="flex items-center justify-between text-[9px] border-t border-white/[0.06] pt-1.5 text-slate-500">
      <span>Auto-Trigger Active</span>
      <span className="text-slate-300 flex items-center gap-1">
        PO #419 Sent to Vendor <ArrowRight className="w-2.5 h-2.5" />
      </span>
    </div>
  </div>
);

export const DatabaseSyncMicroUI: React.FC = () => (
  <div className="w-full h-36 rounded-lg bg-[#070A0F] border border-white/[0.08] p-3 flex flex-col justify-between font-mono relative overflow-hidden select-none mb-5">
    {/* Sync Header */}
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-[10px]">
      <div className="flex items-center gap-1.5">
        <RefreshCw className="w-2.5 h-2.5 text-indigo-400 animate-spin" style={{ animationDuration: "6s" }} />
        <span className="text-white font-semibold">REACTIVE SYNC PIPELINE</span>
      </div>
      <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
        32ms LATENCY
      </span>
    </div>

    {/* Node Pipeline Diagram */}
    <div className="grid grid-cols-3 gap-1.5 items-center my-auto text-center text-[9px]">
      <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.06] flex flex-col items-center">
        <span className="text-slate-200 font-medium">Inbound</span>
        <span className="text-[8px] text-slate-500">WhatsApp / Form</span>
      </div>
      
      <div className="flex flex-col items-center justify-center">
        <span className="text-[8px] text-indigo-400 font-semibold mb-0.5">Convex DB</span>
        <div className="flex items-center justify-center w-full">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
          <span className="text-indigo-400 text-[10px] mx-1">⚡</span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        </div>
        <span className="text-[7px] text-slate-500 mt-0.5">Auto-Transform</span>
      </div>

      <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.06] flex flex-col items-center">
        <span className="text-slate-200 font-medium">Sync Target</span>
        <span className="text-[8px] text-slate-500">Sheets & CRM</span>
      </div>
    </div>

    {/* Realtime Stream Log */}
    <div className="flex items-center justify-between text-[9px] border-t border-white/[0.06] pt-1.5 text-slate-400">
      <span className="text-slate-500">Row #1,842 updated</span>
      <span className="text-emerald-400 font-medium flex items-center gap-1">
        <Check className="w-2.5 h-2.5" /> 0 Data Loss
      </span>
    </div>
  </div>
);

export const AiAgentsMicroUI: React.FC = () => (
  <div className="w-full h-36 rounded-lg bg-[#070A0F] border border-white/[0.08] p-3 flex flex-col justify-between font-mono relative overflow-hidden select-none mb-5">
    {/* Agent Header */}
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-[10px]">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-white font-semibold">WHATSAPP AGENT #01</span>
      </div>
      <span className="text-[9px] text-slate-500">Autonomous 24/7</span>
    </div>

    {/* Chat Dialogue Snippet */}
    <div className="my-auto space-y-1.5 text-[9px]">
      {/* User Inbound */}
      <div className="flex items-start gap-1.5">
        <span className="text-slate-500 text-[8px] mt-0.5">User:</span>
        <div className="bg-white/[0.05] border border-white/[0.06] px-2 py-1 rounded text-slate-300 max-w-[85%] font-sans">
          "Available tomorrow at 3 PM for 2 people?"
        </div>
      </div>

      {/* Agent Response */}
      <div className="flex items-start gap-1.5 justify-end">
        <div className="bg-indigo-950/40 border border-indigo-500/30 px-2 py-1 rounded text-indigo-100 max-w-[88%] font-sans">
          "Yes! Reserved Table 4 for 3:00 PM. Confirmation sent."
        </div>
        <span className="text-indigo-400 text-[8px] mt-0.5">AI</span>
      </div>
    </div>

    {/* Dispatch Confirmation */}
    <div className="flex items-center justify-between text-[9px] border-t border-white/[0.06] pt-1.5 text-slate-400">
      <span className="flex items-center gap-1 text-slate-500">
        <Calendar className="w-2.5 h-2.5 text-slate-400" /> Synced to Calendar
      </span>
      <span className="text-emerald-400 font-medium">Handled in 1.2s</span>
    </div>
  </div>
);

export const CustomSoftwareMicroUI: React.FC = () => (
  <div className="w-full h-36 rounded-lg bg-[#070A0F] border border-white/[0.08] p-3 flex flex-col justify-between font-mono relative overflow-hidden select-none mb-5">
    {/* Portal Header */}
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-[10px]">
      <div className="flex items-center gap-1.5">
        <ShieldCheck className="w-2.5 h-2.5 text-slate-300" />
        <span className="text-white font-semibold">PORTAL · TENANT #04</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-[8px] px-1.5 py-0.2 rounded bg-white/[0.06] text-slate-300 border border-white/[0.08]">
          RBAC: ADMIN
        </span>
      </div>
    </div>

    {/* Metric Overview */}
    <div className="grid grid-cols-2 gap-2 my-auto">
      <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06]">
        <div className="text-[8px] text-slate-500 uppercase tracking-wider">Active Workflows</div>
        <div className="text-sm font-bold text-white mt-0.5 font-sans">48 Active</div>
        <div className="text-[8px] text-emerald-400 mt-0.5 flex items-center gap-0.5">
          <TrendingUp className="w-2 h-2" /> +14% throughput
        </div>
      </div>
      <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06]">
        <div className="text-[8px] text-slate-500 uppercase tracking-wider">Daily Ops</div>
        <div className="text-sm font-bold text-white mt-0.5 font-sans">1,420</div>
        <div className="text-[8px] text-slate-400 mt-0.5 flex items-center gap-0.5">
          <UserCheck className="w-2 h-2 text-indigo-400" /> Multi-branch live
        </div>
      </div>
    </div>

    {/* Security Footer */}
    <div className="flex items-center justify-between text-[9px] border-t border-white/[0.06] pt-1.5 text-slate-400">
      <span className="text-slate-500">Audit Log: SHA-256</span>
      <span className="text-slate-300 font-mono text-[9px]">Zero-Trust Architecture</span>
    </div>
  </div>
);

export const ServiceMicroUI: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  switch (serviceId) {
    case "web-apps":
      return <WebAppsMicroUI />;
    case "hotel-orders":
      return <HotelOrdersMicroUI />;
    case "inventory":
      return <InventoryMicroUI />;
    case "database-sync":
      return <DatabaseSyncMicroUI />;
    case "ai-agents":
      return <AiAgentsMicroUI />;
    case "custom-software":
      return <CustomSoftwareMicroUI />;
    default:
      return null;
  }
};

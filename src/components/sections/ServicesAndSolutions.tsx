"use client";

import React, { useState } from "react";
import { TiltedCard } from "@/components/react-bits/TiltedCard";
import { ServiceMicroUI } from "./ServiceMicroUIs";
import {
  Globe,
  UtensilsCrossed,
  Boxes,
  Database,
  Bot,
  Layers,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

interface ServiceItem {
  id: string;
  category: "all" | "web" | "systems" | "automation" | "ai";
  title: string;
  tagline: string;
  badge: string;
  aiRequirement: "With or Without AI" | "Non-AI by Default" | "AI-Powered";
  description: string;
  deliverables: string[];
  examples: string;
  icon: any;
}

const SERVICES: ServiceItem[] = [
  {
    id: "web-apps",
    category: "web",
    title: "Starter Websites & Web Apps",
    tagline: "For businesses launching their digital presence",
    badge: "First-Time Online",
    aiRequirement: "Non-AI by Default",
    description:
      "Modern, ultra-fast websites, booking platforms, and web applications for businesses stepping online for the first time. Mobile-responsive, high-speed, and SEO-optimized.",
    deliverables: [
      "Custom Next.js Website & Content Management",
      "Mobile-friendly with sub-second load times",
      "Inquiry forms & appointment booking",
      "Google Search & Local Business setup",
    ],
    examples: "Clinics, local stores, consultants, real estate brokers, service agencies.",
    icon: Globe,
  },
  {
    id: "hotel-orders",
    category: "systems",
    title: "Hotel & Restaurant Order Systems",
    tagline: "Table QR orders, room service & kitchen display systems",
    badge: "Hospitality Suite",
    aiRequirement: "With or Without AI",
    description:
      "A complete hospitality management system. Guests scan QR codes from their table or room to order food without downloading an app. Orders pop up directly on kitchen screens with instant bill calculation.",
    deliverables: [
      "Contactless QR Table & Room Ordering",
      "Real-time Kitchen Display Screen (KDS)",
      "Room service billing & receipt generation",
      "Staff & manager permission controls",
    ],
    examples: "Hotels, resorts, cafes, fine-dining restaurants, cloud kitchens.",
    icon: UtensilsCrossed,
  },
  {
    id: "inventory",
    category: "systems",
    title: "Inventory & Warehouse Stock Tracking",
    tagline: "Never lose track of stock or miss a reorder",
    badge: "Operations Suite",
    aiRequirement: "With or Without AI",
    description:
      "Custom inventory software replacing messy spreadsheets. Track stock across multiple branches or warehouses, get automatic low-stock alerts, and generate purchase orders with one click.",
    deliverables: [
      "Multi-branch real-time stock balances",
      "Barcode/QR scanning & batch tracking",
      "Automatic low-stock reorder triggers",
      "Supplier contact & PO generation",
    ],
    examples: "Retail stores, wholesalers, hardware shops, distribution centers.",
    icon: Boxes,
  },
  {
    id: "database-sync",
    category: "automation",
    title: "Automated Organizational DBs & Tool Sync",
    tagline: "Connect all your tools into one synchronized system",
    badge: "Automation Core",
    aiRequirement: "With or Without AI",
    description:
      "Eliminate repetitive manual data entry. We automatically connect your website forms, WhatsApp inquiries, billing software, and Google Sheets into one unified, real-time database.",
    deliverables: [
      "Automatic lead capture to CRM & Sheets",
      "WhatsApp & SMS status notification triggers",
      "Invoice sync with accounting software",
      "Zero manual copy-pasting between apps",
    ],
    examples: "Professional firms, e-commerce, logistics dispatchers, educational institutes.",
    icon: Database,
  },
  {
    id: "ai-agents",
    category: "ai",
    title: "AI Task Automations & Custom Agents",
    tagline: "For businesses ready for 24/7 autonomous operations",
    badge: "AI-Powered",
    aiRequirement: "AI-Powered",
    description:
      "Deploy smart AI agents that handle repetitive tasks around the clock: 24/7 customer support on WhatsApp, automatic receipt/invoice reading, and smart inquiry qualification.",
    deliverables: [
      "24/7 AI WhatsApp assistant that answers questions & books appointments",
      "Automated document OCR & data extraction",
      "Intelligent inquiry triage & team routing",
      "Custom internal knowledge base search",
    ],
    examples: "Customer support teams, medical practices, law firms, high-volume sales teams.",
    icon: Bot,
  },
  {
    id: "custom-software",
    category: "systems",
    title: "Bespoke SaaS & Internal Business Portals",
    tagline: "Tailored to your exact operational workflow",
    badge: "Custom Engineering",
    aiRequirement: "With or Without AI",
    description:
      "Have a unique business process that off-the-shelf software can't handle? We build bespoke web applications, customer portals, and internal company operating systems from scratch.",
    deliverables: [
      "Role-based permissions (Admin, Staff, Customer)",
      "Custom billing, subscriptions & payment gateways",
      "Interactive analytics & exportable reports",
      "Scalable reactive architecture on Convex & Next.js",
    ],
    examples: "Membership clubs, field service companies, specialized contractors.",
    icon: Layers,
  },
];

export const ServicesAndSolutions: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "web" | "systems" | "automation" | "ai">("all");

  const filteredServices =
    filter === "all" ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <section id="services" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/[0.08]">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Solutions Built Around Real Business Needs
        </h2>
        <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
          We build clean, reliable software tailored to your specific stage—from a starter website to full multi-branch operational systems.
        </p>

        {/* Clean Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-1.5 mt-8 bg-white/[0.02] p-1.5 rounded-xl border border-white/[0.06] w-fit mx-auto">
          {[
            { id: "all", label: "All Solutions" },
            { id: "web", label: "Starter Websites & Apps" },
            { id: "systems", label: "Hotel & Inventory Systems" },
            { id: "automation", label: "Database & Tool Sync" },
            { id: "ai", label: "AI Workflows & Agents" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === tab.id
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Solutions - Locked to equal heights via items-stretch and flex-1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {filteredServices.map((service) => {
          const Icon = service.icon;
          return (
            <TiltedCard
              key={service.id}
              maxTilt={4}
              className="p-7 border-white/[0.08] bg-[#0B0F17]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-white/[0.16] group"
            >
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                    {service.badge}
                  </span>
                </div>

                {/* Software / AI Agent Visual Preview */}
                <ServiceMicroUI serviceId={service.id} />

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-slate-100 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-indigo-400 font-medium mb-3">
                  {service.tagline}
                </p>

                <p className="text-slate-400 text-xs leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="space-y-2 border-t border-white/[0.06] pt-4 mb-4">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider font-mono">
                    Key Deliverables:
                  </div>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto mb-5 p-3 rounded-lg bg-black/40 border border-white/[0.06] text-[11px] text-slate-400">
                  <strong className="text-slate-300 block mb-0.5 font-mono text-[10px] uppercase tracking-wider">
                    Typical For:
                  </strong>
                  {service.examples}
                </div>
              </div>

              {/* Bottom Footer - Anchored to identical baseline */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 font-mono">
                  {service.aiRequirement}
                </span>
                <Link
                  href="#estimator"
                  className="font-medium text-white hover:text-slate-300 inline-flex items-center gap-1"
                >
                  Configure scope &rarr;
                </Link>
              </div>
            </TiltedCard>
          );
        })}
      </div>
    </section>
  );
};

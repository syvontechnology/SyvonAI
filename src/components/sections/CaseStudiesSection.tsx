"use client";

import React, { useState, useMemo } from "react";
import { TiltedCard } from "@/components/react-bits/TiltedCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { useDebounce } from "@/lib/debounce";
import { Button } from "@/components/ui/Button";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Building2,
  UtensilsCrossed,
  Boxes,
  Stethoscope,
  ShoppingBag,
  Truck,
} from "lucide-react";

interface CaseStudy {
  id: string;
  industry: string;
  company: string;
  type: string;
  challenge: string;
  solution: string;
  result: string;
  icon: any;
}

const ALL_STUDIES: CaseStudy[] = [
  {
    id: "1",
    industry: "Hotels & Restaurants",
    company: "Royal Palm Hotel & Suites",
    type: "Custom Hospitality System (Non-AI)",
    challenge:
      "Waitstaff were writing food orders on paper slips, causing kitchen delays, lost room service charges, and billing errors.",
    solution:
      "Custom QR Table & Room Order Management System. Guests scan a QR code from their room or table; tickets instantly pop up on kitchen displays and sync to the front desk bill.",
    result:
      "Zero lost orders, 14-minute average food delivery time, and 30% higher dessert/beverage reorders.",
    icon: UtensilsCrossed,
  },
  {
    id: "2",
    industry: "Retail & Wholesale",
    company: "Apex Hardware & Construction Supply",
    type: "Inventory Management System (Non-AI)",
    challenge:
      "Managing 3,000+ SKUs across 2 physical branches using separate Excel sheets that were constantly out of sync.",
    solution:
      "Centralized Next.js & Convex Inventory Tracking System with barcode lookup, multi-branch stock balances, and automatic low-stock supplier reorder alerts.",
    result:
      "100% accurate stock count across both stores and eliminated surprise stockouts on key materials.",
    icon: Boxes,
  },
  {
    id: "3",
    industry: "Healthcare & Clinics",
    company: "Dr. Mehta Dental Care Clinic",
    type: "WhatsApp & Database Automation (Hybrid AI)",
    challenge:
      "Clinic reception was overwhelmed with 60+ repetitive calls daily asking for fees, doctor timings, and rescheduling appointments.",
    solution:
      "Automated WhatsApp booking assistant synced to Google Calendar and patient database. Answers FAQ instantly and lets patients confirm appointments.",
    result:
      "70% reduction in phone calls to reception and no-show rate dropped from 22% to under 4%.",
    icon: Stethoscope,
  },
  {
    id: "4",
    industry: "First-Time Online Founder",
    company: "UrbanBoutique Artisan Apparel",
    type: "Starter E-Commerce Web App (Non-AI)",
    challenge:
      "Selling exclusively through Instagram DMs with manual UPI screenshot verifications and shipping address tracking in notebooks.",
    solution:
      "Fast, custom Next.js e-commerce storefront with integrated payment gateway, automated order confirmation WhatsApp messages, and courier slip generator.",
    result:
      "Transitioned to a 24/7 automated online shop with over 250 orders in the first 30 days.",
    icon: ShoppingBag,
  },
  {
    id: "5",
    industry: "Logistics & Transport",
    company: "TransExpress Fleet Services",
    type: "Automated Doc Intelligence (AI-Powered)",
    challenge:
      "Dispatchers spent 3 hours every morning manually reading PDF delivery slips and typing driver names and cargo weights into their accounting software.",
    solution:
      "Automated document extraction pipeline that parses delivery receipts directly from email attachments into their database in under 3 seconds.",
    result:
      "Saved 15 hours per week of manual data entry and eliminated data transposition errors.",
    icon: Truck,
  },
  {
    id: "6",
    industry: "Professional Services",
    company: "Apex Tax & Legal Consultants",
    type: "Automated Client Portal (With AI Assistance)",
    challenge:
      "Clients constantly emailed for document updates, missing signatures, and status check-ins during tax filing season.",
    solution:
      "Secure client portal with automatic checklist reminders, document upload triage, and instant status tracking.",
    result:
      "Eliminated over 200 weekly update emails and cut tax filing turnaround time in half.",
    icon: Building2,
  },
];

export const CaseStudiesSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const pageSize = 3;

  const debouncedSearch = useDebounce(searchTerm, 350);

  const filteredStudies = useMemo(() => {
    return ALL_STUDIES.filter((study) => {
      const matchesIndustry =
        selectedIndustry === "All" || study.industry === selectedIndustry;
      const matchesSearch =
        study.company.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        study.challenge.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        study.solution.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        study.type.toLowerCase().includes(debouncedSearch.toLowerCase());
      return matchesIndustry && matchesSearch;
    });
  }, [debouncedSearch, selectedIndustry]);

  const totalPages = Math.ceil(filteredStudies.length / pageSize) || 1;
  const paginatedStudies = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredStudies.slice(start, start + pageSize);
  }, [filteredStudies, currentPage, pageSize]);

  const handlePageChange = (newPage: number) => {
    setIsLoading(true);
    setCurrentPage(newPage);
    setTimeout(() => setIsLoading(false), 200);
  };

  const industries = [
    "All",
    "Hotels & Restaurants",
    "Retail & Wholesale",
    "Healthcare & Clinics",
    "First-Time Online Founder",
    "Logistics & Transport",
  ];

  return (
    <section id="cases" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/[0.08]">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
          How We Solve Everyday Business Problems
        </h2>
        <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
          See how local businesses, hotels, retail stores, and service companies replaced manual chaos with custom websites, order systems, and automations.
        </p>
      </div>

      {/* Filter & Debounced Search Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-white/[0.08]">
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => {
                setSelectedIndustry(ind);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedIndustry === ind
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06]"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Debounced Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search systems..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-8 pr-3.5 py-1.5 rounded-lg bg-black/40 border border-white/[0.08] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
          />
        </div>
      </div>

      {/* Case Studies Cards - Locked to equal heights via items-stretch and flex-1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch min-h-[380px]">
        {isLoading ? (
          <>
            <Skeleton className="h-[360px]" />
            <Skeleton className="h-[360px]" />
            <Skeleton className="h-[360px]" />
          </>
        ) : paginatedStudies.length === 0 ? (
          <div className="col-span-3 text-center py-16 rounded-2xl border border-white/[0.08] bg-black/40">
            <p className="text-slate-400 font-medium">No matching systems found for your query.</p>
            <p className="text-xs text-slate-500 mt-1">
              Try searching for &quot;hotel&quot;, &quot;inventory&quot;, or &quot;whatsapp&quot;.
            </p>
          </div>
        ) : (
          paginatedStudies.map((study) => {
            const Icon = study.icon;
            return (
              <TiltedCard
                key={study.id}
                maxTilt={4}
                className="p-7 border-white/[0.08] bg-[#0B0F17]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-white/[0.16]"
              >
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 border border-white/[0.06]">
                      {study.industry}
                    </span>
                    <Icon className="w-4 h-4 text-slate-500" />
                  </div>

                  <h3 className="text-base font-bold text-white mb-0.5">{study.company}</h3>
                  <div className="text-xs text-emerald-400 font-mono font-medium mb-4">
                    {study.type}
                  </div>

                  <div className="space-y-3 text-xs leading-relaxed mb-6">
                    <div>
                      <span className="text-slate-500 uppercase tracking-wider font-semibold text-[10px] block font-mono">
                        Problem Before:
                      </span>
                      <p className="text-slate-400 mt-0.5">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-slate-300 uppercase tracking-wider font-semibold text-[10px] block font-mono">
                        What Syvon Built:
                      </span>
                      <p className="text-slate-300 mt-0.5">{study.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Outcome Block - Anchored to identical baseline */}
                <div className="mt-auto pt-4 border-t border-white/[0.06]">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider block mb-1 font-mono">
                    Real Outcome:
                  </span>
                  <div className="text-xs font-medium text-slate-200 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{study.result}</span>
                  </div>
                </div>
              </TiltedCard>
            );
          })
        )}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.08] text-xs text-slate-400">
        <div>
          Showing Page <span className="text-white font-bold">{currentPage}</span> of{" "}
          <span className="text-white font-bold">{totalPages}</span> ({filteredStudies.length} examples)
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1 || isLoading}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= totalPages || isLoading}
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

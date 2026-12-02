"use client";

import React, { useState } from "react";
import { TiltedCard } from "@/components/react-bits/TiltedCard";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle2, Mail, Clock } from "lucide-react";

export const ProjectInquiryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    projectType: "Hotel or Restaurant Order System",
    needsAI: "Not sure, advise me based on budget",
    notes: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message || "Failed to send inquiry. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/[0.08]">
      <div className="rounded-2xl border border-white/[0.08] bg-[#0B0F17]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Let&apos;s Build Software That Fits Your Business
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              Whether you need your first website, a custom order management system, an inventory portal, or AI automations to save your team hours every week—we&apos;re here to help you get it right.
            </p>

            <div className="space-y-3 pt-4 border-t border-white/[0.06] text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Free 20-minute scope consultation with a software engineer</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Clear, upfront pricing with zero hidden maintenance traps</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% owned source code & dedicated database</span>
              </div>
            </div>

            <div className="pt-4 p-4 rounded-xl bg-black/40 border border-white/[0.06] text-xs space-y-2">
              <div className="text-slate-400 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-300" />
                <span>Email: ceo@syvontechnology.com</span>
              </div>
              <div className="text-slate-400 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-300" />
                <span>Response Time: Within 6 hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Grounded Intake Form */}
          <div className="lg:col-span-7">
            <TiltedCard maxTilt={2} className="bg-black/60 border-white/[0.08] p-6 sm:p-8">
              {status === "success" ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Inquiry Received!</h3>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-medium">{formData.name}</span>. One of our engineers will review your project requirements and email your scope breakdown within 6 hours.
                  </p>
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setStatus("idle")}
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                      {errorMessage}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                        Your Full Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Ramesh Patel"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="ramesh@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                        Business / Hotel / Company Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Hotel Horizon or Apex Retail"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 or +1 000 000 0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                      What are you looking to build?
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white focus:outline-none focus:border-white/40"
                    >
                      <option>Starter Website or Mobile/Web App (Starting Online)</option>
                      <option>Hotel & Restaurant Order Management System</option>
                      <option>Inventory & Warehouse Stock Tracking System</option>
                      <option>Automated Organizational Database (WhatsApp/CRM/Sheets Sync)</option>
                      <option>AI Task Automations & Custom Agent Workflows</option>
                      <option>Bespoke SaaS / Custom Business Software</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                      Do you need AI for this project?
                    </label>
                    <select
                      value={formData.needsAI}
                      onChange={(e) => setFormData({ ...formData, needsAI: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white focus:outline-none focus:border-white/40"
                    >
                      <option>No, I just want clean, reliable custom software</option>
                      <option>Yes, I want AI to handle repetitive customer tasks/chat</option>
                      <option>Not sure, advise me based on budget and practical ROI</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono">
                      Specific requirements or existing tools you use? (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. We have 14 restaurant tables and want QR codes on each table. We also want to connect orders to our billing computer."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      className="w-full"
                      disabled={status === "loading"}
                    >
                      <span>
                        {status === "loading" ? "Submitting Request..." : "Request Scope & Quote"}
                      </span>
                      <Send className="w-4 h-4 ml-2 opacity-70" />
                    </Button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center pt-1 font-mono">
                    Direct conversation with engineers. No aggressive sales calls.
                  </p>
                </form>
              )}
            </TiltedCard>
          </div>
        </div>
      </div>
    </section>
  );
};

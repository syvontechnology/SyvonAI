"use client";

import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesAndSolutions } from "@/components/sections/ServicesAndSolutions";
import { InteractiveProjectScope } from "@/components/sections/InteractiveProjectScope";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { ProjectInquiryForm } from "@/components/sections/ProjectInquiryForm";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-600 selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Grounded, Human Hero with Interactive System Preview */}
      <HeroSection />

      {/* Job-Driven Catalog: What We Build (With or Without AI) */}
      <ServicesAndSolutions />

      {/* Interactive Scope & Timeline Estimator (Debounced) */}
      <InteractiveProjectScope />

      {/* Relatable Small & Mid-Market Case Studies */}
      <CaseStudiesSection />

      {/* Approachable Project Scope & Quote Intake */}
      <ProjectInquiryForm />

      {/* Footer with Syvon Technologies Pvt Ltd Attribution */}
      <Footer />
    </main>
  );
}

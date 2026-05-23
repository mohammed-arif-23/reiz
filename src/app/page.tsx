"use client";

import CanvasBackground from "@/components/CanvasBackground";
import HeroSection from "@/components/HeroSection";
import ScopeOfServices from "@/components/ScopeOfServices";
import PerformanceMetrics from "@/components/PerformanceMetrics";
import ClientAuthorityGrid from "@/components/ClientAuthorityGrid";
import GrowthProtocol from "@/components/GrowthProtocol";
import BehindTheMagic from "@/components/BehindTheMagic";
import RoadmapBonus from "@/components/RoadmapBonus";
import PricingPackages from "@/components/PricingPackages";
import MeetTheMinds from "@/components/MeetTheMinds";
import FaqAccordion from "@/components/FaqAccordion";
import KineticFooter from "@/components/KineticFooter";
import ScrollModal from "@/components/ScrollModal";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-primary-bg overflow-x-hidden selection:bg-accent-clay selection:text-dark-charcoal">
      {/* Dynamic Ambient Background Canvas Particles */}
      <CanvasBackground />

      {/* Main Premium Landing Layout */}
      <div className="relative z-10 w-full">
        {/* Section 2: Centered Cinematic Hero */}
        <HeroSection />

        {/* Section 2.5: The Scope of Services */}
        <ScopeOfServices />

        {/* Section 3: 3D-Tilt Metrics Card Column & Tickers */}
        <PerformanceMetrics />

        {/* Section 4: Pinned Horizontal Client Authority Grid */}
        <ClientAuthorityGrid />

        {/* Section 5: Accordion Virality Pipeline */}
        <GrowthProtocol />

        {/* Section 6: Editorial Studio BTS grid */}
        <BehindTheMagic />

        {/* Section 7: Limited Bonus & Growth Roadmap */}
        <RoadmapBonus />

        {/* Section 8: High-End Interactive Tier Packages */}
        <PricingPackages />

        {/* Section 9: Meet the Minds / Leadership */}
        <MeetTheMinds />

        {/* Section 10: Modernist FAQ Accordion */}
        <FaqAccordion />

        {/* Section 11: Kinetic Contact & Footer */}
        <KineticFooter />

        {/* Scroll-triggered lead capture modal */}
        <ScrollModal />
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import { Navbar } from "@/components/site/navbar";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";
import { CapabilitiesSection } from "@/components/site/capabilities-section";
import { GallerySection } from "@/components/site/gallery-section";
import { ProjectsSection } from "@/components/site/projects-section";
import { ProcessSection } from "@/components/site/process-section";
import { FaqReviewsSection } from "@/components/site/faq-reviews-section";
import { ContactFooter } from "@/components/site/contact-footer";

export function SunfloraPage() {
  const [selectedSector, setSelectedSector] = useState("3 BHK Residence");
  const [briefMessage, setBriefMessage] = useState("");

  const handleSelectProject = (sector: string, projectName: string) => {
    setSelectedSector(sector);
    setBriefMessage(
      `Interested in floor plans, pricing & availability for "${projectName}" (${sector}).`,
    );
  };

  const handleSelectTypology = (sector: string, note: string) => {
    setSelectedSector(sector);
    setBriefMessage(note);
  };

  return (
    <div className="min-h-screen w-full bg-[#11100d]">
      <Navbar />
      <main>
        <StoneHouseScrollHero
          brandName="Sunflora Group"
          brandNote="2 · 3 · 4 BHK & Luxury Villas"
          placeLabel="Residential & Villa Developments"
          placeShortLabel="Sunflora Group · Homes & Villas"
          ctaHref="#contact"
          ctaLabel="Book a Site Visit"
          exploreHref="#capabilities"
          topOffset="64px"
          showAfterDetails={false}
        />
        <CapabilitiesSection onSelectTypology={handleSelectTypology} />
        <GallerySection onSelectFloorPlan={handleSelectTypology} />
        <ProjectsSection onSelectInquiry={handleSelectProject} />
        <ProcessSection />
        <FaqReviewsSection />
      </main>
      <ContactFooter
        selectedSector={selectedSector}
        onSectorChange={setSelectedSector}
        briefMessage={briefMessage}
        onBriefMessageChange={setBriefMessage}
      />
    </div>
  );
}

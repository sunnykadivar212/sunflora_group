import { Navbar } from "@/components/site/navbar";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";
import { CapabilitiesSection } from "@/components/site/capabilities-section";
import { ProjectsSection } from "@/components/site/projects-section";
import { ProcessSection } from "@/components/site/process-section";
import { ContactFooter } from "@/components/site/contact-footer";

export function SunfloraPage() {
  return (
    <div className="min-h-screen w-full bg-[#11100d]">
      <Navbar />
      <main>
        <StoneHouseScrollHero
          brandName="Sunflora Group · Stone House"
          brandNote="Flagship Coastal Build"
          placeLabel="Morne Clair · Leeward Coast"
          placeShortLabel="Sunflora Build · West Indies"
          ctaHref="#contact"
          ctaLabel="Consult on a build"
          exploreHref="#capabilities"
          topOffset="64px"
        />
        <CapabilitiesSection />
        <ProjectsSection />
        <ProcessSection />
      </main>
      <ContactFooter />
    </div>
  );
}

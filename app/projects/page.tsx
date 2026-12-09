import type { Metadata } from "next";
import { COMPANY } from "@/lib/site-config";
import { isValidFilterOption, PROJECTS } from "@/lib/projects";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { HeroMotion } from "@/components/HeroMotion";

export const metadata: Metadata = {
  title: "Apartments & Villas Portfolio",
  description: `Explore ${COMPANY.name}'s completed and ongoing 2BHK, 3BHK, 4BHK residential apartments and luxury villas in ${COMPANY.cityState}.`,
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const initialFilter = isValidFilterOption(filter) ? filter : "All";

  return (
    <>
      <section className="bg-blueprint-dark text-white py-20 border-b border-white/10">
        <HeroMotion className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span
            data-hero-item
            className="inline-block px-3 py-1 rounded-full bg-safety-500/15 border border-safety-500/40 text-safety-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            Residential Portfolio • {COMPANY.cityState}
          </span>
          <h1
            data-hero-item
            className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight max-w-4xl leading-[1.0]"
          >
            2BHK, 3BHK, 4BHK Apartments &amp;{" "}
            <span className="text-safety-400">Signature Villas</span>
          </h1>
          <p
            data-hero-item
            className="mt-5 text-steel-300 text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Filter our residential developments by 2BHK, 3BHK, 4BHK, Villas,
            Ongoing, or Completed status. Open any project to inspect unit
            sizes, layout configurations, and site photography.
          </p>
        </HeroMotion>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsGallery
            projects={PROJECTS}
            initialFilter={initialFilter}
          />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY } from "@/lib/site-config";
import { getProjectBySlug, PROJECTS } from "@/lib/projects";
import { CtaBanner } from "@/components/CtaBanner";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  MapPinIcon,
} from "@/components/Icons";
import { ParallaxContainer } from "@/components/ParallaxContainer";
import { ProjectCard } from "@/components/ProjectCard";
import { HeroMotion } from "@/components/HeroMotion";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} (${project.location})`,
    description: `${project.sectorTag} • ${project.area} • ${project.year}. ${project.summary}`,
  };
}

function getDefaultQuoteType(project: {
  category: "Apartments" | "Villas";
  configurations: string[];
}) {
  if (project.category === "Villas") {
    return "Luxury Independent / Gated Villa";
  }
  if (project.configurations.includes("4BHK")) {
    return "4BHK Residential Apartment";
  }
  if (project.configurations.includes("3BHK")) {
    return "3BHK Residential Apartment";
  }
  return "2BHK Residential Apartment";
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const quoteTypeParam = getDefaultQuoteType(project);

  return (
    <>
      {/* Parallax Hero */}
      <section className="relative min-h-[62vh] flex items-end bg-charcoal-950 text-white overflow-hidden">
        <ParallaxContainer
          speed={30}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </ParallaxContainer>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/65 to-charcoal-950/30"
        />

        <HeroMotion className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full">
          <Link
            data-hero-item
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-safety-400 hover:text-safety-300 mb-5"
          >
            <span>&larr; Back to All Apartments &amp; Villas</span>
          </Link>

          <div data-hero-item className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold uppercase tracking-wider">
              {project.category}
            </span>
            {project.configurations.map((cfg) => (
              <span
                key={cfg}
                className="px-3 py-1 rounded-full bg-safety-500/20 border border-safety-500/50 text-safety-400 text-xs font-bold uppercase tracking-wider"
              >
                {cfg}
              </span>
            ))}
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                project.status === "Ongoing"
                  ? "bg-safety-500 text-charcoal-950"
                  : "bg-white text-charcoal-950"
              }`}
            >
              {project.status}
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-steel-300">
              {project.sectorTag}
            </span>
          </div>

          <h1
            data-hero-item
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight max-w-4xl leading-[1.0]"
          >
            {project.title}
          </h1>

          <p
            data-hero-item
            className="mt-4 text-steel-200 text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            {project.summary}
          </p>
        </HeroMotion>
      </section>

      {/* Key Specs Strip */}
      <section className="bg-charcoal-900 text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-steel-400">
                Location
              </span>
              <p className="mt-1 font-semibold text-sm sm:text-base flex items-center gap-1.5">
                <MapPinIcon className="w-4 h-4 text-safety-500 shrink-0" />
                <span>{project.location}</span>
              </p>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-steel-400">
                Unit Sizes &amp; Scale
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-safety-400">
                {project.area}
              </p>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-steel-400">
                Possession / Year
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {project.year}
              </p>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-steel-400">
                Build Duration
              </span>
              <p className="mt-1 font-semibold text-sm sm:text-base text-white">
                {project.duration}
              </p>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-steel-400">
                Community
              </span>
              <p className="mt-1 font-semibold text-sm sm:text-base text-white">
                {project.client}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Unit Configurations & Engineering Breakdown */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Unit Configurations */}
          <div className="mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
              Floor Plan Specifications
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-charcoal-950">
              Available Configurations &amp; Sizes
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.unitSpecs.map((unit, idx) => (
                <Reveal key={unit.type} variant="scale" delayMs={idx * 70}>
                  <div className="h-full rounded-2xl bg-concrete-50 border border-concrete-200 p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-md bg-charcoal-950 text-safety-400 font-display text-xs font-bold uppercase tracking-widest">
                        {unit.type}
                      </span>
                      <p className="mt-4 font-display text-3xl font-extrabold text-charcoal-950">
                        {unit.area}
                      </p>
                      <p className="mt-2 text-sm font-medium text-steel-600">
                        {unit.layout}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-concrete-200 flex items-center justify-between text-xs font-semibold text-charcoal-800">
                      <span>{unit.parking}</span>
                      <Link
                        href={`/contact?type=${encodeURIComponent(
                          quoteTypeParam
                        )}#quote-form`}
                        className="text-safety-600 hover:text-charcoal-950 font-bold uppercase tracking-wider"
                      >
                        Enquire &rarr;
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal variant="left" className="lg:col-span-7 space-y-8">
              <div className="rounded-2xl bg-concrete-50 border border-concrete-200 p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
                  Architectural Brief
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-charcoal-950">
                  Planning &amp; Site Constraints
                </h2>
                <p className="mt-3 text-steel-600 text-base leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl bg-concrete-50 border border-concrete-200 p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
                  Engineering Execution
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-charcoal-950">
                  How {COMPANY.name} Built It
                </h2>
                <p className="mt-3 text-steel-600 text-base leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" className="lg:col-span-5">
              <div className="rounded-2xl bg-charcoal-950 text-white p-8 sticky top-24 shadow-xl">
                <span className="text-xs font-bold uppercase tracking-widest text-safety-400">
                  Residence Specifications
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase">
                  Key Highlights
                </h2>

                <ul className="mt-6 space-y-3.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-steel-200"
                    >
                      <CheckCircleIcon className="w-5 h-5 text-safety-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <p className="text-xs text-steel-300 mb-3">
                    Interested in {project.configurations.join(" / ")} homes or
                    booking a site visit in {COMPANY.cityState}?
                  </p>
                  <Link
                    href={`/contact?type=${encodeURIComponent(
                      quoteTypeParam
                    )}#quote-form`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-lg font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Book Site Visit / Quote</span>
                    <ArrowRightIcon className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Photo Gallery */}
          <div className="mt-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-charcoal-950 mb-6">
              Project Photography
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.gallery.map((photo, idx) => (
                <Reveal key={`${photo.src}-${idx}`} variant="scale" delayMs={idx * 80}>
                  <figure className="group rounded-2xl overflow-hidden border border-concrete-200 bg-concrete-50 shadow-sm">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-900">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-4 text-xs sm:text-sm font-medium text-charcoal-800">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-16 bg-concrete-100 border-t border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-bold uppercase text-charcoal-950">
              More Apartments &amp; Villas
            </h2>
            <Link
              href="/projects"
              className="text-sm font-bold uppercase tracking-wider text-charcoal-950 hover:text-safety-600"
            >
              View All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

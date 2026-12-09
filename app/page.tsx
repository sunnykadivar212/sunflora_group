import Image from "next/image";
import Link from "next/link";
import {
  COMPANY,
  HOME_CONFIGURATIONS,
  PROCESS_STEPS,
  SERVICES,
  STATS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from "@/lib/site-config";
import { PROJECTS } from "@/lib/projects";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroFrameSequence } from "@/components/HeroFrameSequence";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ServiceIcon,
} from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const CONFIG_MATRIX = [
  {
    type: "2BHK Apartment",
    area: "1,080 – 1,320 sq ft",
    rooms: "2 Bed • 2 Bath • Balcony",
    parking: "1 Covered Bay",
    idealFor: "Young Families & Professionals",
    quoteType: "2BHK Residential Apartment",
    filter: "2BHK",
  },
  {
    type: "3BHK Apartment",
    area: "1,580 – 1,980 sq ft",
    rooms: "3 Bed • 3 Bath • Study & Utility",
    parking: "1–2 Covered Bays",
    idealFor: "Growing Families",
    quoteType: "3BHK Residential Apartment",
    filter: "3BHK",
  },
  {
    type: "4BHK Sky Residence",
    area: "2,400 – 3,150 sq ft",
    rooms: "4 Bed • Lounge • Private Foyer",
    parking: "2 Covered Bays",
    idealFor: "Multi-Generational Living",
    quoteType: "4BHK Residential Apartment",
    filter: "4BHK",
  },
  {
    type: "Independent / Gated Villa",
    area: "2,850 – 4,800 sq ft",
    rooms: "3–5 Bed • G+1 / Triplex • Lawn",
    parking: "2-Car Porch + EV",
    idealFor: "Private Land & Resort Living",
    quoteType: "Luxury Independent / Gated Villa",
    filter: "Villas",
  },
];

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* 1. SCROLL-DRIVEN CANVAS FRAME ANIMATION HERO */}
      <HeroFrameSequence />

      {/* 2. ARCHITECTURAL STATS BAND */}
      <section
        aria-label="Company track record"
        className="bg-charcoal-950 border-y border-white/10 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 70}>
                <div className="relative pl-5 border-l-2 border-safety-500">
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-safety-400 tracking-tight">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1 font-display text-lg font-bold uppercase tracking-wide text-white">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-steel-400">
                    {stat.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOME CONFIGURATIONS SHOWCASE (2BHK, 3BHK, 4BHK & VILLAS) */}
      <section className="py-20 sm:py-24 bg-concrete-50 border-b border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Homes We Build"
              title="2BHK, 3BHK, 4BHK Apartments & Villas"
              description="Choose the exact footprint your family needs—from smart corner 2BHK apartments and spacious 3BHK homes to flagship 4BHK sky residences and private courtyard villas."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-950 hover:bg-charcoal-800 text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Filter All Floor Plans</span>
              <ArrowRightIcon className="w-4 h-4 text-safety-400" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {HOME_CONFIGURATIONS.map((config, idx) => (
              <Reveal key={config.id} variant="clip" delayMs={idx * 90}>
                <div className="group h-full rounded-2xl bg-white border border-concrete-200/90 overflow-hidden shadow-sm hover:shadow-[0_24px_48px_-16px_rgba(11,13,16,0.2)] hover:border-safety-400/75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-900">
                    <Image
                      src={config.image}
                      alt={config.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/15 to-transparent" />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-safety-500 text-charcoal-950 text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        {config.badge}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-white/80 bg-charcoal-950/75 px-2 py-0.5 rounded backdrop-blur-sm">
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="absolute bottom-3 left-3.5 text-xs font-bold uppercase tracking-wider text-white">
                      {config.areaRange}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-safety-600">
                        {config.idealFor}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-charcoal-950">
                        {config.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-steel-600 leading-relaxed">
                        {config.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-concrete-200 pt-4">
                        {config.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-2 text-xs font-semibold text-charcoal-800"
                          >
                            <CheckCircleIcon className="w-4 h-4 text-safety-600 shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-concrete-200 flex items-center justify-between gap-2">
                      <Link
                        href={`/projects?filter=${encodeURIComponent(
                          config.filterKey
                        )}`}
                        className="text-xs font-bold uppercase tracking-wider text-charcoal-950 hover:text-safety-600 transition-colors"
                      >
                        View Projects &rarr;
                      </Link>
                      <Link
                        href={`/contact?type=${encodeURIComponent(
                          config.quoteType
                        )}#quote-form`}
                        className="px-3.5 py-2 rounded-lg bg-charcoal-950 hover:bg-safety-500 text-white hover:text-charcoal-950 font-display text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Side-by-Side Configuration Comparison Matrix */}
          <Reveal className="mt-12">
            <div className="rounded-3xl bg-white border border-concrete-200 shadow-sm overflow-hidden">
              <div className="px-6 sm:px-8 py-5 bg-charcoal-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-safety-400">
                    Quick Specification Matrix
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    Compare Configurations at a Glance
                  </h3>
                </div>
                <span className="text-xs text-steel-300">
                  All homes include Vastu planning &amp; 10-year structural
                  warranty
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-concrete-200 bg-concrete-50 text-[11px] font-bold uppercase tracking-wider text-steel-600">
                      <th className="py-3.5 px-6">Configuration</th>
                      <th className="py-3.5 px-5">Built-Up Area</th>
                      <th className="py-3.5 px-5">Room Layout</th>
                      <th className="py-3.5 px-5">Parking</th>
                      <th className="py-3.5 px-5">Ideal For</th>
                      <th className="py-3.5 px-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-concrete-200 text-sm">
                    {CONFIG_MATRIX.map((row) => (
                      <tr
                        key={row.type}
                        className="hover:bg-concrete-50/80 transition-colors"
                      >
                        <td className="py-4 px-6 font-display text-lg font-bold uppercase text-charcoal-950 whitespace-nowrap">
                          {row.type}
                        </td>
                        <td className="py-4 px-5 font-semibold text-safety-600 whitespace-nowrap">
                          {row.area}
                        </td>
                        <td className="py-4 px-5 text-charcoal-800 whitespace-nowrap">
                          {row.rooms}
                        </td>
                        <td className="py-4 px-5 text-steel-600 whitespace-nowrap">
                          {row.parking}
                        </td>
                        <td className="py-4 px-5 text-steel-600">
                          {row.idealFor}
                        </td>
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <Link
                            href={`/contact?type=${encodeURIComponent(
                              row.quoteType
                            )}#quote-form`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal-950 hover:text-safety-600"
                          >
                            <span>Get Cost Sheet</span>
                            <ArrowRightIcon className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="What We Build"
              title="Complete Residential Building Solutions"
              description="From gated 2BHK, 3BHK & 4BHK apartment communities to bespoke independent villas and turnkey interiors, every discipline is managed in-house."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-charcoal-950 hover:text-safety-600 transition-colors shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 75}>
                <Link
                  href={`/services#${service.id}`}
                  className="group block h-full rounded-2xl bg-concrete-50 hover:bg-white border border-concrete-200 hover:border-safety-400/80 p-7 shadow-sm hover:shadow-[0_20px_40px_-16px_rgba(11,13,16,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-charcoal-950 text-safety-400 group-hover:bg-safety-500 group-hover:text-charcoal-950 flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                      <ServiceIcon name={service.icon} className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-steel-400 group-hover:text-safety-600 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold uppercase text-charcoal-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-steel-600 leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal-950 group-hover:text-safety-600">
                    <span>Scope &amp; Specifications</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS */}
      <section className="py-20 sm:py-24 bg-blueprint-light border-y border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Featured Portfolio"
              title="Signature Apartments & Villa Enclaves"
              description={`Explore ready-to-move and ongoing 2BHK, 3BHK, 4BHK residential towers and luxury villa communities across ${COMPANY.cityState}.`}
            />
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-charcoal-950 hover:bg-charcoal-800 text-white font-display text-base font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>All Projects</span>
              <ArrowRightIcon className="w-4 h-4 text-safety-400" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} variant="scale" delayMs={idx * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-20 sm:py-24 bg-blueprint-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Homeowners Trust Us"
            title="Built on Engineering Discipline & Clear Titles"
            description="Every apartment and villa is engineered for natural daylight, seismic safety, and transparent cost commitments."
            dark
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 65}>
                <div className="h-full rounded-2xl bg-charcoal-900/90 border border-white/10 p-7 hover:border-safety-500/50 transition-colors">
                  <span className="inline-block px-3 py-1 rounded-md bg-safety-500 text-charcoal-950 font-display text-xs font-bold uppercase tracking-widest">
                    {item.metric}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-steel-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROCESS PREVIEW */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Homebuying & Build Journey"
              title="5-Step Predictable Delivery"
              description="From selecting your 2BHK, 3BHK, 4BHK unit or villa plot to final snag-free key handover."
            />
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-charcoal-950 hover:text-safety-600 transition-colors shrink-0"
            >
              <span>Detailed Process Guide</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-px bg-gradient-to-r from-safety-500/20 via-safety-500/60 to-safety-500/20"
            />
            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.step} delayMs={idx * 85}>
                  <div className="group h-full rounded-2xl bg-concrete-50 hover:bg-white border border-concrete-200 hover:border-safety-400/80 p-6 flex flex-col justify-between hover:shadow-[0_18px_36px_-16px_rgba(11,13,16,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-4xl font-extrabold text-safety-500">
                        {step.step}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-charcoal-950 text-white">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold uppercase text-charcoal-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-steel-600 leading-relaxed">
                      {step.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-concrete-200 text-xs font-semibold text-charcoal-800">
                    {step.deliverables[0]}
                  </div>
                </div>
              </Reveal>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-20 sm:py-24 bg-concrete-100 border-t border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Homeowner Stories"
            title="Families Living in Sunflora Homes"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.author} delayMs={idx * 95}>
                <figure className="relative h-full rounded-2xl bg-white border border-concrete-200 hover:border-safety-400/70 p-8 shadow-sm hover:shadow-[0_20px_40px_-16px_rgba(11,13,16,0.15)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 flex flex-col justify-between">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-7 font-display text-6xl leading-none text-safety-500/20 select-none"
                  >
                    &ldquo;
                  </span>
                  <div>
                    <div
                      className="flex items-center gap-1 text-safety-500 mb-4"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <svg
                          key={starIdx}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-4 h-4"
                          aria-hidden="true"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.2 3.674a1 1 0 00.95.69h3.862c.969 0 1.371 1.24.588 1.81l-3.124 2.27a1 1 0 00-.364 1.118l1.193 3.674c.3.921-.755 1.688-1.54 1.118l-3.124-2.27a1 1 0 00-1.176 0l-3.124 2.27c-.784.57-1.838-.197-1.539-1.118l1.192-3.674a1 1 0 00-.363-1.118l-3.125-2.27c-.783-.57-.38-1.81.588-1.81h3.862a1 1 0 00.951-.69l1.2-3.674z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-charcoal-800 text-sm sm:text-base leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 pt-5 border-t border-concrete-200">
                    <p className="font-display text-lg font-bold uppercase text-charcoal-950">
                      {item.author}
                    </p>
                    <p className="text-xs text-steel-600">{item.role}</p>
                    <p className="mt-1 text-xs font-semibold text-safety-600">
                      {item.projectType} • {item.location}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <CtaBanner />
    </>
  );
}

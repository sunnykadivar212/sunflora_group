"use client";

import { useState } from "react";
import { ArrowUpRight, Calendar, MapPin, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectCategory = "All" | "Residential" | "Commercial" | "Hospitality";

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  area: string;
  year: string;
  duration: string;
  structure: string;
  summary: string;
  deliverables: string[];
  image: string;
  alt: string;
}

const PROJECTS: readonly ProjectItem[] = [
  {
    id: "morne-clair-pavilion",
    title: "Morne Clair Ridge House",
    category: "Residential",
    location: "Leeward Coast",
    area: "7,400 sq ft",
    year: "2025",
    duration: "16 Months",
    structure: "Cast-in-place concrete & local basalt stone",
    summary:
      "Cliffside residence anchored into volcanic ridge bedrock with cantilevered timber soffits and an infinity edge aligned with the sea horizon.",
    deliverables: [
      "Deep micropile hillside anchoring",
      "Custom basalt masonry & acoustic cedar ceilings",
      "Pocketed Cat-5 hurricane glass wall assemblies",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern concrete and glass residential villa with illuminated terrace",
  },
  {
    id: "veridian-civic-hub",
    title: "Veridian Atrium Tower",
    category: "Commercial",
    location: "Business District",
    area: "118,000 sq ft",
    year: "2024",
    duration: "22 Months",
    structure: "Post-tensioned concrete & unitized curtain wall",
    summary:
      "Eight-story commercial headquarters featuring column-free floor plates, solar-shading louvers, and full BIM MEP prefabrication.",
    deliverables: [
      "Double-glazed low-E unitized facade installation",
      "3-level subterranean parking & dewatering",
      "High-efficiency VRF & rainwater recovery loop",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    alt: "Contemporary glass and steel commercial tower facade",
  },
  {
    id: "solstice-retreat",
    title: "Solstice Coastal Retreat",
    category: "Hospitality",
    location: "Bayfront Peninsula",
    area: "34,500 sq ft",
    year: "2024",
    duration: "18 Months",
    structure: "Marine-grade reinforced concrete & glulam timber",
    summary:
      "Boutique 22-suite waterfront resort built with corrosion-resistant reinforcement, shaded breezeways, and quiet off-grid backup utilities.",
    deliverables: [
      "Marine-grade sulphate-resistant concrete frame",
      "Glulam roof trusses & natural limestone decks",
      "Integrated greywater treatment & solar microgrid",
    ],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    alt: "Coastal hospitality property with pool terrace at dusk",
  },
  {
    id: "kestrel-courtyard",
    title: "Kestrel Courtyard Residence",
    category: "Residential",
    location: "Highland Reserve",
    area: "5,850 sq ft",
    year: "2025",
    duration: "14 Months",
    structure: "Architectural exposed concrete & charred larch",
    summary:
      "Single-level courtyard home designed around passive cross-ventilation, thermally broken glazing, and rainwater-fed reflecting basins.",
    deliverables: [
      "Architectural fair-faced concrete pour finish",
      "Hydronic radiant slab & geothermal exchange",
      "Bespoke steel-framed glass courtyard sliders",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    alt: "Minimalist concrete courtyard residence with floor-to-ceiling glass",
  },
  {
    id: "meridian-logistics",
    title: "Meridian Tech Campus",
    category: "Commercial",
    location: "North Industrial Park",
    area: "92,000 sq ft",
    year: "2023",
    duration: "15 Months",
    structure: "Long-span structural steel & insulated precast",
    summary:
      "Precision R&D and clean-assembly campus engineered with vibration-isolated slabs, 40-foot clear spans, and rooftop solar arrays.",
    deliverables: [
      "Laser-screed super-flat industrial flooring",
      "Long-span steel portal frame erection",
      "2.4 MW rooftop photovoltaic structural prep",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    alt: "Structural steel and crane construction of a commercial facility",
  },
  {
    id: "amber-terrace-club",
    title: "Amber Terrace Pavilion",
    category: "Hospitality",
    location: "Harbor Ridge",
    area: "21,200 sq ft",
    year: "2025",
    duration: "13 Months",
    structure: "Hybrid steel-timber & travertine cladding",
    summary:
      "Members club and dining pavilion featuring cantilevered oceanfront terraces, acoustic timber baffles, and commercial culinary infrastructure.",
    deliverables: [
      "Cantilevered steel terrace framing over sloped grade",
      "Hand-set honed travertine & bronze architectural trim",
      "Full commercial kitchen MEP & exhaust engineering",
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    alt: "Architectural elevation of a multi-level concrete and timber pavilion",
  },
];

const CATEGORIES: readonly ProjectCategory[] = ["All", "Residential", "Commercial", "Hospitality"];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="border-t border-[#e2dacd] bg-[#f2ede4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
              Selected Portfolio
            </span>
            <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              Built works across sectors
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#dbd2c3] bg-[#faf8f4] p-1"
            role="tablist"
            aria-label="Filter projects by sector"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                onClick={() => setFilter(category)}
                className={cn(
                  "rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors",
                  filter === category
                    ? "bg-[#11100d] text-[#faf8f4]"
                    : "text-[#574f45] hover:text-[#11100d]",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#dfd7c9] bg-[#faf8f4] transition-all hover:border-[#9a6b38]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1814]">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded bg-[#11100d]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#faf8f4] uppercase backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="absolute top-3 right-3 rounded bg-[#faf8f4]/90 px-2 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#11100d]">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6a6054]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#9a6b38]" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span className="font-medium text-[#3c362e]">{project.area}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#11100d]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5c5449]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#e8e1d5] pt-3.5">
                  <span className="text-[11px] font-medium text-[#6a6054]">{project.duration}</span>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#11100d] uppercase transition-colors hover:text-[#9a6b38]"
                  >
                    <span>Technical Brief</span>
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Technical Brief Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11100d]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e2dacd] bg-[#faf8f4] text-[#11100d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#11100d]">
              <img
                src={selected.image}
                alt={selected.alt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close technical brief"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#11100d]/80 text-[#faf8f4] transition-colors hover:bg-[#11100d]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#9a6b38] uppercase">
                <span>{selected.category}</span>
                <span>·</span>
                <span>{selected.location}</span>
                <span>·</span>
                <span>Completed {selected.year}</span>
              </div>
              <h3 id="project-modal-title" className="mt-2 text-2xl font-semibold tracking-tight">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4f483f]">{selected.summary}</p>

              <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#e2dacd] bg-[#f2ede4] p-4 sm:grid-cols-3">
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.14em] text-[#6a6054] uppercase">
                    Built Area
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{selected.area}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.14em] text-[#6a6054] uppercase">
                    Delivery Timeline
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold">
                    <Calendar className="h-3.5 w-3.5 text-[#9a6b38]" aria-hidden="true" />
                    {selected.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.14em] text-[#6a6054] uppercase">
                    Primary System
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{selected.structure}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.14em] text-[#5c5449] uppercase">
                  Key Engineering &amp; Trade Scope
                </h4>
                <ul className="mt-3 space-y-2">
                  {selected.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#2c2721]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a6b38]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#e2dacd] pt-5">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-md border border-[#d6ccbc] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#4f483f] uppercase hover:border-[#11100d] hover:text-[#11100d]"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#11100d] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#faf8f4] uppercase hover:bg-[#2a261f]"
                >
                  <span>Inquire About Similar Build</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

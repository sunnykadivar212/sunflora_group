"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectCategory = "All" | "2 BHK" | "3 BHK" | "4 BHK" | "Villas";

export interface ProjectItem {
  id: string;
  title: string;
  typologies: Exclude<ProjectCategory, "All">[];
  primaryLabel: string;
  sectorValue: string;
  location: string;
  area: string;
  status: string;
  units: string;
  structure: string;
  interiors: string;
  summary: string;
  highlights: string[];
  image: string;
  alt: string;
}

const PROJECTS: readonly ProjectItem[] = [
  {
    id: "sunflora-aurelia",
    title: "Sunflora Aurelia",
    typologies: ["2 BHK", "3 BHK"],
    primaryLabel: "2 & 3 BHK",
    sectorValue: "2 BHK Residence",
    location: "Westside Green Corridor",
    area: "1,180 – 1,790 sq ft",
    status: "Ready for Possession",
    units: "112 Residences · 14 Floors",
    structure: "Earthquake-resistant RCC frame with AAC thermal masonry",
    interiors: "Large-format vitrified tiles, UPVC acoustic windows & utility balcony",
    summary:
      "Sunlit 2 BHK and 3 BHK corner-ventilated apartments featuring wide balconies, Vastu-aligned entries, and zero-waste floor plans.",
    highlights: [
      "3-side open natural light & cross-ventilation",
      "Modular kitchen utility balcony & concealed copper wiring",
      "Occupancy Certificate received · Bank loans pre-approved",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern residential apartment building elevation",
  },
  {
    id: "sunflora-horizon",
    title: "Sunflora Horizon Crest",
    typologies: ["3 BHK"],
    primaryLabel: "3 BHK Residences",
    sectorValue: "3 BHK Residence",
    location: "Parkview Avenue",
    area: "1,840 – 2,140 sq ft",
    status: "Possession Q4 2026",
    units: "84 Residences · 4 Per Floor",
    structure: "M35 post-tensioned flat slab with acoustic partition walls",
    interiors: "Engineered timber master suite, walk-in closet & 10.5-ft ceilings",
    summary:
      "Low-density 3 BHK family apartments overlooking a central landscaped park, built with oversized living halls and study alcoves.",
    highlights: [
      "Only 4 corner residences per floor for quiet privacy",
      "Double-glazed acoustic sliders & 100% power backup",
      "2 covered parking bays with EV charging readiness",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    alt: "Residential high-rise glass and concrete facade",
  },
  {
    id: "sunflora-sovereign",
    title: "Sunflora Sovereign Suites",
    typologies: ["4 BHK"],
    primaryLabel: "4 BHK Sky Suites",
    sectorValue: "4 BHK Residence",
    location: "Skyline Enclave",
    area: "2,650 – 3,120 sq ft",
    status: "Possession 2027",
    units: "36 Suites · 2 Per Floor",
    structure: "M40 high-strength RCC core with 11-ft clear floor height",
    interiors: "Italian marble living zone, private lift foyer & smart VRV climate",
    summary:
      "Villa-scale 4 BHK residences with private elevator lobbies, wrap-around deck terraces, and separate staff quarters.",
    highlights: [
      "Private biometric lift lobby opening into each suite",
      "24-ft wide living room extending to a 10-ft deep deck",
      "Dedicated service entry & staff suite with bath",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury 4 BHK residence with floor-to-ceiling glazing",
  },
  {
    id: "morne-clair-stone-villas",
    title: "Morne Clair Stone Villas",
    typologies: ["Villas"],
    primaryLabel: "4 & 5 BHK Villas",
    sectorValue: "Luxury Villa",
    location: "Ridgeview Estate",
    area: "4,200 – 5,800 sq ft",
    status: "Ready / Custom Plots",
    units: "18 Independent Villas",
    structure: "Cast-in-place marine concrete & hand-dressed basalt stone",
    interiors: "Double-height foyer, timber ceilings & motorized glass walls",
    summary:
      "Independent ridge villas crafted with natural stone, deep timber roof overhangs, and seamless indoor-outdoor pool terraces.",
    highlights: [
      "Freehold plot with private infinity plunge pool & lawn",
      "Pocketed storm-rated glazing opening onto terrace",
      "Solar microgrid, battery backup & rainwater cistern",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Independent stone and glass luxury villa with pool terrace",
  },
  {
    id: "sunflora-palms-villas",
    title: "Sunflora Palms Villas",
    typologies: ["Villas", "4 BHK"],
    primaryLabel: "Courtyard Villas",
    sectorValue: "Luxury Villa",
    location: "South Botanical Belt",
    area: "3,650 – 4,600 sq ft",
    status: "Delivered 2025",
    units: "26 Gated Villas",
    structure: "Monolithic RCC with insulated stone & terracotta facade",
    interiors: "Skylit central courtyard, travertine floors & teak joinery",
    summary:
      "Two-level courtyard villas designed for natural cross-cooling, private front and rear lawns, and shaded dining verandas.",
    highlights: [
      "Central double-height courtyard for natural airflow",
      "Ground-floor senior-friendly suite + 3 upper bedrooms",
      "Solar water heating & shaded 2-car private porch",
    ],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    alt: "Gated courtyard villa with landscaped lawn and pool",
  },
  {
    id: "sunflora-meadows",
    title: "Sunflora Meadows",
    typologies: ["2 BHK", "3 BHK"],
    primaryLabel: "2 & 3 BHK Homes",
    sectorValue: "2 BHK Residence",
    location: "North Tech Corridor",
    area: "1,150 – 1,690 sq ft",
    status: "Phase II Booking Open",
    units: "140 Homes · 3 Towers",
    structure: "Aluform monolithic RCC casting for crisp wall finish",
    interiors: "Anti-skid terrace tiles, branded fittings & fiber-ready ducts",
    summary:
      "Well-connected 2 BHK and 3 BHK homes set across 72% open landscaped grounds with vehicle-free central gardens.",
    highlights: [
      "Aluform casting delivers damp-free, smooth wall finishes",
      "72% open landscaped podium & children's play park",
      "Minutes from schools, transit & healthcare hubs",
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    alt: "Contemporary concrete and timber residential development",
  },
];

const CATEGORIES: readonly ProjectCategory[] = ["All", "2 BHK", "3 BHK", "4 BHK", "Villas"];

interface ProjectsSectionProps {
  onSelectInquiry?: (sector: string, projectName: string) => void;
}

export function ProjectsSection({ onSelectInquiry }: ProjectsSectionProps) {
  const calm = useReducedMotion() ?? false;
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTranslate, setMaxTranslate] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.typologies.includes(filter));

  const hasOverflow = maxTranslate > 12;
  const stickyMode = hasOverflow && !calm;
  const runwayPx = Math.round(maxTranslate * 0.9);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const x = useTransform(smoothProgress, (p) => -p * maxTranslate);

  useMotionValueEvent(smoothProgress, "change", (p) => {
    if (!stickyMode) return;
    setCanPrev(p > 0.02);
    setCanNext(p < 0.98);
  });

  const measureTrack = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
    setMaxTranslate(overflow);
    if (overflow <= 12) {
      setCanPrev(false);
      setCanNext(false);
    } else if (calm) {
      setCanPrev(viewport.scrollLeft > 8);
      setCanNext(overflow - viewport.scrollLeft > 8);
    }
  }, [calm]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const raf = requestAnimationFrame(measureTrack);
    const observer = new ResizeObserver(measureTrack);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", measureTrack);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", measureTrack);
    };
  }, [filter, measureTrack]);

  const handleFilterChange = (category: ProjectCategory) => {
    setFilter(category);
    const sec = sectionRef.current;
    if (sec && stickyMode) {
      const top = window.scrollY + sec.getBoundingClientRect().top;
      if (window.scrollY > top) {
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
    if (calm && viewportRef.current) {
      viewportRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollStep = (direction: "left" | "right") => {
    if (calm || !stickyMode) {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const step = Math.min(420, viewport.clientWidth * 0.85);
      viewport.scrollBy({ left: direction === "right" ? step : -step, behavior: "smooth" });
      return;
    }

    const sec = sectionRef.current;
    if (!sec || maxTranslate <= 0) return;
    const sectionTop = window.scrollY + sec.getBoundingClientRect().top;
    const totalScrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
    const currentProgress = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / totalScrollable));
    const stepFraction = Math.min(0.45, 410 / maxTranslate);
    const targetProgress = Math.min(
      1,
      Math.max(0, currentProgress + (direction === "right" ? stepFraction : -stepFraction)),
    );
    window.scrollTo({
      top: sectionTop + targetProgress * totalScrollable,
      behavior: "smooth",
    });
  };

  const handleRequestSimilar = (project: ProjectItem) => {
    setSelected(null);
    if (onSelectInquiry) {
      const preferredSector =
        filter === "2 BHK"
          ? "2 BHK Residence"
          : filter === "3 BHK"
            ? "3 BHK Residence"
            : filter === "4 BHK"
              ? "4 BHK Residence"
              : filter === "Villas"
                ? "Luxury Villa"
                : project.sectorValue;
      onSelectInquiry(preferredSector, project.title);
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={stickyMode ? { height: `calc(100svh + ${runwayPx}px)` } : undefined}
      className="relative border-t border-[#e2dacd] bg-[#f2ede4] text-[#11100d]"
    >
      <div
        className={
          stickyMode
            ? "sticky top-0 flex min-h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-8"
            : "py-16 sm:py-20"
        }
      >
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
                Our Developments
              </span>
              <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
                Featured Residential &amp;{" "}
                <span className="font-serif italic text-[#5d5448]">Villa Projects</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#dbd2c3] bg-[#faf8f4] p-1"
                role="tablist"
                aria-label="Filter projects by configuration"
              >
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={filter === category}
                    onClick={() => handleFilterChange(category)}
                    className={cn(
                      "rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors",
                      filter === category
                        ? "bg-[#11100d] text-[#faf8f4]"
                        : "text-[#574f45] hover:text-[#11100d]",
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {hasOverflow && (
                <div className="hidden items-center gap-2 sm:flex">
                  <button
                    type="button"
                    onClick={() => scrollStep("left")}
                    disabled={!canPrev}
                    aria-label="Previous project"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6ccbc] bg-[#faf8f4] text-[#11100d] transition-colors hover:border-[#11100d] hover:bg-[#11100d] hover:text-[#faf8f4] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollStep("right")}
                    disabled={!canNext}
                    aria-label="Next project"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6ccbc] bg-[#faf8f4] text-[#11100d] transition-colors hover:border-[#11100d] hover:bg-[#11100d] hover:text-[#faf8f4] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Scroll-Driven Horizontal Track */}
        <div
          ref={viewportRef}
          onScroll={calm ? measureTrack : undefined}
          className={cn(
            "mx-auto mt-8 w-full max-w-[1440px]",
            stickyMode ? "overflow-hidden" : "no-scrollbar overflow-x-auto",
          )}
        >
          <motion.div
            ref={trackRef}
            style={stickyMode ? { x } : undefined}
            className="flex w-max gap-6 px-5 pb-4 sm:px-8 lg:px-12"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={calm ? false : { opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.05, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={calm ? undefined : { y: -4 }}
                  className="group flex w-[84vw] shrink-0 flex-col overflow-hidden rounded-xl border border-[#dfd7c9] bg-[#faf8f4] shadow-sm transition-colors hover:border-[#9a6b38] hover:shadow-md sm:w-[355px] lg:w-[390px]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1814]">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 rounded bg-[#11100d]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#faf8f4] uppercase">
                      {project.primaryLabel}
                    </span>
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded bg-[#faf8f4]/95 px-2.5 py-1 text-[10px] font-semibold text-[#11100d]">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          project.status.includes("Ready") || project.status.includes("Delivered")
                            ? "bg-emerald-600"
                            : "bg-[#b6834b]",
                        )}
                        aria-hidden="true"
                      />
                      {project.status}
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
                      <span className="text-[11px] font-medium text-[#6a6054]">{project.units}</span>
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.06em] text-[#11100d] uppercase transition-colors hover:text-[#9a6b38]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Scroll Progress Bar & Navigation */}
        <div className="mx-auto mt-3 flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#dfd7c9]">
            <motion.div
              className="h-full origin-left bg-[#9a6b38]"
              style={{
                scaleX: stickyMode ? smoothProgress : 1,
              }}
            />
          </div>
          <div className="flex items-center gap-3 text-[11px] font-medium text-[#6a6054]">
            <span>
              {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
              {stickyMode ? " · Keep scrolling to explore" : ""}
            </span>
            {hasOverflow && (
              <div className="flex items-center gap-1.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => scrollStep("left")}
                  disabled={!canPrev}
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6ccbc] bg-[#faf8f4] text-[#11100d] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStep("right")}
                  disabled={!canNext}
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6ccbc] bg-[#faf8f4] text-[#11100d] disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clean Project Details Modal */}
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
              <img src={selected.image} alt={selected.alt} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#11100d]/80 text-[#faf8f4] hover:bg-[#11100d]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#9a6b38] uppercase">
                <span>{selected.primaryLabel}</span>
                <span>·</span>
                <span>{selected.location}</span>
              </div>
              <h3 id="project-modal-title" className="mt-2 text-2xl font-semibold tracking-tight">
                {selected.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4f483f]">{selected.summary}</p>

              <dl className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#e2dacd] bg-[#f2ede4] p-4 sm:grid-cols-3">
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#6a6054] uppercase">
                    Area Range
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{selected.area}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#6a6054] uppercase">
                    Scale
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{selected.units}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#6a6054] uppercase">
                    Possession
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{selected.status}</dd>
                </div>
              </dl>

              <div className="mt-5 grid gap-4 text-xs sm:grid-cols-2">
                <div className="rounded-xl border border-[#e2dacd] bg-white p-4">
                  <div className="font-semibold text-[#11100d] uppercase">Structure &amp; Finishes</div>
                  <p className="mt-2 leading-relaxed text-[#5c5449]">{selected.structure}</p>
                  <p className="mt-2 leading-relaxed text-[#5c5449]">{selected.interiors}</p>
                </div>
                <div className="rounded-xl border border-[#e2dacd] bg-white p-4">
                  <div className="font-semibold text-[#11100d] uppercase">Key Highlights</div>
                  <ul className="mt-2 space-y-2 text-[#3f3932]">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a6b38]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#e2dacd] pt-5">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-md border border-[#d6ccbc] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#4f483f] uppercase hover:border-[#11100d] hover:text-[#11100d]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestSimilar(selected)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#11100d] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#faf8f4] uppercase hover:bg-[#2a261f]"
                >
                  <span>Enquire for Floor Plans</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

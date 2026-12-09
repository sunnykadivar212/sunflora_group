"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FILTER_OPTIONS,
  type FilterOption,
  type ProjectItem,
} from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap-setup";

export function ProjectsGallery({
  projects,
  initialFilter = "All",
}: {
  projects: ProjectItem[];
  initialFilter?: FilterOption;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>(initialFilter);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => {
    return {
      All: projects.length,
      "2BHK": projects.filter((p) => p.configurations.includes("2BHK")).length,
      "3BHK": projects.filter((p) => p.configurations.includes("3BHK")).length,
      "4BHK": projects.filter((p) => p.configurations.includes("4BHK")).length,
      Villas: projects.filter(
        (p) => p.category === "Villas" || p.configurations.includes("Villa")
      ).length,
      Ongoing: projects.filter((p) => p.status === "Ongoing").length,
      Completed: projects.filter((p) => p.status === "Completed").length,
    };
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects;
    if (
      activeFilter === "2BHK" ||
      activeFilter === "3BHK" ||
      activeFilter === "4BHK"
    ) {
      return projects.filter((p) => p.configurations.includes(activeFilter));
    }
    if (activeFilter === "Villas") {
      return projects.filter(
        (p) => p.category === "Villas" || p.configurations.includes("Villa")
      );
    }
    return projects.filter((p) => p.status === activeFilter);
  }, [projects, activeFilter]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const cards = grid.children;
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter projects by home configuration or status"
        className="flex flex-wrap items-center gap-2.5 mb-10"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(option)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display text-base font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isSelected
                  ? "bg-safety-500 text-charcoal-950 shadow-md"
                  : "bg-concrete-100 hover:bg-concrete-200 text-charcoal-800"
              }`}
            >
              <span>{option}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-sans font-bold ${
                  isSelected
                    ? "bg-charcoal-950 text-white"
                    : "bg-white text-charcoal-700"
                }`}
              >
                {counts[option]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-concrete-200 bg-concrete-50 p-12 text-center">
          <p className="font-display text-2xl font-bold uppercase text-charcoal-950">
            No matching projects
          </p>
          <p className="mt-2 text-sm text-steel-600">
            Select &ldquo;All&rdquo; to view our full 2BHK, 3BHK, 4BHK
            apartment and villa portfolio.
          </p>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={idx < 3}
            />
          ))}
        </div>
      )}
    </div>
  );
}

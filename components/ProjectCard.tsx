import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/lib/projects";
import { ArrowRightIcon, MapPinIcon } from "@/components/Icons";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const isOngoing = project.status === "Ongoing";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-2xl bg-white border border-concrete-200/90 shadow-sm hover:shadow-[0_24px_48px_-16px_rgba(11,13,16,0.22)] hover:border-safety-400/75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 overflow-hidden"
    >
      {/* Image container with subtle hover zoom */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-900">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/15 to-transparent" />

        {/* Status & Category Pills */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-charcoal-950/80 text-white backdrop-blur-md border border-white/15">
              {project.category}
            </span>
            {project.configurations.map((cfg) => (
              <span
                key={cfg}
                className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-charcoal-950/75 text-safety-400 backdrop-blur-md border border-safety-500/35"
              >
                {cfg}
              </span>
            ))}
          </div>
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 shadow-sm ${
              isOngoing
                ? "bg-safety-500 text-charcoal-950"
                : "bg-white/95 text-charcoal-950"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Bottom area & year overlay */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/95 font-semibold tracking-wide">
          <span>{project.area}</span>
          <span>{project.year}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-safety-600 mb-1.5">
          {project.sectorTag}
        </p>
        <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-charcoal-950 group-hover:text-charcoal-700 transition-colors leading-tight">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm text-steel-600 line-clamp-2 leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-concrete-200 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-steel-500">
            <MapPinIcon className="w-3.5 h-3.5 text-safety-600 shrink-0" />
            {project.location}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal-950 group-hover:text-safety-600 transition-colors shrink-0">
            <span>View Floor Specs</span>
            <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck, Compass, Hammer, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";

const PHASES = [
  {
    step: "01",
    title: "Site & Feasibility",
    duration: "Weeks 1–3",
    description:
      "Geotechnical core sampling, topographical LiDAR survey, zoning clearance, and transparent open-book cost modeling.",
    deliverables: [
      "Soil bearing & slope stability report",
      "Fixed-benchmark pre-construction budget",
      "Master schedule & permitting roadmap",
    ],
    Icon: Compass,
  },
  {
    step: "02",
    title: "BIM & Structural Prep",
    duration: "Weeks 4–8",
    description:
      "Full Level-350 3D coordination aligning structural steel, post-tensioned concrete, and MEP conduits prior to mobilization.",
    deliverables: [
      "Clash-free structural & MEP drawings",
      "Long-lead glazing & stone procurement",
      "Value-engineering material sign-off",
    ],
    Icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Precision Construction",
    duration: "Build Phase",
    description:
      "Dedicated site superintendent, weekly photographic progress logs, third-party concrete cylinder testing, and strict OSHA safety audits.",
    deliverables: [
      "Weekly milestone & budget variance reports",
      "Thermal envelope & waterproofing inspections",
      "Master artisan stone & timber execution",
    ],
    Icon: Hammer,
  },
  {
    step: "04",
    title: "Commissioning & Warranty",
    duration: "Handover",
    description:
      "Comprehensive systems balancing, as-built digital twin documentation, and a 10-year structural integrity warranty.",
    deliverables: [
      "Full HVAC, solar & life-safety commissioning",
      "Digital as-built manuals & maintenance log",
      "12-month post-occupancy checkup & 10-yr warranty",
    ],
    Icon: KeyRound,
  },
] as const;

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="bg-[#11100d] px-5 py-16 text-[#f5efe6] sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#b6834b] uppercase">
              Delivery Methodology
            </span>
            <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              Four disciplined stages from bedrock to handover
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#f5efe6]/65 lg:col-span-5">
            Every Sunflora Group build follows an auditable execution sequence—eliminating change-order
            surprises and compressing on-site schedule risk.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase, idx) => {
            const Icon = phase.Icon;
            const active = activeStep === idx;
            return (
              <button
                key={phase.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "flex flex-col justify-between rounded-xl border p-6 text-left transition-all",
                  active
                    ? "border-[#b6834b] bg-[#1b1813]"
                    : "border-white/10 bg-[#161410] hover:border-white/25",
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#b6834b]">
                      PHASE {phase.step}
                    </span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#f5efe6]/70 uppercase">
                      {phase.duration}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        active
                          ? "border-[#b6834b]/60 bg-[#b6834b]/15 text-[#f5efe6]"
                          : "border-white/10 bg-white/5 text-[#f5efe6]/70",
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-medium tracking-tight text-[#f5efe6]">
                      {phase.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#f5efe6]/65">
                    {phase.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {phase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-snug text-[#f5efe6]/80"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b6834b]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

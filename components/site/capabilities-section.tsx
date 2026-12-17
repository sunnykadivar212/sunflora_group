"use client";

import { motion } from "framer-motion";
import { Building2, Compass, HardHat, Layers, ShieldCheck } from "lucide-react";

const METRICS = [
  { value: "18+ Yrs", label: "General Contracting & Civil Delivery" },
  { value: "42+", label: "Completed Commercial & Residential Landmarks" },
  { value: "99.2%", label: "On-Schedule Milestone Handover Rate" },
  { value: "10-Yr", label: "Structural & Envelope Integrity Warranty" },
] as const;

const CAPABILITIES = [
  {
    code: "01",
    title: "Luxury Residential & Villas",
    summary:
      "Turnkey private estates crafted with board-formed concrete, natural ridge stone, and hurricane-rated glazing.",
    specs: ["Custom hillside foundations", "Architectural millwork & stone", "Smart climate & solar integration"],
    Icon: Compass,
  },
  {
    code: "02",
    title: "Commercial & Mixed-Use",
    summary:
      "Class-A office buildings, boutique hospitality hubs, and retail podiums delivered with strict cost and schedule control.",
    specs: ["Post-tensioned concrete frames", "Acoustic & thermal facade systems", "LEED-aligned energy envelopes"],
    Icon: Building2,
  },
  {
    code: "03",
    title: "Structural & BIM Engineering",
    summary:
      "Clash-free Level-350 BIM coordination uniting structural steel, MEP routing, and seismic resilience before breaking ground.",
    specs: ["Seismic & wind-load modeling", "MEP clash resolution", "Value engineering audits"],
    Icon: Layers,
  },
  {
    code: "04",
    title: "Site Civil & Coastal Works",
    summary:
      "Deep piling, terraced retaining walls, stormwater management, and rugged coastal infrastructure built to endure.",
    specs: ["Geotechnical stabilization", "Marine-grade concrete mixes", "Zero-incident safety protocols"],
    Icon: HardHat,
  },
] as const;

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-[#e2dacd] bg-[#faf8f4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Header Row */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Construction Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-normal tracking-[-0.03em] text-[#11100d] sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              Engineered for permanence.{" "}
              <span className="font-serif italic text-[#5d5448]">Delivered with discipline.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#4f483f] lg:col-span-5">
            Sunflora Group pairs architectural craft with transparent project controls—managing
            geotechnical prep, structural concrete, MEP trades, and final commissioning under a
            single accountable team.
          </p>
        </div>

        {/* Compact Metrics Strip */}
        <dl className="mt-10 grid grid-cols-2 divide-y divide-[#e2dacd] border-y border-[#e2dacd] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {METRICS.map((item) => (
            <div key={item.label} className="px-4 py-5 first:pl-0 sm:px-6">
              <dt className="text-2xl font-semibold tracking-tight text-[#11100d] sm:text-3xl">
                {item.value}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-[#5c5449]">{item.label}</dd>
            </div>
          ))}
        </dl>

        {/* 4-Column Capability Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map(({ code, title, summary, specs, Icon }, index) => (
            <motion.article
              key={code}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group flex flex-col justify-between rounded-xl border border-[#e2dacd] bg-white p-6 transition-colors hover:border-[#b6834b]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9a6b38]">
                    {code}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f2ede4] text-[#11100d] transition-colors group-hover:bg-[#11100d] group-hover:text-[#faf8f4]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#11100d]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5449]">{summary}</p>
              </div>

              <ul className="mt-5 space-y-1.5 border-t border-[#efe9df] pt-4 text-xs text-[#3f3932]">
                {specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#9a6b38]" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, Check, Compass, Home, Maximize2 } from "lucide-react";

const METRICS = [
  { value: "18+ Years", label: "Residential & Villa Craft", sub: "Established engineering track record" },
  { value: "1,450+", label: "Homes & Villas Delivered", sub: "Across 14 gated communities" },
  { value: "100%", label: "RERA & Clear-Title", sub: "Major bank home-loan approved" },
  { value: "10-Year", label: "Structural Warranty", sub: "RCC frame & waterproofing cover" },
] as const;

const TYPOLOGIES = [
  {
    code: "2 BHK",
    title: "2 BHK Residences",
    areaRange: "1,150 – 1,380 sq ft",
    summary:
      "Efficient, sunlit two-bedroom homes with zero-waste layouts, cross-ventilation, and wide sit-out balconies.",
    specs: [
      "2 Bedrooms, 2 Baths & Utility Balcony",
      "Vastu-compliant main entry & kitchen",
      "Vitrified flooring & acoustic UPVC windows",
    ],
    Icon: Home,
  },
  {
    code: "3 BHK",
    title: "3 BHK Family Homes",
    areaRange: "1,650 – 2,150 sq ft",
    summary:
      "Spacious corner apartments designed for families with separate living-dining lounges and dedicated home-office space.",
    specs: [
      "3 Bedrooms, 3 Baths & Living/Dining",
      "Dual-aspect corner light & ventilation",
      "Covered basement parking with EV point",
    ],
    Icon: Building2,
  },
  {
    code: "4 BHK",
    title: "4 BHK Sky Suites",
    areaRange: "2,450 – 3,150 sq ft",
    summary:
      "Low-density luxury residences (only two homes per floor) featuring private lift foyers and expansive deck terraces.",
    specs: [
      "4 En-suite Bedrooms & Private Lift Lobby",
      "11-ft floor-to-ceiling height & VRV AC",
      "Italian marble living & smart automation",
    ],
    Icon: Maximize2,
  },
  {
    code: "VILLAS",
    title: "Independent Villas",
    areaRange: "3,600 – 6,200+ sq ft",
    summary:
      "Bespoke stone-and-timber villas on private gated plots with landscaped courtyards, double-height foyers, and plunge pools.",
    specs: [
      "4–5 BHK Duplex / Triplex + Private Garden",
      "Natural stone facade & infinity plunge pool",
      "Rooftop solar & rainwater harvesting ready",
    ],
    Icon: Compass,
  },
] as const;

interface CapabilitiesSectionProps {
  onSelectTypology?: (sector: string, note: string) => void;
}

export function CapabilitiesSection({ onSelectTypology }: CapabilitiesSectionProps) {
  const handleInquire = (code: string, title: string, areaRange: string) => {
    const sectorMap: Record<string, string> = {
      "2 BHK": "2 BHK Residence",
      "3 BHK": "3 BHK Residence",
      "4 BHK": "4 BHK Residence",
      VILLAS: "Luxury Villa",
    };
    if (onSelectTypology) {
      onSelectTypology(
        sectorMap[code] ?? "3 BHK Residence",
        `Requesting floor plans and availability for ${title} (${areaRange}).`,
      );
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Clean bridge strip continuing from hero handover */}
      <div className="border-t border-white/10 bg-[#11100d] px-5 py-11 text-[#f5efe6] sm:px-8 lg:px-12">
        <dl className="mx-auto grid max-w-[1320px] grid-cols-2 gap-6 sm:grid-cols-4">
          {METRICS.map((item) => (
            <div key={item.label} className="border-l border-[#b6834b]/45 pl-4">
              <dt className="text-2xl font-semibold tracking-tight sm:text-3xl">{item.value}</dt>
              <dd className="mt-1 text-xs font-medium text-[#f5efe6]/85">{item.label}</dd>
              <dd className="mt-0.5 text-[11px] text-[#f5efe6]/50">{item.sub}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Main Residences Typology Grid */}
      <section
        id="capabilities"
        className="bg-[#faf8f4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
                Homes We Build
              </span>
              <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
                2 BHK, 3 BHK, 4 BHK &amp;{" "}
                <span className="font-serif italic text-[#5d5448]">Luxury Villas</span>
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#4f483f] lg:col-span-5">
              Every Sunflora Group residence is designed around practical carpet area, natural
              daylight, earthquake-resistant RCC framing, and enduring materials.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TYPOLOGIES.map(({ code, title, areaRange, summary, specs, Icon }, index) => (
              <motion.article
                key={code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex flex-col justify-between rounded-xl border border-[#e2dacd] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#9a6b38] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#11100d] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#faf8f4]">
                      {code}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f2ede4] text-[#9a6b38] transition-colors group-hover:bg-[#11100d] group-hover:text-[#faf8f4]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#11100d]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#9a6b38]">{areaRange}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c5449]">{summary}</p>
                </div>

                <div className="mt-5 border-t border-[#efe9df] pt-4">
                  <ul className="space-y-2 text-xs text-[#3f3932]">
                    {specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6b38]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => handleInquire(code, title, areaRange)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#11100d] uppercase transition-colors hover:text-[#9a6b38]"
                  >
                    <span>Request Floor Plan</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

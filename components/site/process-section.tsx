import { CheckCircle2 } from "lucide-react";

const STAGES = [
  {
    step: "01",
    title: "Soil & Vastu Planning",
    text: "Geotechnical soil testing, daylight orientation, and Vastu-compliant 2/3/4 BHK and Villa floor plans before approval.",
  },
  {
    step: "02",
    title: "RCC & Seismic Design",
    text: "Earthquake-resistant M30–M45 concrete framing with Fe550D steel and concealed plumbing & electrical conduits.",
  },
  {
    step: "03",
    title: "Craft & Leak Testing",
    text: "AAC thermal masonry, acoustic double-glazed windows, and 48-hour waterproofing ponding tests on every slab.",
  },
  {
    step: "04",
    title: "On-Time Key Handover",
    text: "120-point joint inspection, Occupancy Certificate delivery, and a 10-year structural & waterproofing warranty.",
  },
] as const;

const BUILD_STANDARDS = [
  {
    title: "Structural Reliability",
    detail: "M30–M45 concrete tested at independent labs with Fe550D seismic reinforcement.",
  },
  {
    title: "Thermal & Acoustic Comfort",
    detail: "AAC blocks and UPVC/anodized DGU glazing keep interiors cooler and quieter.",
  },
  {
    title: "Transparent RERA Delivery",
    detail: "Clear carpet-area disclosures, stage-linked payments, and regular photo updates.",
  },
] as const;

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#11100d] px-5 py-16 text-[#f5efe6] sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#b6834b] uppercase">
              Build Quality &amp; Process
            </span>
            <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[42px]">
              How we build every home and villa
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#f5efe6]/65 lg:col-span-5">
            From foundation testing to final key handover, every stage follows strict structural,
            waterproofing, and finish standards.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-xl border border-white/10 bg-[#171511] p-6"
            >
              <span className="font-mono text-xs font-semibold tracking-wider text-[#b6834b]">
                STEP {stage.step}
              </span>
              <h3 className="mt-3 text-lg font-medium tracking-tight text-[#f5efe6]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#f5efe6]/65">{stage.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
          {BUILD_STANDARDS.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#b6834b]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-semibold text-[#f5efe6]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#f5efe6]/65">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, PROCESS_STEPS } from "@/lib/site-config";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { HeroMotion } from "@/components/HeroMotion";

export const metadata: Metadata = {
  title: "Homebuying & Build Process",
  description: `Discover ${COMPANY.name}'s 5-step process from site consultation and floor-plan selection to RERA approvals, quality construction, and key handover.`,
};

export default function ProcessPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-blueprint-dark text-white py-20 border-b border-white/10">
        <HeroMotion className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span
            data-hero-item
            className="inline-block px-3 py-1 rounded-full bg-safety-500/15 border border-safety-500/40 text-safety-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            How We Build
          </span>
          <h1
            data-hero-item
            className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight max-w-3xl leading-[1.0]"
          >
            Consultation to Handover:{" "}
            <span className="text-safety-400">Zero Guesswork</span>
          </h1>
          <p
            data-hero-item
            className="mt-5 text-steel-300 text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Whether buying a 2BHK, 3BHK, or 4BHK apartment or building a custom
            villa, our 5-stage process keeps floor plans, legal approvals,
            construction quality, and possession dates completely transparent.
          </p>

          {/* Visual 5-step strip */}
          <div data-hero-item className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {PROCESS_STEPS.map((s) => (
              <a
                key={s.step}
                href={`#step-${s.step}`}
                className="rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 p-4 transition-colors"
              >
                <span className="font-display text-2xl font-extrabold text-safety-400">
                  {s.step}
                </span>
                <p className="font-display text-lg font-bold uppercase text-white mt-0.5">
                  {s.title}
                </p>
                <p className="text-xs text-steel-400 mt-0.5">{s.duration}</p>
              </a>
            ))}
          </div>
        </HeroMotion>
      </section>

      {/* Detailed Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.step} delayMs={idx * 60}>
              <div
                id={`step-${step.step}`}
                className="scroll-mt-24 rounded-3xl bg-concrete-50 border border-concrete-200 p-8 sm:p-10 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-concrete-200">
                  <div className="flex items-center gap-4">
                    <span className="w-14 h-14 rounded-2xl bg-charcoal-950 text-safety-400 font-display text-3xl font-extrabold flex items-center justify-center shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
                        Phase {step.step}
                      </span>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-charcoal-950">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <span className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-safety-500 text-charcoal-950 font-display text-sm font-bold uppercase tracking-wider">
                    Typical Timeline: {step.duration}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7">
                    <p className="text-charcoal-900 font-semibold text-base sm:text-lg leading-relaxed">
                      {step.summary}
                    </p>
                    <p className="mt-3 text-steel-600 text-sm sm:text-base leading-relaxed">
                      {step.details}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-white border border-concrete-200 p-6">
                    <h3 className="font-display text-lg font-bold uppercase text-charcoal-950 mb-3">
                      Key Phase Deliverables
                    </h3>
                    <ul className="space-y-2.5">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2.5 text-sm text-charcoal-800"
                        >
                          <CheckCircleIcon className="w-4 h-4 text-safety-600 mt-0.5 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          <div className="pt-4 text-center">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-xl font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <span>Book Phase 01: Free Consultation</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

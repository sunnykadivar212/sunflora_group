import Link from "next/link";
import { COMPANY } from "@/lib/site-config";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function CtaBanner({
  eyebrow = "Schedule a Model Home Walkthrough",
  title = "Looking for a 2BHK, 3BHK, 4BHK or Villa?",
  subtitle = `Book a guided site visit or request floor plans and all-inclusive cost sheets across ${COMPANY.serviceArea}.`,
}: CtaBannerProps) {
  return (
    <section className="bg-blueprint-dark text-white py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-charcoal-800/90 border border-white/10 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-safety-500/10 blur-3xl"
            />
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-safety-500/15 border border-safety-500/40 text-safety-400 text-xs font-bold uppercase tracking-widest mb-4">
                {eyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white leading-[1.05]">
                {title}
              </h2>
              <p className="mt-4 text-steel-300 text-base sm:text-lg leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <Link
                href="/contact#quote-form"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-lg font-bold uppercase tracking-wider shadow-[0_10px_28px_-8px_rgba(212,168,67,0.5)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Book Site Visit</span>
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <div className="flex gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-safety-500" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="inline-flex items-center justify-center px-4 py-4 rounded-xl bg-[#25D366] hover:brightness-105 text-charcoal-950 font-semibold transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, SERVICES } from "@/lib/site-config";
import { CtaBanner } from "@/components/CtaBanner";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ServiceIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { HeroMotion } from "@/components/HeroMotion";

export const metadata: Metadata = {
  title: "Apartments, Villas & Construction Services",
  description: `2BHK, 3BHK & 4BHK residential apartments, gated luxury villas, custom villa construction, and turnkey interiors across ${COMPANY.serviceArea}.`,
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-blueprint-dark text-white py-20 border-b border-white/10">
        <HeroMotion className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span
            data-hero-item
            className="inline-block px-3 py-1 rounded-full bg-safety-500/15 border border-safety-500/40 text-safety-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            Residential Capabilities
          </span>
          <h1
            data-hero-item
            className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight max-w-4xl leading-[1.0]"
          >
            2BHK, 3BHK &amp; 4BHK Apartments,{" "}
            <span className="text-safety-400">Villas &amp; Interiors</span>
          </h1>
          <p
            data-hero-item
            className="mt-5 text-steel-300 text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Whether you are choosing a thoughtfully designed 2BHK, 3BHK, or 4BHK
            residence in one of our gated communities or commissioning a custom
            villa on your own plot, our in-house teams handle every detail.
          </p>

          {/* Quick Jump Pills */}
          <div data-hero-item className="mt-8 flex flex-wrap gap-2.5">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-safety-500 hover:text-charcoal-950 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                {service.title}
              </a>
            ))}
          </div>
        </HeroMotion>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal
                key={service.id}
                variant={isReversed ? "right" : "left"}
              >
                <article
                  id={service.id}
                  className="scroll-mt-24 rounded-3xl bg-concrete-50 border border-concrete-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-5 relative min-h-[280px] lg:min-h-[380px] bg-charcoal-900 overflow-hidden ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3.5">
                        <span className="w-12 h-12 rounded-xl bg-charcoal-950 text-safety-400 flex items-center justify-center shrink-0">
                          <ServiceIcon name={service.icon} className="w-6 h-6" />
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
                          0{idx + 1} / Residential Offering
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold uppercase text-charcoal-950">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-steel-600 text-base leading-relaxed">
                        {service.fullDesc}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm font-medium text-charcoal-800"
                          >
                            <CheckCircleIcon className="w-4 h-4 text-safety-600 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-concrete-200 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/contact?type=${encodeURIComponent(
                          service.quoteType
                        )}#quote-form`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-base font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>Request Brochure &amp; Quote</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/projects"
                        className="text-sm font-bold uppercase tracking-wider text-charcoal-800 hover:text-safety-600 transition-colors"
                      >
                        View Related Projects
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

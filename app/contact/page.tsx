import type { Metadata } from "next";
import { COMPANY } from "@/lib/site-config";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { HeroMotion } from "@/components/HeroMotion";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact & Book a Site Visit",
  description: `Inquire about 2BHK, 3BHK & 4BHK apartments, luxury villas, or custom villa construction from ${COMPANY.name} in ${COMPANY.cityState}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  return (
    <>
      {/* Header */}
      <section className="bg-blueprint-dark text-white py-16 sm:py-20 border-b border-white/10">
        <HeroMotion className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span
            data-hero-item
            className="inline-block px-3 py-1 rounded-full bg-safety-500/15 border border-safety-500/40 text-safety-400 text-xs font-bold uppercase tracking-widest mb-4"
          >
            Site Visits &amp; Floor Plans • {COMPANY.cityState}
          </span>
          <h1
            data-hero-item
            className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight max-w-4xl leading-[1.0]"
          >
            Find Your{" "}
            <span className="text-safety-400">2BHK, 3BHK, 4BHK or Villa</span>
          </h1>
          <p
            data-hero-item
            className="mt-4 text-steel-300 text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Share your requirements below to receive floor plans, price sheets,
            or a custom villa build estimate—or connect directly via phone or
            WhatsApp.
          </p>
        </HeroMotion>
      </section>

      {/* Main Grid: Quote Form + Contact Info & Map */}
      <section className="py-16 sm:py-20 bg-concrete-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Quote Form */}
            <Reveal variant="left" className="lg:col-span-7">
              <QuoteForm
                key={type || "default"}
                defaultProjectType={type || ""}
              />
            </Reveal>

            {/* Direct Contact Details & Map */}
            <Reveal variant="right" className="lg:col-span-5 space-y-6">
              {/* Direct Channels Card */}
              <div className="rounded-2xl bg-charcoal-950 text-white p-7 sm:p-8 shadow-lg border border-white/10 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-safety-400">
                    Residential Sales &amp; Advisory Desk
                  </span>
                  <h2 className="font-display text-3xl font-bold uppercase mt-1">
                    {COMPANY.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <PhoneIcon className="w-5 h-5 text-safety-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-steel-400 font-bold">
                        Phone
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="text-lg font-bold text-white hover:text-safety-400 transition-colors"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-steel-400 font-bold">
                        WhatsApp Instant Chat
                      </p>
                      <a
                        href={COMPANY.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-semibold text-[#25D366] hover:underline"
                      >
                        <span>Get Floor Plans on WhatsApp &rarr;</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPinIcon className="w-5 h-5 text-safety-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-steel-400 font-bold">
                        Experience Center &amp; Office
                      </p>
                      <p className="text-steel-200 mt-0.5">
                        {COMPANY.streetAddress}
                      </p>
                      <a
                        href={COMPANY.googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-1 text-xs font-bold uppercase tracking-wider text-safety-400 hover:underline"
                      >
                        Open in Google Maps &rarr;
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ClockIcon className="w-5 h-5 text-safety-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-steel-400 font-bold">
                        Working &amp; Site Visit Hours
                      </p>
                      <div className="mt-1 space-y-1 text-steel-200">
                        {COMPANY.workingHours.map((wh) => (
                          <p key={wh.days} className="text-xs sm:text-sm">
                            <span className="font-semibold text-white">
                              {wh.days}:
                            </span>{" "}
                            {wh.hours}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center gap-2.5 text-xs text-steel-300">
                  <ShieldIcon className="w-4 h-4 text-safety-500 shrink-0" />
                  <span>
                    {COMPANY.licenseNumber} • {COMPANY.insuranceCoverage}
                  </span>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-2xl overflow-hidden border border-concrete-200 bg-white shadow-sm">
                <div className="px-5 py-3.5 border-b border-concrete-200 flex items-center justify-between">
                  <span className="font-display text-base font-bold uppercase text-charcoal-950">
                    Office Location — {COMPANY.cityState}
                  </span>
                  <span className="text-xs text-steel-500">
                    {COMPANY.serviceArea}
                  </span>
                </div>
                <div className="relative w-full h-72 bg-concrete-200">
                  <iframe
                    title={`${COMPANY.name} office location map in ${COMPANY.cityState}`}
                    src={COMPANY.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

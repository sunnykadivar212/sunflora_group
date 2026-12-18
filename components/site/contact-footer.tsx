"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, CheckCircle2, Clock, Mail, MapPin, Phone, Shield } from "lucide-react";

const HOME_TYPES = [
  "2 BHK Residence",
  "3 BHK Residence",
  "4 BHK Residence",
  "Luxury Villa",
] as const;

const CURRENT_YEAR = 2026;

interface ContactFooterProps {
  selectedSector: string;
  onSectorChange: (sector: string) => void;
  briefMessage: string;
  onBriefMessageChange: (msg: string) => void;
}

export function ContactFooter({
  selectedSector,
  onSectorChange,
  briefMessage,
  onBriefMessageChange,
}: ContactFooterProps) {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const homeType = HOME_TYPES.includes(selectedSector as (typeof HOME_TYPES)[number])
    ? selectedSector
    : HOME_TYPES[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="border-t border-[#e2dacd] bg-[#faf8f4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
                Enquiries &amp; Site Visits
              </span>
              <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
                Schedule a visit with{" "}
                <span className="font-serif italic text-[#5d5448]">Sunflora Group</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#4f483f]">
                Request floor plans, pricing sheets, or book a guided tour of our 2 BHK, 3 BHK, 4
                BHK sample homes and luxury villas.
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#e2dacd] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Experience Center</dt>
                    <dd className="text-[#5c5449]">
                      Sunflora House, Sindhu Bhavan Corporate Enclave
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Sales &amp; Advisory</dt>
                    <dd className="text-[#5c5449]">
                      <a href="tel:+916353475855" className="hover:text-[#11100d]">
                        +91 63534 75855
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Email</dt>
                    <dd className="text-[#5c5449]">
                      <a href="mailto:legal@sunfloragroup.in" className="hover:text-[#11100d]">
                        legal@sunfloragroup.in
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Visiting Hours</dt>
                    <dd className="text-[#5c5449]">Daily, 9:30 AM – 6:30 PM</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-[#e2dacd] bg-[#f2ede4] px-4 py-3.5 text-xs text-[#4f483f]">
              <Shield className="h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
              <span>RERA-Registered Projects · Bank Loan Approved · 10-Year Warranty</span>
            </div>
          </div>

          {/* Right Column: Clean Enquiry Form */}
          <div className="rounded-2xl border border-[#e2dacd] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[320px] flex-col items-start justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11100d] text-[#faf8f4]">
                  <CheckCircle2 className="h-6 w-6 text-[#b6834b]" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#11100d]">
                  Enquiry Received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5c5449]">
                  Thank you, <span className="font-medium text-[#11100d]">{name}</span>. Our team
                  will share the <span className="font-medium text-[#11100d]">{homeType}</span>{" "}
                  floor plans and reach out to{" "}
                  <span className="font-medium text-[#11100d]">{contactInfo}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onBriefMessageChange("");
                  }}
                  className="mt-6 rounded-md border border-[#d6ccbc] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#11100d] uppercase hover:border-[#11100d]"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Patel"
                      className="mt-1.5 w-full rounded-lg border border-[#d9d0c1] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#11100d] placeholder:text-[#968c7f] focus:border-[#11100d] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase"
                    >
                      Phone or Email *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Phone number or email"
                      className="mt-1.5 w-full rounded-lg border border-[#d9d0c1] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#11100d] placeholder:text-[#968c7f] focus:border-[#11100d] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase">
                    Looking For
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {HOME_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          onSectorChange(type);
                        }}
                        className={`rounded-lg border px-3 py-2.5 text-center text-xs font-medium transition-colors ${
                          homeType === type
                            ? "border-[#11100d] bg-[#11100d] text-[#faf8f4]"
                            : "border-[#e2dacd] bg-[#faf8f4] text-[#4f483f] hover:border-[#9a6b38]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase"
                  >
                    Message / Preferred Visit Date
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={briefMessage}
                    onChange={(e) => onBriefMessageChange(e.target.value)}
                    placeholder="Share your preferred configuration, locality, or weekend visit timing..."
                    className="mt-1.5 w-full rounded-lg border border-[#d9d0c1] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#11100d] placeholder:text-[#968c7f] focus:border-[#11100d] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#11100d] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#faf8f4] uppercase transition-colors hover:bg-[#2a261f] sm:w-auto"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#11100d] text-[#f5efe6]">
        <div className="mx-auto max-w-[1320px] px-5 pt-14 pb-10 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {/* Brand Column */}
            <div className="min-w-0">
              <a href="#showcase" className="inline-flex items-center gap-3.5">
                <img
                  src="/logos/sg-mark-white.png"
                  alt="Sunflora Group SG mark"
                  className="h-8 w-auto shrink-0 object-contain"
                />
                <div className="border-l border-white/15 pl-3.5 leading-none">
                  <span className="block text-sm font-semibold tracking-[0.22em] uppercase">
                    Sunflora Group
                  </span>
                  <span className="mt-1 block text-[10px] tracking-[0.14em] text-[#f5efe6]/60 uppercase">
                    2 · 3 · 4 BHK &amp; Villas
                  </span>
                </div>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#f5efe6]/65">
                Designing and building Vastu-aligned 2 BHK, 3 BHK, 4 BHK residences and independent
                stone villas backed by RERA compliance and a 10-year structural warranty.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-[#f5efe6]/80">
                <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1">
                  RERA Registered
                </span>
                <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1">
                  10-Yr Warranty
                </span>
                <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1">
                  Bank Loan Approved
                </span>
              </div>
            </div>

            {/* Homes We Build */}
            <div className="min-w-0">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#b6834b] uppercase">
                Homes &amp; Villas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#f5efe6]/75">
                <li>
                  <a
                    href="#capabilities"
                    onClick={() => onSectorChange("2 BHK Residence")}
                    className="transition-colors hover:text-[#f5efe6]"
                  >
                    2 BHK Residences (1,150–1,380 sq ft)
                  </a>
                </li>
                <li>
                  <a
                    href="#capabilities"
                    onClick={() => onSectorChange("3 BHK Residence")}
                    className="transition-colors hover:text-[#f5efe6]"
                  >
                    3 BHK Family Homes (1,650–2,150 sq ft)
                  </a>
                </li>
                <li>
                  <a
                    href="#capabilities"
                    onClick={() => onSectorChange("4 BHK Residence")}
                    className="transition-colors hover:text-[#f5efe6]"
                  >
                    4 BHK Sky Suites (2,450–3,150 sq ft)
                  </a>
                </li>
                <li>
                  <a
                    href="#capabilities"
                    onClick={() => onSectorChange("Luxury Villa")}
                    className="transition-colors hover:text-[#f5efe6]"
                  >
                    Independent Villas (3,600–6,200+ sq ft)
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Navigation */}
            <div className="min-w-0">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#b6834b] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#f5efe6]/75">
                <li>
                  <a href="#showcase" className="transition-colors hover:text-[#f5efe6]">
                    Villa Showcase
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="transition-colors hover:text-[#f5efe6]">
                    Floor-Plan Gallery
                  </a>
                </li>
                <li>
                  <a href="#projects" className="transition-colors hover:text-[#f5efe6]">
                    Featured Projects
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-[#f5efe6]">
                    Build Quality
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-[#f5efe6]">
                    Reviews &amp; FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Experience Center Contact */}
            <div className="min-w-0">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#b6834b] uppercase">
                Experience Center
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#f5efe6]/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-[#b6834b]" aria-hidden="true" />
                  <span>Sunflora House, Sindhu Bhavan Corporate Enclave</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#b6834b]" aria-hidden="true" />
                  <a href="tel:+916353475855" className="transition-colors hover:text-[#f5efe6]">
                    +91 63534 75855
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#b6834b]" aria-hidden="true" />
                  <a
                    href="mailto:legal@sunfloragroup.in"
                    className="transition-colors hover:text-[#f5efe6]"
                  >
                    legal@sunfloragroup.in
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#b6834b]" aria-hidden="true" />
                  <span>Daily, 9:30 AM – 6:30 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Back to Top Bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#f5efe6]/55 sm:flex-row sm:items-center">
            <p>&copy; {CURRENT_YEAR} Sunflora Group. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <span>M30–M45 Seismic RCC · 5-Layer Waterproofing</span>
              <a
                href="#showcase"
                className="inline-flex items-center gap-1.5 font-medium text-[#f5efe6]/80 transition-colors hover:text-[#f5efe6]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#b6834b]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Shield } from "lucide-react";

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
              <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                Schedule a visit with Sunflora Group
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
                    <dd className="text-[#5c5449]">Sunflora House, 440 Ridgeway Avenue</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Sales &amp; Advisory</dt>
                    <dd className="text-[#5c5449]">+1 (305) 555-0194</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Email</dt>
                    <dd className="text-[#5c5449]">homes@sunfloragroup.com</dd>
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

      <footer className="border-t border-white/10 bg-[#11100d] px-5 py-8 text-[#f5efe6] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">Sunflora Group</span>
            <p className="mt-1 text-xs text-[#f5efe6]/55">
              2 BHK · 3 BHK · 4 BHK Residences &amp; Luxury Villas
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#f5efe6]/65">
            <a href="#capabilities" className="hover:text-[#f5efe6]">
              Residences
            </a>
            <a href="#gallery" className="hover:text-[#f5efe6]">
              Gallery
            </a>
            <a href="#projects" className="hover:text-[#f5efe6]">
              Projects
            </a>
            <a href="#process" className="hover:text-[#f5efe6]">
              Quality
            </a>
            <a href="#contact" className="hover:text-[#f5efe6]">
              Contact
            </a>
            <span className="text-[#f5efe6]/40">&copy; {CURRENT_YEAR} Sunflora Group</span>
          </div>
        </div>
      </footer>
    </>
  );
}

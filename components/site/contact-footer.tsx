"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Shield } from "lucide-react";

const PROJECT_TYPES = [
  "Custom Residence / Villa",
  "Commercial / Office",
  "Hospitality / Resort",
  "Structural & Civil Works",
] as const;

const BUDGET_RANGES = ["$750K – $2M", "$2M – $5M", "$5M – $15M", "$15M+"] as const;
const CURRENT_YEAR = 2026;

export function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[1]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="border-t border-[#e2dacd] bg-[#faf8f4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Studio Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
                Start a Conversation
              </span>
              <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
                Plan your next build with{" "}
                <span className="font-serif italic text-[#5d5448]">Sunflora Group</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#4f483f]">
                Share your site location, architectural drawings, or target timeline. Our senior
                project director responds within one business day with a feasibility review.
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#e2dacd] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Headquarters &amp; Engineering Studio</dt>
                    <dd className="text-[#5c5449]">440 Ridgeway Commerce Park, Suite 300</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Direct Tender Desk</dt>
                    <dd className="text-[#5c5449]">+1 (305) 555-0194</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Project Inquiries</dt>
                    <dd className="text-[#5c5449]">projects@sunfloragroup.com</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#11100d]">Office Hours</dt>
                    <dd className="text-[#5c5449]">Mon – Sat, 8:00 AM – 6:00 PM</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-[#e2dacd] bg-[#f2ede4] px-4 py-3.5 text-xs text-[#4f483f]">
              <Shield className="h-4 w-4 shrink-0 text-[#9a6b38]" aria-hidden="true" />
              <span>
                Licensed &amp; Bonded Class-A General Contractor · ISO 9001 Quality Management
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="rounded-2xl border border-[#e2dacd] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-start justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11100d] text-[#faf8f4]">
                  <CheckCircle2 className="h-6 w-6 text-[#b6834b]" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#11100d]">
                  Project Brief Received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5c5449]">
                  Thank you, <span className="font-medium text-[#11100d]">{name}</span>. Your{" "}
                  <span className="font-medium text-[#11100d]">{projectType}</span> inquiry ({budget})
                  has been logged for review. We will follow up at{" "}
                  <span className="font-medium text-[#11100d]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="mt-6 rounded-md border border-[#d6ccbc] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#11100d] uppercase transition-colors hover:border-[#11100d]"
                >
                  Submit Another Inquiry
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
                      placeholder="Elena Vance"
                      className="mt-1.5 w-full rounded-lg border border-[#d9d0c1] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#11100d] placeholder:text-[#968c7f] focus:border-[#11100d] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@studio.com"
                      className="mt-1.5 w-full rounded-lg border border-[#d9d0c1] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#11100d] placeholder:text-[#968c7f] focus:border-[#11100d] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase">
                    Project Sector
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                          projectType === type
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
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase">
                    Estimated Construction Scope
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {BUDGET_RANGES.map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setBudget(range)}
                        className={`rounded-lg border px-3 py-2 text-center text-xs font-medium transition-colors ${
                          budget === range
                            ? "border-[#9a6b38] bg-[#f2ede4] text-[#11100d] ring-1 ring-[#9a6b38]"
                            : "border-[#e2dacd] bg-[#faf8f4] text-[#4f483f] hover:border-[#9a6b38]"
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold tracking-[0.12em] text-[#5c5449] uppercase"
                  >
                    Site Location &amp; Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Site status, approximate square footage, target start quarter, or architectural stage..."
                    className="mt-1.5 w-full rounded-lg border border-[#d9d0c1] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#11100d] placeholder:text-[#968c7f] focus:border-[#11100d] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#11100d] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#faf8f4] uppercase transition-colors hover:bg-[#2a261f] sm:w-auto"
                >
                  <span>Request Pre-Construction Review</span>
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
              Architectural Construction · Structural Engineering · Turnkey Delivery
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#f5efe6]/65">
            <a href="#showcase" className="hover:text-[#f5efe6]">
              Flagship
            </a>
            <a href="#capabilities" className="hover:text-[#f5efe6]">
              Capabilities
            </a>
            <a href="#projects" className="hover:text-[#f5efe6]">
              Projects
            </a>
            <a href="#process" className="hover:text-[#f5efe6]">
              Process
            </a>
            <span className="text-[#f5efe6]/40">&copy; {CURRENT_YEAR} Sunflora Group</span>
          </div>
        </div>
      </footer>
    </>
  );
}

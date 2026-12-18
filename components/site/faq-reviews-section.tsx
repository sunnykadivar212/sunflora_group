"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rohan & Meera Mehta",
    unit: "3 BHK Homeowner · Sunflora Aurelia",
    quote:
      "We moved in on the exact committed date. Cross-ventilation and balcony space are genuinely practical, and zero dampness even after heavy monsoons.",
  },
  {
    name: "Dr. Kavita Nair",
    unit: "Villa Owner · Sunflora Palms",
    quote:
      "Their engineering team walked us through every concrete cube test and waterproofing check. The stonework and courtyard airflow exceeded expectations.",
  },
  {
    name: "Siddharth Kulkarni",
    unit: "2 BHK Homeowner · Sunflora Meadows",
    quote:
      "Transparent carpet-area paperwork, quick bank loan approval, and responsive handover staff. Felt confident from booking to key handover.",
  },
] as const;

const FAQS = [
  {
    q: "Are all Sunflora Group projects RERA-registered and bank-loan approved?",
    a: "Yes. Every 2 BHK, 3 BHK, 4 BHK, and Villa community is RERA-registered with clear title deeds, approved municipal plans, and home-loan pre-approvals from major nationalized and private banks.",
  },
  {
    q: "How do you calculate Carpet Area vs. Super Built-up Area?",
    a: "All bookings follow strict RERA carpet-area disclosures—stating the exact usable wall-to-wall interior floor area, exclusive balcony area, and common-area loading upfront with zero hidden charges.",
  },
  {
    q: "Can we customize layouts or finishes in 4 BHK suites and Villas?",
    a: "Yes. Early-stage buyers in our 4 BHK residences and independent Villas can personalize non-structural internal partitions, flooring palettes, kitchen layouts, and smart-home or solar provisions.",
  },
  {
    q: "What does the 10-year structural & waterproofing warranty cover?",
    a: "It covers the RCC structural frame, columns, slabs, and 5-layer terrace/wet-area waterproofing systems—backed by a dedicated 12-month defect-liability service desk post possession.",
  },
  {
    q: "How do I schedule a sample flat or villa site visit?",
    a: "Use the enquiry form below or call our Experience Center directly. Guided tours are available daily from 9:30 AM to 6:30 PM, including weekends.",
  },
] as const;

export function FaqReviewsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#e2dacd] bg-[#f2ede4] px-5 py-16 text-[#11100d] sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
        {/* Left Column: Resident Stories */}
        <div className="lg:col-span-5">
          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
            Homeowner Voices
          </span>
          <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl">
            Trusted by{" "}
            <span className="font-serif italic text-[#5d5448]">families across communities</span>
          </h2>

          <div className="mt-7 space-y-4">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-xl border border-[#dfd7c9] bg-[#faf8f4] p-5"
              >
                <div className="flex items-center justify-between">
                  <Quote className="h-4 w-4 text-[#9a6b38]" aria-hidden="true" />
                  <div className="flex items-center gap-0.5 text-[#b6834b]" aria-label="5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3f3932]">{item.quote}</p>
                <footer className="mt-3 border-t border-[#ebe4d8] pt-2.5">
                  <div className="text-xs font-semibold text-[#11100d]">{item.name}</div>
                  <div className="text-[11px] text-[#6a6054]">{item.unit}</div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>

        {/* Right Column: Clean Collapsible Buyer FAQ */}
        <div className="lg:col-span-7">
          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9a6b38] uppercase">
            Homebuyer FAQ
          </span>
          <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] sm:text-4xl">
            Common questions{" "}
            <span className="font-serif italic text-[#5d5448]">before you book</span>
          </h2>

          <div className="mt-7 divide-y divide-[#dfd7c9] rounded-2xl border border-[#dfd7c9] bg-[#faf8f4] px-6">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-1 text-left"
                  >
                    <span className="text-sm font-semibold text-[#11100d] sm:text-[15px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9a6b38] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2.5 pr-6 text-sm leading-relaxed text-[#5c5449]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

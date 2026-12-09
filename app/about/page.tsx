import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CERTIFICATIONS,
  COMPANY,
  STATS,
  TEAM_MEMBERS,
} from "@/lib/site-config";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRightIcon, ShieldIcon } from "@/components/Icons";
import { ParallaxContainer } from "@/components/ParallaxContainer";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { HeroMotion } from "@/components/HeroMotion";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${COMPANY.name}'s leadership team, structural standards, RERA compliance, and track record building 2BHK, 3BHK, 4BHK apartments and villas across ${COMPANY.serviceArea}.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-blueprint-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <HeroMotion className="lg:col-span-6">
            <span
              data-hero-item
              className="inline-block px-3 py-1 rounded-full bg-safety-500/15 border border-safety-500/40 text-safety-400 text-xs font-bold uppercase tracking-widest mb-4"
            >
              About {COMPANY.name}
            </span>
            <h1
              data-hero-item
              className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[1.0]"
            >
              Built on Structural Integrity &amp;{" "}
              <span className="text-safety-400">Accountability</span>
            </h1>
            <p
              data-hero-item
              className="mt-5 text-steel-300 text-base sm:text-lg leading-relaxed"
            >
              Founded in {COMPANY.foundedYear} in {COMPANY.cityState}, we set
              out to solve homebuilding&apos;s biggest frustration: delayed
              handovers and hidden costs. Today, our architects, structural
              engineers, and site leads craft 2BHK, 3BHK, and 4BHK apartments
              and luxury villas with uncompromising quality.
            </p>
            <div data-hero-item className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-lg font-bold uppercase tracking-wider transition-colors"
              >
                <span>See Our Work</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-display text-lg font-bold uppercase tracking-wider transition-colors"
              >
                <span>Meet With Our Team</span>
              </Link>
            </div>
          </HeroMotion>

          <div className="lg:col-span-6">
            <ParallaxContainer
              speed={24}
              className="relative aspect-[16/10] rounded-2xl border border-white/15 shadow-2xl"
            >
              <Image
                src="/images/villa-luxury.jpg"
                alt={`Contemporary luxury villa built by ${COMPANY.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ParallaxContainer>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-charcoal-900 text-white py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="pl-4 border-l-2 border-safety-500"
            >
              <div className="font-display text-4xl font-extrabold text-safety-400">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="font-display text-lg font-bold uppercase mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Story, Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Reveal>
              <div className="h-full rounded-2xl bg-concrete-50 border border-concrete-200 p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
                  Our Story
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-charcoal-950">
                  From Structural Engineering to Thoughtful Homes
                </h2>
                <p className="mt-4 text-sm sm:text-base text-steel-600 leading-relaxed">
                  What began as a structural concrete and civil engineering
                  practice in {COMPANY.cityState} grew into a dedicated
                  residential developer building 2BHK, 3BHK &amp; 4BHK
                  apartments and gated villas from concept through key handover.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="h-full rounded-2xl bg-charcoal-950 text-white p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-safety-400">
                  Our Mission
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase">
                  Zero-Surprise Construction
                </h2>
                <p className="mt-4 text-sm sm:text-base text-steel-300 leading-relaxed">
                  To craft enduring 2BHK, 3BHK, and 4BHK apartments and private
                  villas through transparent cost sheets, lab-tested materials,
                  and punctual possession dates.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="h-full rounded-2xl bg-concrete-50 border border-concrete-200 p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
                  Our Vision
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-charcoal-950">
                  Setting the Benchmark in {COMPANY.cityState}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-steel-600 leading-relaxed">
                  To be the region&apos;s most trusted construction partner—known
                  for structures that stand stronger, perform more efficiently,
                  and finish on the date promised.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-blueprint-light border-y border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Leadership"
            title="Engineers & Builders Leading Every Site"
            description="Your project is guided by credentialed engineers, PMP project managers, and master superintendents."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delayMs={idx * 70}>
                <div className="h-full rounded-2xl bg-white border border-concrete-200 p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-12 h-12 rounded-xl bg-charcoal-950 text-safety-400 font-display text-xl font-bold flex items-center justify-center">
                        {member.name
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-concrete-100 text-charcoal-800 text-xs font-bold">
                        {member.experience}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-charcoal-950">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-safety-600 mt-1">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm text-steel-600 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-concrete-200 text-xs font-semibold text-charcoal-800">
                    {member.credentials}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Licenses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Compliance & Trust"
            title="Certifications, Licenses & Insurance"
            description="Every residential tower and villa enclave meets RERA standards, seismic codes, and our 42-point quality checklist."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.title} delayMs={idx * 60}>
                <div className="h-full rounded-2xl bg-charcoal-950 text-white p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded bg-safety-500 text-charcoal-950 font-display text-xs font-bold uppercase tracking-widest">
                      {cert.code}
                    </span>
                    <ShieldIcon className="w-5 h-5 text-safety-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-steel-300 leading-relaxed">
                    {cert.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

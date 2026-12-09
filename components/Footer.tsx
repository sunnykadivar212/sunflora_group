import Link from "next/link";
import { COMPANY, SERVICES } from "@/lib/site-config";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-charcoal-950 text-steel-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <span className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                {COMPANY.name}
              </span>
              <p className="text-xs uppercase tracking-[0.2em] text-safety-400 mt-1">
                {COMPANY.cityState}
              </p>
            </div>
            <p className="text-sm text-steel-300 leading-relaxed">
              Trusted residential builder crafting sunlit 2BHK, 3BHK, and 4BHK
              apartments alongside gated and custom luxury villas across{" "}
              {COMPANY.serviceArea}.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white">
              <ShieldIcon className="w-4 h-4 text-safety-400 shrink-0" />
              <span>RERA Registered • {COMPANY.licenseNumber}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-safety-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-safety-400 transition-colors"
                >
                  About Us & Credentials
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-safety-400 transition-colors"
                >
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/process"
                  className="hover:text-safety-400 transition-colors"
                >
                  Our 5-Step Process
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#quote-form"
                  className="hover:text-safety-400 transition-colors"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="hover:text-safety-400 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Contact & Office
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-safety-500 mt-0.5 shrink-0" />
                <span>{COMPANY.streetAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="w-4 h-4 text-safety-500 shrink-0" />
                <a
                  href={COMPANY.phoneHref}
                  className="text-white font-semibold hover:text-safety-400 transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-safety-500 shrink-0" />
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-safety-400 transition-colors"
                >
                  Message on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="w-4 h-4 text-safety-500 mt-0.5 shrink-0" />
                <div className="space-y-0.5 text-xs text-steel-400">
                  {COMPANY.workingHours.map((item) => (
                    <p key={item.days}>
                      <span className="text-steel-300 font-medium">
                        {item.days}:
                      </span>{" "}
                      {item.hours}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
          </div>
        </Reveal>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-steel-400">
          <p>
            © {year} {COMPANY.legalName}. All rights reserved.
          </p>
          <p>{COMPANY.insuranceCoverage}</p>
        </div>
      </div>
    </footer>
  );
}

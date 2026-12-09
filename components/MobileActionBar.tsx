"use client";

import Link from "next/link";
import { COMPANY } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

/**
 * Floating bottom WhatsApp + Call + Quote bar visible on mobile viewports
 * so visitors can contact the company in one tap from any page.
 */
export function MobileActionBar() {
  return (
    <div
      aria-label="Quick mobile contact bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-charcoal-950/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 shadow-2xl"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={COMPANY.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#25D366] text-charcoal-950 font-semibold text-xs"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href={COMPANY.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-charcoal-800 border border-white/15 text-white font-semibold text-xs"
        >
          <PhoneIcon className="w-4 h-4 text-safety-500 shrink-0" />
          <span>Call Now</span>
        </a>
        <Link
          href="/contact#quote-form"
          className="inline-flex items-center justify-center py-2.5 px-2 rounded-xl bg-safety-500 text-charcoal-950 font-display font-bold uppercase tracking-wider text-xs"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}

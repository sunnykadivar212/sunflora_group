"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COMPANY } from "@/lib/site-config";
import { ArrowRightIcon, PhoneIcon } from "@/components/Icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal-950/90 backdrop-blur-2xl shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)] border-b border-safety-500/20"
          : "bg-charcoal-950/95 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-safety-400 to-safety-500 text-charcoal-950 flex items-center justify-center shadow-md group-hover:brightness-105 transition-all shrink-0">
              {/* Geometric architectural gable & pillar mark */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M4 20V8l8-4 8 4v12" />
                <path d="M4 14h16" />
                <path d="M12 4v16" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="block font-display text-xl sm:text-2xl font-bold tracking-wide uppercase text-white whitespace-nowrap">
                {COMPANY.name}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-safety-400/85 whitespace-nowrap">
                {COMPANY.cityState} • Est. {COMPANY.foundedYear}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/10 px-2 py-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-sm font-semibold tracking-wide whitespace-nowrap transition-all ${
                    active
                      ? "text-charcoal-950 bg-safety-400 shadow-sm"
                      : "text-steel-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 text-sm font-semibold text-steel-200 hover:text-safety-400 whitespace-nowrap transition-colors"
            >
              <PhoneIcon className="w-4 h-4 text-safety-400 shrink-0" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <Link
              href="/contact#quote-form"
              className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-base font-bold uppercase tracking-wider shadow-[0_8px_20px_-6px_rgba(212,168,67,0.45)] whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Book Site Visit</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-charcoal-900 border-t border-white/10 px-4 py-5 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  active
                    ? "bg-safety-500 text-charcoal-950"
                    : "text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              href="/contact#quote-form"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-safety-500 text-charcoal-950 font-display text-lg font-bold uppercase tracking-wider"
            >
              <span>Book Site Visit</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 text-white font-semibold text-sm"
            >
              <PhoneIcon className="w-4 h-4 text-safety-500" />
              <span>Call {COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

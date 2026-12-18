"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { id: "capabilities", label: "Residences", href: "#capabilities" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "process", label: "Quality", href: "#process" },
  { id: "faq", label: "FAQ", href: "#faq" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 40);
      setProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.6] },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 text-[#f5efe6] transition-colors duration-300",
        scrolled ? "bg-[#11100d]/95 backdrop-blur-md" : "bg-[#11100d]/65 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#showcase"
          className="group flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe6]"
        >
          <img
            src="/logos/sg-mark-white.png"
            alt="Sunflora Group SG mark"
            className="h-7 w-auto shrink-0 object-contain transition-opacity group-hover:opacity-85"
          />
          <div className="border-l border-white/15 pl-3 leading-none">
            <span className="block text-[13px] font-semibold tracking-[0.22em] uppercase">
              Sunflora Group
            </span>
            <span className="mt-0.5 block text-[10px] tracking-[0.14em] text-[#f5efe6]/60 uppercase">
              2 · 3 · 4 BHK &amp; Villas
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[12px] font-medium tracking-[0.12em] uppercase transition-colors",
                  active ? "text-[#f5efe6]" : "text-[#f5efe6]/70 hover:text-[#f5efe6]",
                )}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#b6834b]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="tel:+916353475855"
            className="hidden items-center gap-1.5 text-xs font-medium text-[#f5efe6]/75 transition-colors hover:text-[#f5efe6] lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#b6834b]" aria-hidden="true" />
            <span>+91 63534 75855</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#f5efe6] px-4 py-2 text-[11px] font-semibold tracking-[0.1em] text-[#11100d] uppercase transition-colors hover:bg-white"
          >
            <span>Book Site Visit</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#f5efe6]/20 text-[#f5efe6] md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Subtle Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-white/5" aria-hidden="true">
        <div
          className="h-full bg-[#b6834b] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#11100d] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 pb-2.5 text-sm font-medium tracking-[0.12em] text-[#f5efe6]/85 uppercase"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#f5efe6] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#11100d] uppercase"
            >
              <span>Book Site Visit</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

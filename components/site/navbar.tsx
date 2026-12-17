"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Flagship", href: "#showcase" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#11100d]/90 text-[#f5efe6] backdrop-blur-md"
          : "border-b border-black/5 bg-[#11100d]/55 text-[#f5efe6] backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#showcase"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe6]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#f5efe6]/25 bg-[#f5efe6]/10 transition-colors group-hover:border-[#b6834b]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="text-[#f5efe6]"
            >
              <path d="M2 14V5L8 2L14 5V14H10V9H6V14H2Z" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block text-[13px] font-semibold tracking-[0.2em] uppercase">
              Sunflora Group
            </span>
            <span className="mt-0.5 block text-[10px] tracking-[0.16em] text-[#f5efe6]/60 uppercase">
              Architecture &amp; Build
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] font-medium tracking-[0.14em] text-[#f5efe6]/75 uppercase transition-colors hover:text-[#f5efe6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#projects"
            className="rounded-md border border-[#f5efe6]/20 px-3.5 py-2 text-[12px] font-medium tracking-[0.08em] text-[#f5efe6]/85 uppercase transition-colors hover:border-[#f5efe6]/50 hover:text-[#f5efe6]"
          >
            Portfolio
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#f5efe6] px-4 py-2 text-[12px] font-semibold tracking-[0.08em] text-[#11100d] uppercase transition-transform hover:translate-y-[-1px] hover:bg-white"
          >
            <span>Request Quote</span>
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

      {open && (
        <div className="border-t border-white/10 bg-[#11100d] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 pb-2.5 text-sm font-medium tracking-[0.14em] text-[#f5efe6]/85 uppercase"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#f5efe6] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#11100d] uppercase"
            >
              <span>Request Project Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

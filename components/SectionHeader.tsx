"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap-setup";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
}: SectionHeaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const items = root.querySelectorAll("[data-header-item]");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            ease: "expo.out",
            transformOrigin: "left center",
          }
        );
      }

      if (items.length > 0) {
        tl.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.88,
            stagger: 0.09,
            ease: "expo.out",
            clearProps: "transform",
          },
          "-=0.45"
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const alignClasses =
    align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-2xl";

  return (
    <div ref={rootRef} className={alignClasses}>
      <div
        data-header-item
        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
          dark ? "text-safety-400" : "text-safety-600"
        }`}
      >
        <span
          ref={lineRef}
          className="w-6 h-0.5 bg-safety-500 inline-block origin-left"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        data-header-item
        className={`mt-3 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[1.05] ${
          dark ? "text-white" : "text-charcoal-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          data-header-item
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? "text-steel-300" : "text-steel-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

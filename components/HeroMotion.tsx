"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap-setup";

interface HeroMotionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Choreographs smooth architectural entrance for hero elements marked with
 * [data-hero-item], or direct children when none are marked.
 */
export function HeroMotion({ children, className = "" }: HeroMotionProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const marked = container.querySelectorAll("[data-hero-item]");
    const targets = marked.length > 0 ? marked : container.children;
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

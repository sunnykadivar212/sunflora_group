"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap-setup";

export type RevealVariant = "up" | "left" | "right" | "scale" | "clip" | "fade";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  duration?: number;
  variant?: RevealVariant;
}

/**
 * GSAP ScrollTrigger-powered reveal wrapper.
 * Supports directional, scale, fade, and architectural clip-path entrances,
 * with automatic reduced-motion handling.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  duration = 0.92,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();

    const fromVars: gsap.TweenVars =
      variant === "left"
        ? { x: -32, opacity: 0 }
        : variant === "right"
          ? { x: 32, opacity: 0 }
          : variant === "scale"
            ? { scale: 0.96, y: 26, opacity: 0 }
            : variant === "clip"
              ? { clipPath: "inset(0 0 18% 0)", y: 28, opacity: 0 }
              : variant === "fade"
                ? { opacity: 0, y: 14 }
                : { y: 32, opacity: 0 };

    const toVars: gsap.TweenVars =
      variant === "clip"
        ? {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            opacity: 1,
            duration,
            delay: delayMs / 1000,
            ease: "expo.out",
            clearProps: "transform,clipPath",
          }
        : {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration,
            delay: delayMs / 1000,
            ease: "expo.out",
            clearProps: "transform",
          };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        ...toVars,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delayMs, duration, variant]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

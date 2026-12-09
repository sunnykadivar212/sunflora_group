"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap-setup";

interface ParallaxContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum vertical travel in pixels across scroll range */
  speed?: number;
}

/**
 * GSAP ScrollTrigger scrubbed parallax wrapper for hero and feature photography.
 * Smoothly interpolates vertical depth with damped scrubbing and respects reduced motion.
 */
export function ParallaxContainer({
  children,
  className = "",
  speed = 36,
}: ParallaxContainerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -speed, scale: 1.1 },
        {
          y: speed,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.0,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className="w-full h-full will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.08)" }}
      >
        {children}
      </div>
    </div>
  );
}

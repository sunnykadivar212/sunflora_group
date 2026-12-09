"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { COMPANY } from "@/lib/site-config";
import { ArrowRightIcon, CheckCircleIcon, ShieldIcon } from "@/components/Icons";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/gsap-setup";

const TOTAL_FRAMES = 120;

const getFrameSrc = (index: number) =>
  `/images/hero-frames/frame-${String(index + 1).padStart(3, "0")}.jpg`;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  if (!img.complete || img.naturalWidth === 0) return;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;
  // Slight overscan ensures edge-to-edge bleed with zero corner artifacts
  const overscan = 1.045;

  let drawW = width;
  let drawH = height;
  if (canvasRatio > imgRatio) {
    drawW = width * overscan;
    drawH = (width / imgRatio) * overscan;
  } else {
    drawH = height * overscan;
    drawW = height * imgRatio * overscan;
  }

  const x = (width - drawW) / 2;
  const y = (height - drawH) / 2;

  ctx.drawImage(img, x, y, drawW, drawH);
}

function findNearestLoadedFrame(
  images: HTMLImageElement[],
  targetIdx: number
): HTMLImageElement | null {
  const exact = images[targetIdx];
  if (exact && exact.complete && exact.naturalWidth > 0) return exact;

  for (let offset = 1; offset < images.length; offset++) {
    const prev = images[targetIdx - offset];
    if (prev && prev.complete && prev.naturalWidth > 0) return prev;
    const next = images[targetIdx + offset];
    if (next && next.complete && next.naturalWidth > 0) return next;
  }

  return null;
}

function drawBlueprintReticle(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number
) {
  // Subtle architectural drafting lines that pulse softly during frame transitions
  const segmentProgress = (progress * 4) % 1;
  const transitionPulse = Math.sin(segmentProgress * Math.PI);
  const opacity = 0.08 + transitionPulse * 0.14;

  ctx.save();
  ctx.strokeStyle = `rgba(232, 196, 104, ${opacity.toFixed(3)})`;
  ctx.lineWidth = 1;

  // Vertical framing guides
  const xLeft = width * 0.08;
  const xRight = width * 0.92;
  ctx.beginPath();
  ctx.moveTo(xLeft, height * 0.12);
  ctx.lineTo(xLeft, height * 0.88);
  ctx.moveTo(xRight, height * 0.12);
  ctx.lineTo(xRight, height * 0.88);
  ctx.stroke();

  // Horizontal golden-ratio guide
  const yGuide = height * (0.22 + progress * 0.56);
  ctx.beginPath();
  ctx.moveTo(xLeft - 12, yGuide);
  ctx.lineTo(xLeft + 24, yGuide);
  ctx.moveTo(xRight - 24, yGuide);
  ctx.lineTo(xRight + 12, yGuide);
  ctx.stroke();

  ctx.restore();
}

export function HeroFrameSequence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let disposed = false;
    const loadedImages = new Array<HTMLImageElement>(TOTAL_FRAMES);
    imagesRef.current = loadedImages;

    const getFrameIdx = (progress: number) =>
      Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(Math.max(0, Math.min(1, progress)) * (TOTAL_FRAMES - 1)))
      );

    // Preload frame 0 + coarse keyframes first, then remaining frames for smooth scrubbing
    const loadOrder: number[] = [0];
    for (let i = 6; i < TOTAL_FRAMES; i += 6) loadOrder.push(i);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (i % 6 !== 0) loadOrder.push(i);
    }

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = section.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(progressRef.current);
    };

    const renderFrame = (progress: number) => {
      if (disposed) return;
      const rect = section.getBoundingClientRect();
      const w = rect.width || window.innerWidth;
      const h = rect.height || window.innerHeight;
      if (w <= 0 || h <= 0) return;

      ctx2d.clearRect(0, 0, w, h);

      const frameIdx = getFrameIdx(progress);
      const frameImg = findNearestLoadedFrame(imagesRef.current, frameIdx);
      if (frameImg) {
        drawCoverFrame(ctx2d, frameImg, w, h);
      }

      drawBlueprintReticle(ctx2d, w, h, progress);
    };

    for (const idx of loadOrder) {
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        const activeIdx = getFrameIdx(progressRef.current);
        if (idx === 0 || Math.abs(idx - activeIdx) <= 6) {
          renderFrame(progressRef.current);
        }
      };
      img.src = getFrameSrc(idx);
      loadedImages[idx] = img;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    if (prefersReducedMotion()) {
      return () => {
        disposed = true;
        window.removeEventListener("resize", resizeCanvas);
        loadedImages.forEach((img) => {
          if (img) img.onload = null;
        });
      };
    }

    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    // Entrance choreography for hero typography
    const heroItems = section.querySelectorAll("[data-hero-item]");
    const gsapCtx = gsap.context(() => {
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: "expo.out",
            clearProps: "transform",
          }
        );
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 72px",
            end: "+=190%",
            scrub: 0.85,
          },
        });
      }

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: 12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72px",
            end: "+=25%",
            scrub: true,
          },
        });
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 72px",
        end: "+=190%",
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;
          renderFrame(p);
        },
      });
    }, section);

    return () => {
      disposed = true;
      window.removeEventListener("resize", resizeCanvas);
      loadedImages.forEach((img) => {
        if (img) img.onload = null;
      });
      gsapCtx.revert();
    };
  }, []);

  return (
    <div>
      <section
        ref={sectionRef}
        className="relative h-[calc(100svh-4.5rem)] min-h-[580px] max-h-[920px] flex items-center bg-charcoal-950 text-white overflow-hidden"
      >
      {/* Fallback poster before canvas initializes */}
      <img
        src="/images/hero-frames/frame-001.jpg"
        alt={`Sunlit 2BHK, 3BHK, 4BHK apartments and luxury villas built by ${COMPANY.name}`}
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.045] pointer-events-none"
      />

      {/* High-DPI Frame Sequence Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Architectural Vignette + Contrast Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-charcoal-950/92 via-charcoal-950/68 to-charcoal-950/28 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(212,168,67,0.12),transparent_55%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal-950/95 via-charcoal-950/40 to-transparent pointer-events-none"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 flex flex-col justify-center h-full">
        <div ref={contentRef} className="max-w-3xl will-change-transform">
          <div
            data-hero-item
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-charcoal-950/75 border border-safety-500/45 text-safety-400 text-xs font-bold uppercase tracking-[0.18em] mb-6 backdrop-blur-md"
          >
            <ShieldIcon className="w-4 h-4 text-safety-500 shrink-0" />
            <span>
              2BHK, 3BHK &amp; 4BHK Apartments • Luxury Villas • Est.{" "}
              {COMPANY.foundedYear}
            </span>
          </div>

          <h1
            data-hero-item
            className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] font-extrabold uppercase tracking-tight leading-[0.95] text-white"
          >
            Crafted Apartments &amp;{" "}
            <span className="text-safety-400">Signature Villas</span>
          </h1>

          <p
            data-hero-item
            className="mt-5 text-base sm:text-xl text-steel-200 max-w-2xl leading-relaxed"
          >
            {COMPANY.name} builds sunlit 2BHK, 3BHK, and 4BHK residential
            apartments alongside independent and gated-community villas across{" "}
            {COMPANY.serviceArea}—with transparent pricing, RERA compliance, and
            on-time key handover.
          </p>

          <div
            data-hero-item
            className="mt-8 flex flex-col sm:flex-row gap-3.5"
          >
            <Link
              href="/contact#quote-form"
              className="btn-sheen inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-safety-500 hover:bg-safety-400 text-charcoal-950 font-display text-xl font-bold uppercase tracking-wider shadow-[0_12px_32px_-8px_rgba(212,168,67,0.5)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Book a Site Visit</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 hover:border-safety-400/60 text-white font-display text-xl font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-300"
            >
              <span>Explore Floor Plans</span>
            </Link>
          </div>

          {/* 3-point trust strip */}
          <div
            data-hero-item
            className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs sm:text-sm text-steel-200"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircleIcon className="w-4 h-4 text-safety-500 shrink-0" />
              <span>2BHK, 3BHK &amp; 4BHK Floor Plans</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircleIcon className="w-4 h-4 text-safety-500 shrink-0" />
              <span>Gated &amp; Custom-Built Villas</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircleIcon className="w-4 h-4 text-safety-500 shrink-0" />
              <span>10-Year Structural Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimalist Architectural Scroll Cue */}
      <div
        ref={scrollCueRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-safety-300/90">
          Scroll to Enter
        </span>
        <span className="w-px h-7 bg-white/20 overflow-hidden relative">
          <span className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-safety-400 to-transparent animate-scroll-line" />
        </span>
      </div>
      </section>
    </div>
  );
}

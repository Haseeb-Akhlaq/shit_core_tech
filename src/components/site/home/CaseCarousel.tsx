"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState, type CSSProperties } from "react";

import { BOOK_INTRO_HREF, caseCta, type CaseStudy } from "@/content/home";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;
const GAP = "2rem";

// Deep-to-bright gradient built from the theme's primary color.
const slideBackground: CSSProperties = {
  background:
    "radial-gradient(120% 70% at 50% 0%, var(--primary) 0%, oklch(0.36 0.1 38) 45%, oklch(0.17 0.03 40) 100%)",
};

/**
 * The slide list is rendered twice (2n slides) and every slide is positioned by
 * its offset from the active one. When a slide wraps from one end to the other
 * it jumps while off-screen with its transition disabled, which makes the loop
 * seamless in both directions without cloning DOM on every move.
 */
export function CaseCarousel({ items }: { items: CaseStudy[] }) {
  const n = items.length;
  const slides = [...items, ...items];
  const total = slides.length;

  const [pos, setPos] = useState({ active: 0, prev: 0 });
  const [paused, setPaused] = useState(false);

  const wrap = useCallback(
    (d: number) => {
      let x = ((d % total) + total) % total;
      if (x > total / 2) x -= total;
      return x;
    },
    [total],
  );

  const go = useCallback(
    (delta: number) =>
      setPos((p) => ({ prev: p.active, active: (p.active + delta + total) % total })),
    [total],
  );

  const goToDot = (dot: number) =>
    setPos((p) => {
      // Two slides share each dot; pick whichever is closer so we never sweep across.
      const a = dot;
      const b = dot + n;
      const target = Math.abs(wrap(a - p.active)) <= Math.abs(wrap(b - p.active)) ? a : b;
      return { prev: p.active, active: target };
    });

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [paused, go, pos.active]);

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Case studies"
    >
      <div className="grid">
        {slides.map((slide, i) => {
          const offset = wrap(i - pos.active);
          const prevOffset = wrap(i - pos.prev);
          const animate = Math.abs(offset - prevOffset) <= 1;
          const isActive = offset === 0;

          return (
            <article
              key={i}
              aria-hidden={!isActive}
              inert={!isActive}
              aria-roledescription="slide"
              aria-label={`${(i % n) + 1} of ${n}`}
              className={cn(
                "relative col-start-1 row-start-1 w-[min(66rem,calc(100vw-2rem))] justify-self-center overflow-hidden rounded-lg text-primary-foreground",
                animate && "transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
              )}
              style={{
                ...slideBackground,
                transform: `translateX(calc(${offset} * (100% + ${GAP})))`,
              }}
            >
              <div className="px-6 pt-14 text-center sm:pt-16">
                <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary-foreground/75">
                  {slide.tag}
                </p>
                <h3 className="mt-6 text-3xl font-medium leading-tight sm:text-[2.6rem]">
                  {slide.titleLines[0]}
                  <br />
                  {slide.titleLines[1]}
                </h3>
                <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-primary-foreground/75">
                  {slide.copyLines[0]} <br className="hidden sm:block" />
                  {slide.copyLines[1]}
                </p>
              </div>

              {/* Image strip: drifts continuously, only while its slide is centered. */}
              <div className="relative mt-12 h-56 overflow-hidden sm:h-[17rem]">
                <div
                  className={cn(
                    "flex h-full w-max animate-marquee [--marquee-duration:45s]",
                    !isActive && "[animation-play-state:paused]",
                  )}
                >
                  {[0, 1].map((copy) => (
                    <div key={copy} className="flex h-full shrink-0 gap-2.5 pr-2.5">
                      {[...slide.images, ...slide.images].map((img, k) => (
                        <Image
                          key={k}
                          src={img.src}
                          alt={copy === 0 && k < slide.images.length ? img.alt : ""}
                          sizes="360px"
                          className="h-full w-auto shrink-0 rounded-sm object-cover"
                        />
                      ))}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => go(-1)}
                  aria-label="Previous case study"
                  className={cn(
                    "absolute left-0 top-6 grid size-7 place-items-center bg-background/60 text-foreground backdrop-blur transition-[background-color,opacity] duration-500 hover:bg-background",
                    !isActive && "opacity-0",
                  )}
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next case study"
                  className={cn(
                    "absolute right-0 top-6 grid size-7 place-items-center bg-background/60 text-foreground backdrop-blur transition-[background-color,opacity] duration-500 hover:bg-background",
                    !isActive && "opacity-0",
                  )}
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center gap-4 px-6 py-12 sm:flex-row sm:gap-6">
                <p className="text-base">{caseCta}</p>
                <a
                  href={BOOK_INTRO_HREF}
                  className="rounded-md border border-primary-foreground/20 bg-primary px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/85"
                >
                  Book an Intro
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-sm bg-muted px-2 py-1.5">
          {items.map((item, d) => (
            <button
              key={item.tag}
              onClick={() => goToDot(d)}
              aria-label={`Show case study ${d + 1}`}
              aria-current={pos.active % n === d}
              className={cn(
                "size-1.5 rounded-full transition-colors",
                pos.active % n === d
                  ? "bg-foreground/60"
                  : "bg-foreground/20 hover:bg-foreground/40",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

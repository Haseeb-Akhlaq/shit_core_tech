/* eslint-disable @next/next/no-img-element --
   Static SVG logos gain nothing from next/image (SVGs are never optimized)
   and the grayscale/color hover filter needs a plain element to act on. */
import { type ReactNode } from "react";

// Real vector artwork lives in /public/logos. Brands without a distributable
// vector asset (Qwilr, CloseBot) render as wordmarks in their brand color —
// swap in an <img> when official artwork is available.
const items: { name: string; node: ReactNode }[] = [
  {
    name: "Qwilr",
    node: <span className="text-[21px] font-bold tracking-tight text-[#2e5bff]">Qwilr</span>,
  },
  {
    name: "Aircall",
    node: (
      <span className="flex items-center gap-2">
        <img src="/logos/aircall-icon.svg" alt="" className="h-6 w-6" />
        <span className="text-[21px] font-bold tracking-tight text-[#00243d]">aircall</span>
      </span>
    ),
  },
  {
    name: "HubSpot",
    node: <img src="/logos/hubspot.svg" alt="HubSpot" className="h-7 w-auto" />,
  },
  {
    name: "Glean",
    node: <img src="/logos/glean.svg" alt="Glean" className="h-7 w-auto" />,
  },
  {
    name: "Claude",
    node: <img src="/logos/claude.svg" alt="Claude" className="h-6 w-auto" />,
  },
  {
    name: "CloseBot",
    node: (
      <span className="text-lg font-bold uppercase tracking-[0.18em] text-[#be195d]">Closebot</span>
    ),
  },
];

export function LogoMarquee() {
  return (
    <div className="group/strip relative overflow-hidden bg-muted/60 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      {/* Two identical copies + translateX(-50%) = seamless loop. Hovering the
          strip pauses it so individual logos can be inspected. */}
      <div className="flex w-max animate-marquee will-change-transform [--marquee-duration:40s] group-hover/strip:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {items.map((item) => (
              <div
                key={item.name}
                className="flex h-24 w-48 shrink-0 items-center justify-center sm:w-56"
              >
                <div className="transition-transform duration-300 hover:scale-105">{item.node}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

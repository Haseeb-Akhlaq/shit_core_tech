"use client";

import { ChartScatter, Globe, Handshake, Waypoints } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { heroStats, type StatCard, type StatIcon } from "@/content/home";
import { cn } from "@/lib/utils";

const icons: Record<StatIcon, typeof Globe> = {
  scatter: ChartScatter,
  network: Waypoints,
  globe: Globe,
  handshake: Handshake,
};

type Placement = {
  className: string;
  tilt: number;
  /** Entrance delay after page load (ms). */
  delay: number;
  /** When this card first swaps its stat (ms) — staggered so cards don't flip in unison. */
  swapAt: number;
  floatDuration: number;
};

const leftPlacements: Placement[] = [
  { className: "left-0 top-[14.5rem]", tilt: 4, delay: 1100, swapAt: 4200, floatDuration: 7 },
  { className: "left-2 top-[22rem]", tilt: -4, delay: 1250, swapAt: 6400, floatDuration: 8.5 },
];
const rightPlacements: Placement[] = [
  { className: "right-0 top-[15.5rem]", tilt: -4, delay: 1175, swapAt: 5300, floatDuration: 8 },
  { className: "right-2 top-[25.5rem]", tilt: 4, delay: 1325, swapAt: 7500, floatDuration: 7.5 },
];

const SWAP_EVERY = 6000;

function FloatingStat({ card, placement }: { card: StatCard; placement: Placement }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      setActive((v) => 1 - v);
      interval = window.setInterval(() => setActive((v) => 1 - v), SWAP_EVERY);
    }, placement.swapAt);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [placement.swapAt]);

  const Icon = icons[card.icon];

  return (
    <div
      className={cn("absolute animate-blur-in", placement.className)}
      style={{ "--delay": `${placement.delay}ms` } as CSSProperties}
    >
      <div
        className="animate-float drop-shadow-[0_14px_22px_oklch(0.4_0.05_50/0.14)]"
        style={
          {
            "--tilt": `${placement.tilt}deg`,
            "--float-duration": `${placement.floatDuration}s`,
          } as CSSProperties
        }
      >
        {/* Outer layer is the 1px border; inner layer is the card face. Both share
            the chamfered top-right corner. */}
        <div className="chamfer rounded-[5px] bg-border p-px [--chamfer:14.5px]">
          <div className="chamfer flex items-center gap-[13px] rounded-[4px] bg-card/95 py-[13px] pl-4 pr-[22px] [--chamfer:14px]">
            <Icon className="size-4 shrink-0 text-primary" strokeWidth={1.75} />
            <div className="relative h-[37px] w-[9.2rem]">
              {card.stats.map((stat, i) => (
                <div
                  key={stat.value}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 transition-[opacity,transform,filter] duration-700 ease-out",
                    i === active
                      ? "translate-y-0 opacity-100 blur-[0px]"
                      : "translate-y-1.5 opacity-0 blur-[2.5px]",
                  )}
                >
                  <p className="whitespace-nowrap text-base font-medium leading-tight tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Four tilted cards flanking the hero headline. Desktop only — they'd crowd the copy below xl. */
export function HeroStats() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden>
      {heroStats.left.map((card, i) => (
        <FloatingStat key={card.icon} card={card} placement={leftPlacements[i]!} />
      ))}
      {heroStats.right.map((card, i) => (
        <FloatingStat key={card.icon} card={card} placement={rightPlacements[i]!} />
      ))}
    </div>
  );
}

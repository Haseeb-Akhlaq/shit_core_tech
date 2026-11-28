"use client";

import { useEffect, useRef, type ComponentProps, type CSSProperties } from "react";

/**
 * Fades + lifts its children in the first time they scroll into view.
 * Styles live in globals.css under [data-reveal]; reduced-motion users and
 * no-JS visitors see the content immediately.
 */
export function Reveal({
  delay = 0,
  style,
  children,
  ...rest
}: { delay?: number } & ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset["reveal"] = "shown";
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ ...style, "--delay": `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
}

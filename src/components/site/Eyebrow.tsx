import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small monospace uppercase section label ("SERVICES", "THE PROBLEM"). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-mono text-sm uppercase tracking-[0.08em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}

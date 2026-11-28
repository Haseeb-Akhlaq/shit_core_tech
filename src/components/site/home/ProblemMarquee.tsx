import { type CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** A question chip, or null for a blank placeholder chip (purely decorative spacing). */
type Slot = string | null;

// Interleave blanks between questions the way the reference layout does, so rows
// read as a sparse stream rather than a solid wall of text.
const patterns: ((qs: string[]) => Slot[])[] = [
  ([a, b, c]) => [null, a!, b!, null, c!],
  ([a, b, c]) => [null, a!, null, b!, c!],
  ([a, b]) => [null, b!, null, null, a!],
];

const speeds = ["70s", "84s", "76s"];

function QuestionChip({ text }: { text: string }) {
  return (
    <div className="flex h-8 shrink-0 items-center gap-2.5 rounded-md border border-border/70 bg-card px-2.5 shadow-[0_1px_2px_oklch(0.4_0.03_60/0.06)]">
      <span className="grid size-5 place-items-center rounded-sm bg-primary/12 text-[11px] font-semibold text-primary">
        ?
      </span>
      <p className="whitespace-nowrap text-xs font-medium">{text}</p>
    </div>
  );
}

function BlankChip() {
  return <div className="h-8 w-56 shrink-0 rounded-md bg-muted" />;
}

/**
 * Three rows of questions drifting in alternating directions. Each track holds
 * the sequence twice and translates by -50%, so the loop is seamless.
 */
export function ProblemMarquee({ rows }: { rows: string[][] }) {
  return (
    <div className="space-y-6 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
      {rows.map((questions, r) => {
        const sequence = patterns[r % patterns.length]!(questions);
        // Repeat the pattern so one half of the track is always wider than the viewport.
        const half = [...sequence, ...sequence];
        return (
          <div key={r} className="overflow-hidden">
            <div
              className={cn(
                "flex w-max will-change-transform",
                r % 2 === 0 ? "animate-marquee" : "animate-marquee-reverse",
              )}
              style={{ "--marquee-duration": speeds[r % speeds.length] } as CSSProperties}
            >
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-6 pr-6">
                  {half.map((slot, i) =>
                    slot === null ? <BlankChip key={i} /> : <QuestionChip key={i} text={slot} />,
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

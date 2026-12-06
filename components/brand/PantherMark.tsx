import type { CSSProperties } from "react";
import { PANTHER } from "./logo-paths";

/** Deterministic 0.35–1 "depth" per stripe, used for parallax and hover drift. */
export function stripeDepth(i: number): number {
  return 0.35 + (((i * 37) % 11) / 10) * 0.65;
}

interface PantherMarkProps {
  className?: string;
  stripeClassName?: string;
  title?: string;
}

/** The striped panther from the PCG logo, drawn in currentColor. */
export function PantherMark({ className, stripeClassName, title }: PantherMarkProps) {
  return (
    <svg
      viewBox={`0 0 ${PANTHER.width} ${PANTHER.height}`}
      className={`panther-flip ${className ?? ""}`}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {PANTHER.paths.map((d, i) => (
        <path
          key={i}
          d={d}
          className={stripeClassName}
          style={{ "--order": i, "--d": stripeDepth(i) } as CSSProperties}
        />
      ))}
    </svg>
  );
}

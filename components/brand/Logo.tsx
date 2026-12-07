import { PantherMark } from "./PantherMark";
import { PCG_LETTERS, PCG_SUBLINE } from "./logo-paths";

function Letters({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${PCG_LETTERS.width} ${PCG_LETTERS.height}`} className={className} fill="currentColor" aria-hidden>
      <g fillRule="evenodd">
        {PCG_LETTERS.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}

function Subline({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${PCG_SUBLINE.width} ${PCG_SUBLINE.height}`} className={className} fill="currentColor" aria-hidden>
      <g fillRule="evenodd">
        {PCG_SUBLINE.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}

/**
 * Compact stacked lockup used in the navbar: the mark, the "Panthera Capital
 * Group" wordmark (same letterforms as the original logo) and the service line.
 * Always laid out LTR.
 */
export function LogoInline({ className }: { className?: string }) {
  return (
    <span dir="ltr" lang="en" className={`inline-flex flex-col items-center ${className ?? ""}`}>
      <PantherMark className="logo-mark h-9 w-auto" />
      <Subline className="mt-1.5 h-[7px] w-auto" />
      <span className="mt-[5px] font-[family-name:var(--font-jost)] text-[8.5px] font-medium uppercase leading-none tracking-[0.22em] opacity-70">
        Property &amp; Asset Management
      </span>
    </span>
  );
}

/** Full stacked lockup, as in the original logo. */
export function LogoStacked({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex flex-col items-center gap-4 ${className ?? ""}`}>
      <PantherMark className="w-full" />
      <Letters className="w-[86%]" />
      <Subline className="w-[90%]" />
    </span>
  );
}

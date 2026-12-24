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
 * Always laid out LTR. Every part is sized in em, so the font size scales the whole lockup.
 */
export function LogoInline({ className }: { className?: string }) {
  return (
    <span dir="ltr" lang="en" className={`inline-flex flex-col items-center text-[5.8px] md:text-[7px] ${className ?? ""}`}>
      <PantherMark className="logo-mark h-[4.25em] w-auto" />
      <Subline className="mt-[0.7em] h-[0.825em] w-auto" />
      <span className="mt-[0.6em] whitespace-nowrap font-[family-name:var(--font-jost)] font-medium uppercase leading-none tracking-[0.22em] opacity-70">
        Property &amp; Facility Management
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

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

/** Compact horizontal lockup used in the navbar. Always laid out LTR. */
export function LogoInline({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <PantherMark className="logo-mark h-8 w-auto" />
      <span className="h-6 w-px bg-current opacity-25" />
      <Letters className="h-4 w-auto" />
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

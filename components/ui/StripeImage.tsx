import Image from "next/image";
import type { CSSProperties } from "react";

interface StripeImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Colour of the bands that slide away — match the surrounding background. */
  tone?: "white" | "sand" | "ink";
  bands?: number;
  delay?: number;
  priority?: boolean;
  imgClassName?: string;
  /** CSS object-position for the crop. */
  position?: string;
}

const toneClass = { white: "bg-white", sand: "bg-sand", ink: "bg-ink" } as const;

/** Image revealed by horizontal bands sliding away — the panther's stripes as a motion motif. */
export function StripeImage({
  src,
  alt,
  sizes,
  className = "",
  tone = "white",
  bands = 7,
  delay = 0,
  priority,
  imgClassName = "",
  position,
}: StripeImageProps) {
  return (
    <div
      data-blinds suppressHydrationWarning
      className={`relative overflow-hidden bg-sand-200 ${className}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`blinds-img object-cover ${imgClassName}`}
        style={{ objectPosition: position }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col">
        {Array.from({ length: bands }, (_, i) => (
          <span
            key={i}
            className={`blind -my-px flex-1 ${toneClass[tone]}`}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

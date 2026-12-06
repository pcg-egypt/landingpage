"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { PANTHER } from "@/components/brand/logo-paths";
import { stripeDepth } from "@/components/brand/PantherMark";

const W = PANTHER.width;
const H = PANTHER.height;
const GLINT_W = W * 0.28;

/**
 * The hero panther. Stripes sweep in from the tail on load, a single brass
 * glint passes over it, then each stripe drifts at its own depth with the
 * pointer and pulls apart as the hero scrolls away.
 */
export function HeroPanther({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let mx = 0;
    let sp = 0;
    const apply = () => {
      frame = 0;
      svg.style.setProperty("--mx", mx.toFixed(3));
      svg.style.setProperty("--sp", sp.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      schedule();
    };
    const onScroll = () => {
      sp = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.9), 0), 1);
      schedule();
    };

    onScroll();
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      className={`panther-animate panther-flip overflow-visible ${className}`}
      aria-hidden
    >
      <defs>
        <clipPath id="hero-panther-clip">
          {PANTHER.paths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </clipPath>
        <linearGradient id="hero-glint" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#c9a24b" stopOpacity="0" />
          <stop offset="0.5" stopColor="#e3c27a" stopOpacity="1" />
          <stop offset="1" stopColor="#c9a24b" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g fill="currentColor">
        {PANTHER.paths.map((d, i) => (
          <path
            key={i}
            d={d}
            className="panther-stripe"
            style={{ "--order": i, "--d": stripeDepth(i) } as CSSProperties}
          />
        ))}
      </g>

      <g clipPath="url(#hero-panther-clip)">
        <rect className="panther-glint" x={-GLINT_W} y={-10} width={GLINT_W} height={H + 20} fill="url(#hero-glint)" />
      </g>
    </svg>
  );
}

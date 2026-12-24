"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { StripeImage } from "@/components/ui/StripeImage";
import { Arrow } from "@/components/ui/Arrow";

interface GalleryProps {
  images: string[];
  alt: string;
  /** How many leading images are portrait: they get portrait tiles, the rest form the landscape mosaic. */
  portraitCount?: number;
  labels: { photo: string; of: string; prev: string; next: string; close: string; open: string };
}

/** Mosaic grid of project photos with a keyboard-friendly lightbox. */
export function Gallery({ images, alt, portraitCount = 0, labels }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + images.length) % images.length), [images.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const isPortrait = (i: number) => i < portraitCount;
  const landscapeCount = images.length - portraitCount;
  // Mosaic: a wide lead image, then pairs; a leftover last image goes wide too.
  const isWide = (i: number) =>
    i === portraitCount || (i > portraitCount && landscapeCount % 2 === 0 && i === images.length - 1);
  // Portrait: rows of three, ending in one or two pairs when threes alone would leave a gap.
  const pairedPortraits = [0, 4, 2][portraitCount % 3];
  const span = (i: number) => {
    if (isWide(i)) return "sm:col-span-6";
    return isPortrait(i) && i < portraitCount - pairedPortraits ? "sm:col-span-2" : "sm:col-span-3";
  };

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-6 lg:gap-6">
        {images.map((src, i) => (
          <li key={src} className={span(i)}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden"
              aria-label={`${labels.open} ${i + 1} ${labels.of} ${images.length}`}
            >
              <div className="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.03]">
                <StripeImage
                  src={src}
                  alt={`${alt} — ${labels.photo} ${i + 1}`}
                  sizes={isWide(i) ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                  className={isWide(i) ? "aspect-[16/9]" : isPortrait(i) ? "aspect-[4/5]" : "aspect-[4/3]"}
                  bands={6}
                  delay={(i % 2) * 120}
                />
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-900/97 p-0 text-white backdrop:bg-transparent open:flex open:flex-col"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="flex items-center justify-between px-6 py-5 text-sm lg:px-10">
          <span className="tabular-nums text-white/60">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex h-11 w-11 items-center justify-center border border-white/20 hover:border-white"
            aria-label={labels.close}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
          <Image
            key={images[index]}
            src={images[index]}
            alt={`${alt} — ${labels.photo} ${index + 1}`}
            fill
            sizes="100vw"
            className="animate-[fade_.5s_ease-out] object-contain px-4 lg:px-24"
          />
        </div>

        <div className="flex justify-center gap-3 py-6">
          <button
            type="button"
            onClick={() => step(-1)}
            className="flex h-12 w-12 items-center justify-center border border-white/20 hover:border-brass hover:text-brass"
            aria-label={labels.prev}
          >
            <Arrow className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="flex h-12 w-12 items-center justify-center border border-white/20 hover:border-brass hover:text-brass"
            aria-label={labels.next}
          >
            <Arrow className="h-5 w-5" />
          </button>
        </div>
      </dialog>
    </>
  );
}

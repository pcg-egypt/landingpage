import Link from "next/link";
import type { CSSProperties } from "react";
import { StripeImage } from "@/components/ui/StripeImage";
import { Arrow } from "@/components/ui/Arrow";
import type { Project } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";

interface FeaturedProjectsProps {
  projects: Project[];
  lang: Locale;
}

/**
 * Bento grid for the home page: one tall feature tile beside two stacked tiles,
 * with the project details set over a navy fade on each image.
 */
export function FeaturedProjects({ projects, lang }: FeaturedProjectsProps) {
  return (
    <div className="mt-16 grid grid-cols-1 gap-4 lg:h-[46rem] lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
      {projects.slice(0, 3).map((p, i) => (
        <Tile key={p.slug} project={p} index={i} lang={lang} feature={i === 0} />
      ))}
    </div>
  );
}

const BANDS = 9;

function Tile({ project, index, lang, feature }: { project: Project; index: number; lang: Locale; feature: boolean }) {
  // Tiles sweep in one after another; the feature tile leads.
  const delay = index * 180;

  return (
    <Link
      href={`/${lang}/projects/${project.slug}`}
      data-blinds
      suppressHydrationWarning
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      className={`group relative block overflow-hidden bg-ink text-white ${
        feature ? "aspect-[4/5] sm:aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto" : "aspect-[4/3] lg:col-span-5 lg:aspect-auto"
      }`}
    >
      <div className="absolute inset-0 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]">
        <StripeImage
          src={project.cover}
          position={project.coverPosition}
          alt={project.name[lang]}
          sizes={feature ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
          className="h-full w-full"
          delay={delay}
          bands={0}
        />
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      <div
        aria-hidden
        className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20"
      />

      <span className="absolute start-6 top-6 flex items-center gap-3 bg-ink/85 px-3 py-1.5 text-xs font-medium tracking-[0.2em] uppercase backdrop-blur-sm lg:start-8 lg:top-8">
        <span className="text-brass tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-3 w-px bg-white/25" />
        <span className="text-white/85">{project.type[lang]}</span>
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 lg:p-8">
        <div className="min-w-0">
          <h3 className={`display ${feature ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{project.name[lang]}</h3>
          {project.location && <p className="mt-2 text-sm text-brass">{project.location[lang]}</p>}
          <p
            className={`max-w-md text-white/80 ${
              feature ? "mt-4 text-lg" : "mt-3 grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out-expo group-hover:grid-rows-[1fr] max-lg:grid-rows-[1fr]"
            }`}
          >
            <span className={feature ? "" : "overflow-hidden"}>{project.tagline[lang]}</span>
          </p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
          <Arrow className="h-4 w-4" />
        </span>
      </div>

      {/* White bands over the whole tile (photo, fade and text) that slide away
          on scroll — the panther's stripes, matching the page background. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 flex flex-col">
        {Array.from({ length: BANDS }, (_, i) => (
          <span key={i} className="blind -my-px flex-1 bg-white" style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
    </Link>
  );
}

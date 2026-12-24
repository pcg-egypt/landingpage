import Link from "next/link";
import { StripeImage } from "@/components/ui/StripeImage";
import { Arrow } from "@/components/ui/Arrow";
import type { Project } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";

interface ProjectCardProps {
  project: Project;
  index: number;
  lang: Locale;
  aspect?: string;
  className?: string;
  sizes?: string;
}

export function ProjectCard({
  project,
  index,
  lang,
  aspect = "aspect-[4/3]",
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: ProjectCardProps) {
  const meta = [project.type[lang], project.location?.[lang]].filter(Boolean).join(" · ");

  return (
    <Link href={`/${lang}/projects/${project.slug}`} className={`group block ${className}`}>
      <div className="overflow-hidden">
        <div className="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.035]">
          <StripeImage src={project.cover} position={project.coverPosition} alt={project.name[lang]} sizes={sizes} className={aspect} />
        </div>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6" data-reveal suppressHydrationWarning>
        <div className="flex gap-5">
          <span className="pt-1.5 text-sm text-brass-600 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="display text-2xl sm:text-3xl">{project.name[lang]}</h3>
            <p className="mt-2 text-slate">{meta}</p>
          </div>
        </div>
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
          <Arrow className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

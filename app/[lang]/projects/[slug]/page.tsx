import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/projects/Gallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Arrow, ArrowUpRight } from "@/components/ui/Arrow";
import { getDictionary } from "@/dictionaries";
import { hasLocale, locales } from "@/lib/i18n";
import { getProject, nextProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

/** All slugs are prerendered as static HTML; unknown slugs 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  return {
    title: project.name[lang],
    description: project.summary[lang],
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: { en: `/en/projects/${slug}`, ar: `/ar/projects/${slug}` },
    },
    openGraph: { images: [{ url: new URL(project.cover, site.url).href }] },
  };
}

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = await getDictionary(lang);
  const copy = dict.projects;
  const next = nextProject(slug);

  const facts = [
    { label: copy.facts.type, value: project.type[lang] },
    project.location && { label: copy.facts.location, value: project.location[lang], href: project.mapUrl },
    { label: copy.facts.status, value: copy.status },
    { label: copy.facts.role, value: copy.role },
  ].filter(Boolean) as { label: string; value: string; href?: string | null }[];

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-white">
        {/* On desktop the covers are stretched past their native width: a slight blur hides the pixelation.
            The wrapper overhangs the section so the blur doesn't fade at the edges. */}
        <div className="absolute inset-0 -z-20 lg:-inset-2 lg:blur-[4px]">
          <Image
            src={project.cover}
            style={{ objectPosition: project.heroPosition ?? project.coverPosition }}
            alt={project.name[lang]}
            fill
            priority
            sizes="100vw"
            className="animate-[settle_2.4s_cubic-bezier(0.16,1,0.3,1)_both] object-cover"
          />
        </div>
        {/* Darker on desktop, for the same reason. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/10 to-ink/90 lg:from-ink/80 lg:via-ink/55 lg:to-ink/95"
        />

        <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-14 lg:px-10 lg:pb-20">
          <Link
            href={`/${lang}/projects`}
            data-reveal suppressHydrationWarning
            className="group inline-flex items-center gap-3 text-sm text-white/70 hover:text-white"
          >
            <Arrow className="h-4 w-4 rotate-180 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
            {copy.back}
          </Link>
          <h1
            data-reveal suppressHydrationWarning
            style={delay(100)}
            className="display mt-8 text-5xl sm:text-6xl lg:text-8xl"
          >
            {project.name[lang]}
          </h1>
          <p data-reveal suppressHydrationWarning style={delay(200)} className="mt-5 max-w-2xl text-xl text-white/80">
            {project.tagline[lang]}
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------- Overview */}
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-32">
        <div className="lg:col-span-7">
          <div data-reveal suppressHydrationWarning>
            <Eyebrow>{copy.overview}</Eyebrow>
          </div>
          <div className="mt-8 space-y-6">
            {project.overview[lang].map((para, i) => (
              <p
                key={i}
                data-reveal suppressHydrationWarning
                style={delay(i * 80)}
                className={i === 0 ? "display text-2xl leading-snug sm:text-3xl" : "text-lg leading-relaxed text-slate"}
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-16" data-reveal suppressHydrationWarning>
            <Eyebrow>{copy.highlights}</Eyebrow>
            <ul className="mt-6 grid gap-px bg-ink/10 sm:grid-cols-2">
              {project.highlights[lang].map((h) => (
                <li key={h} className="flex gap-4 bg-white p-6">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brass" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="bg-sand p-8 lg:sticky lg:top-28" data-reveal suppressHydrationWarning style={delay(120)}>
            <dl className="divide-y divide-ink/10">
              {facts.map((f) => (
                <div key={f.label} className="py-4 first:pt-0">
                  <dt className="text-sm text-slate">{f.label}</dt>
                  <dd className="mt-1 font-medium">
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2">
                        <span className="link-line">{f.value}</span>
                        <ArrowUpRight className="h-4 w-4 text-brass-600" />
                        <span className="sr-only">({copy.openMap})</span>
                      </a>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="eyebrow mt-8 text-slate">{copy.services}</p>
            <ul className="mt-4 space-y-2.5">
              {project.services[lang].map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-4 bg-brass" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* --------------------------------------------------------- Gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div data-reveal suppressHydrationWarning className="mb-10">
          <Eyebrow>{copy.gallery}</Eyebrow>
        </div>
        <Gallery
          images={project.gallery.slice(1)}
          portraitCount={project.portraitCount}
          alt={project.name[lang]}
          labels={{
            photo: copy.photo,
            of: copy.of,
            prev: copy.prev,
            next: copy.nextPhoto,
            close: copy.closeGallery,
            open: copy.openPhoto,
          }}
        />
      </section>

      {/* ---------------------------------------------------- Next project */}
      <Link href={`/${lang}/projects/${next.slug}`} className="group relative isolate block overflow-hidden bg-ink text-white">
        <Image
          src={next.cover}
          style={{ objectPosition: next.coverPosition }}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-0 transition-[opacity,scale] duration-[1.2s] ease-out-expo scale-105 group-hover:scale-100 group-hover:opacity-35"
        />
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-8 px-6 py-20 lg:px-10 lg:py-28">
          <div>
            <p className="eyebrow text-brass">{copy.next}</p>
            <p className="display mt-5 text-4xl sm:text-6xl">{next.name[lang]}</p>
          </div>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/30 transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
            <Arrow className="h-5 w-5" />
          </span>
        </div>
      </Link>
    </>
  );
}

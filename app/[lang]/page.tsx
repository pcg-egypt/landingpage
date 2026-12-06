import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { HeroPanther } from "@/components/home/HeroPanther";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Arrow } from "@/components/ui/Arrow";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { hero, intro, services, approach, cta } = dict.home;

  // Editorial layout: wide / narrow, then narrow / wide.
  const layout = [
    { col: "lg:col-span-7", aspect: "aspect-[4/3]", offset: "" },
    { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "lg:mt-40" },
    { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "" },
    { col: "lg:col-span-7", aspect: "aspect-[4/3]", offset: "lg:mt-40" },
  ];

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(29,58,96,0.55),transparent_70%)] rtl:bg-[radial-gradient(60%_50%_at_25%_30%,rgba(29,58,96,0.55),transparent_70%)]"
        />
        <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col px-6 pt-28 pb-10 lg:px-10">
          <div className="flex flex-1 items-center justify-end py-6 lg:py-0">
            <HeroPanther className="w-[88%] text-white sm:w-[66%] lg:w-[52%]" />
          </div>

          <div className="pb-14">
            <div data-reveal suppressHydrationWarning style={delay(900)}>
              <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
            </div>
            <h1 data-reveal suppressHydrationWarning style={delay(1000)} className="display mt-6 max-w-5xl text-[clamp(2.75rem,6vw,5.5rem)]">
              {hero.title}
            </h1>
            <div
              data-reveal suppressHydrationWarning
              style={delay(1150)}
              className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
            >
              <p className="max-w-xl text-lg leading-relaxed text-white/70">{hero.lede}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={`/${lang}/projects`}>{hero.primary}</ButtonLink>
                <ButtonLink href={`/${lang}/contact`} variant="ghostLight">
                  {hero.secondary}
                </ButtonLink>
              </div>
            </div>
          </div>

          <div data-reveal suppressHydrationWarning style={delay(1300)} className="border-t border-white/15 pt-6">
            <p className="eyebrow text-white/50">{hero.portfolio}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-4">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <Link href={`/${lang}/projects/${p.slug}`} className="group flex items-baseline gap-3 text-white/80 hover:text-white">
                    <span className="text-xs text-brass tabular-nums">0{i + 1}</span>
                    <span className="link-line">{p.name[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Intro */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-36">
        <div className="lg:col-span-4" data-reveal suppressHydrationWarning>
          <Eyebrow>{intro.label}</Eyebrow>
        </div>
        <div className="lg:col-span-8">
          <p data-reveal suppressHydrationWarning className="display text-3xl leading-[1.2] sm:text-4xl lg:text-[2.75rem]">
            {intro.statement}
          </p>
          <p data-reveal suppressHydrationWarning style={delay(100)} className="mt-8 max-w-2xl text-lg leading-relaxed text-slate">
            {intro.body}
          </p>
          <div data-reveal suppressHydrationWarning style={delay(160)} className="mt-10">
            <Link href={`/${lang}/about`} className="group inline-flex items-center gap-3 font-medium">
              <span className="link-line">{intro.link}</span>
              <Arrow className="h-4 w-4 text-brass-600 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-ink/10 pt-10">
            {intro.stats.map((s, i) => (
              <div key={s.label} data-reveal suppressHydrationWarning style={delay(i * 100)}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="display text-6xl text-ink lg:text-7xl">
                  {s.value}
                  <span className="text-brass">.</span>
                </dd>
                <dd className="mt-3 max-w-[14rem] text-slate">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* -------------------------------------------------------- Projects */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-36">
        <div className="flex flex-col gap-8 border-t border-ink/10 pt-16 md:flex-row md:items-end md:justify-between">
          <div data-reveal suppressHydrationWarning>
            <Eyebrow>{dict.home.projects.label}</Eyebrow>
            <h2 className="display mt-5 text-4xl sm:text-5xl">{dict.home.projects.title}</h2>
            <p className="mt-5 max-w-lg text-slate">{dict.home.projects.body}</p>
          </div>
          <div data-reveal suppressHydrationWarning style={delay(100)}>
            <ButtonLink href={`/${lang}/projects`} variant="ghostDark">
              {dict.home.projects.cta}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-16 lg:grid-cols-12">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              lang={lang}
              aspect={layout[i].aspect}
              className={`${layout[i].col} ${layout[i].offset}`}
              sizes={i % 3 === 0 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
            />
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- Services */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-36">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32" data-reveal suppressHydrationWarning>
              <Eyebrow tone="light">{services.label}</Eyebrow>
              <h2 className="display mt-5 text-4xl sm:text-5xl">{services.title}</h2>
            </div>
          </div>
          <ol className="lg:col-span-8">
            {services.items.map((s, i) => (
              <li
                key={s.title}
                data-reveal suppressHydrationWarning
                style={delay(i * 60)}
                className="group grid gap-3 border-t border-white/12 py-9 last:border-b sm:grid-cols-[5rem_1fr_1.3fr] sm:gap-8"
              >
                <span className="text-sm text-white/40 tabular-nums transition-colors duration-300 group-hover:text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display text-2xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
                  {s.title}
                </h3>
                <p className="leading-relaxed text-white/60">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* -------------------------------------------------------- Approach */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
        <div data-reveal suppressHydrationWarning className="max-w-2xl">
          <Eyebrow>{approach.label}</Eyebrow>
          <h2 className="display mt-5 text-4xl sm:text-5xl">{approach.title}</h2>
        </div>

        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <span
            aria-hidden
            data-draw suppressHydrationWarning
            className="absolute inset-x-0 top-0 hidden h-px origin-left bg-ink/15 lg:block rtl:origin-right"
          />
          {approach.steps.map((step, i) => (
            <li key={step.title} data-reveal suppressHydrationWarning style={delay(200 + i * 140)} className="relative pt-10 max-lg:border-t max-lg:border-ink/15">
              <span aria-hidden className="absolute -top-[5px] start-0 hidden h-[11px] w-[11px] rotate-45 bg-brass lg:block" />
              <span className="display text-5xl text-ink/15 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-6 text-2xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand title={cta.title} body={cta.body} button={cta.button} href={`/${lang}/contact`} />
    </>
  );
}

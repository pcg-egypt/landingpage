import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/layout/CtaBand";
import { StripeImage } from "@/components/ui/StripeImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.projectsTitle,
    description: dict.meta.projectsDescription,
    alternates: { canonical: `/${lang}/projects`, languages: { en: "/en/projects", ar: "/ar/projects" } },
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const copy = dict.projects;

  return (
    <>
      <PageHeader label={copy.label} title={copy.title} lede={copy.lede} />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <ol className="flex flex-col gap-24 lg:gap-36">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={p.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Link
                  href={`/${lang}/projects/${p.slug}`}
                  className={`group block overflow-hidden lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
                  tabIndex={-1}
                  aria-hidden
                >
                  <div className="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.035]">
                    <StripeImage
                      src={p.cover}
                      position={p.coverPosition}
                      alt=""
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="aspect-[16/11]"
                      priority={i === 0}
                    />
                  </div>
                </Link>

                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <div data-reveal suppressHydrationWarning className="flex items-center gap-4 text-sm">
                    <span className="text-brass-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-10 bg-ink/20" />
                    <span className="text-slate">{p.type[lang]}</span>
                  </div>
                  <h2 data-reveal suppressHydrationWarning style={{ "--delay": "60ms" } as CSSProperties} className="display mt-5 text-4xl sm:text-5xl">
                    {p.name[lang]}
                  </h2>
                  <p data-reveal suppressHydrationWarning style={{ "--delay": "120ms" } as CSSProperties} className="mt-3 text-lg text-brass-600">
                    {p.tagline[lang]}
                  </p>
                  <p data-reveal suppressHydrationWarning style={{ "--delay": "180ms" } as CSSProperties} className="mt-6 leading-relaxed text-slate">
                    {p.summary[lang]}
                  </p>

                  <dl data-reveal suppressHydrationWarning style={{ "--delay": "220ms" } as CSSProperties} className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 text-sm">
                    <div>
                      <dt className="text-slate">{p.location ? copy.facts.location : copy.facts.role}</dt>
                      <dd className="mt-1 font-medium">{p.location ? p.location[lang] : copy.role}</dd>
                    </div>
                    <div>
                      <dt className="text-slate">{copy.facts.status}</dt>
                      <dd className="mt-1 flex items-center gap-2 font-medium">
                        <span className="h-1.5 w-1.5 rotate-45 bg-brass" />
                        {copy.status}
                      </dd>
                    </div>
                  </dl>

                  <div data-reveal suppressHydrationWarning style={{ "--delay": "260ms" } as CSSProperties} className="mt-10">
                    <ButtonLink href={`/${lang}/projects/${p.slug}`} variant="ink">
                      {copy.view}
                      <span className="sr-only">: {p.name[lang]}</span>
                    </ButtonLink>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <CtaBand title={dict.home.cta.title} body={dict.home.cta.body} button={dict.home.cta.button} href={`/${lang}/contact`} />
    </>
  );
}

import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { asset } from "@/lib/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/layout/CtaBand";
import { PantherMark } from "@/components/brand/PantherMark";
import { StripeImage } from "@/components/ui/StripeImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    alternates: { canonical: `/${lang}/about`, languages: { en: "/en/about", ar: "/ar/about" } },
  };
}

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const a = dict.about;

  return (
    <>
      <PageHeader label={a.label} title={a.title} lede={a.lede} />

      {/* ----------------------------------------------------------- Story */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-32">
        <div className="lg:col-span-6">
          <div data-reveal suppressHydrationWarning>
            <Eyebrow>{a.story.label}</Eyebrow>
          </div>
          <h2 data-reveal suppressHydrationWarning style={delay(80)} className="display mt-6 text-4xl sm:text-5xl">
            {a.story.title}
          </h2>
          <div className="mt-8 space-y-5">
            {a.story.paragraphs.map((p, i) => (
              <p key={i} data-reveal suppressHydrationWarning style={delay(140 + i * 60)} className="text-lg leading-relaxed text-slate">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4 lg:col-span-6">
          <StripeImage
            src={asset("/images/projects/central-5/03.jpg")}
            alt=""
            sizes="(min-width: 1024px) 30vw, 60vw"
            className="col-span-3 aspect-[3/4]"
          />
          <StripeImage
            src={asset("/images/projects/misr-el-mahrousa/02.jpg")}
            alt=""
            sizes="(min-width: 1024px) 20vw, 40vw"
            className="col-span-2 mt-24 aspect-[3/4]"
            delay={180}
          />
        </div>
      </section>

      {/* -------------------------------------------------- Mission/vision */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-px px-6 py-24 md:grid-cols-2 lg:px-10 lg:py-28">
          {[a.mission, a.vision].map((block, i) => (
            <div key={block.label} data-reveal suppressHydrationWarning style={delay(i * 120)} className="border-ink/10 py-6 md:px-10 md:first:ps-0 md:last:border-s md:last:pe-0">
              <p className="eyebrow text-brass-600">{block.label}</p>
              <p className="display mt-6 text-3xl leading-tight sm:text-4xl">{block.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------- Values */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div data-reveal suppressHydrationWarning className="max-w-2xl">
          <Eyebrow>{a.values.label}</Eyebrow>
          <h2 className="display mt-5 text-4xl sm:text-5xl">{a.values.title}</h2>
        </div>
        <ul className="mt-16 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.items.map((v, i) => (
            <li key={v.title} data-reveal suppressHydrationWarning style={delay(i * 100)} className="group relative bg-white p-8 pb-12">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brass transition-transform duration-700 ease-out-expo group-hover:scale-x-100 rtl:origin-right"
              />
              <span className="text-sm text-brass-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-10 text-2xl">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------- The name */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-32">
          <div className="lg:col-span-6 rtl:lg:col-start-7 rtl:lg:row-start-1" data-reveal suppressHydrationWarning>
            <PantherMark className="panther-animate w-full text-white" stripeClassName="panther-stripe" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 rtl:lg:col-start-1 rtl:lg:row-start-1">
            <div data-reveal suppressHydrationWarning>
              <Eyebrow tone="light">{a.name.label}</Eyebrow>
            </div>
            <h2 data-reveal suppressHydrationWarning style={delay(80)} className="display mt-6 text-4xl sm:text-5xl">
              {a.name.title}
            </h2>
            <p data-reveal suppressHydrationWarning style={delay(160)} className="mt-8 text-lg leading-relaxed text-white/70">
              {a.name.body}
            </p>
          </div>
        </div>
      </section>

      <CtaBand title={dict.home.cta.title} body={dict.home.cta.body} button={dict.home.cta.button} href={`/${lang}/contact`} />
    </>
  );
}

import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    alternates: { canonical: `/${lang}/contact`, languages: { en: "/en/contact", ar: "/ar/contact" } },
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = dict.contact;

  const details = [
    { label: c.details.email, value: site.email, href: `mailto:${site.email}`, ltr: true },
    { label: c.details.phone, value: site.phone, href: `tel:${site.phoneHref}`, ltr: true },
    { label: c.details.address, value: site.address[lang] },
    { label: c.details.hours, value: site.hours[lang] },
  ];

  return (
    <>
      <PageHeader label={c.label} title={c.title} lede={c.lede} />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-32">
        <div className="lg:col-span-7" data-reveal suppressHydrationWarning>
          <h2 className="display text-3xl">{c.form.title}</h2>
          <div className="mt-10">
            <ContactForm copy={c.form} />
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="bg-ink p-8 text-white lg:p-10" data-reveal suppressHydrationWarning style={{ "--delay": "120ms" } as CSSProperties}>
            <h2 className="display text-2xl">{c.details.title}</h2>
            <dl className="mt-8 divide-y divide-white/10">
              {details.map((d) => (
                <div key={d.label} className="py-5 first:pt-0 last:pb-0">
                  <dt className="eyebrow text-brass">{d.label}</dt>
                  <dd className="mt-2 text-white/85">
                    {d.href ? (
                      <a href={d.href} dir={d.ltr ? "ltr" : undefined} className="link-line hover:text-white">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>
    </>
  );
}

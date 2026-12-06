import Link from "next/link";
import { LogoStacked } from "@/components/brand/Logo";
import { PantherMark } from "@/components/brand/PantherMark";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = await currentYear();
  const links = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/projects`, label: dict.nav.projects },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink-900 text-white">
      <PantherMark className="pointer-events-none absolute -bottom-10 end-[-6rem] w-[38rem] max-w-none text-white/[0.035]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pt-20 pb-10 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <LogoStacked className="w-44 text-white" />
          <p className="mt-8 max-w-xs text-white/60">{dict.footer.tagline}</p>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow text-brass">{dict.footer.explore}</p>
          <ul className="mt-6 space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-line text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="eyebrow text-brass">{dict.footer.contact}</p>
          <ul className="mt-6 space-y-3 text-white/80">
            <li>
              <a href={`mailto:${site.email}`} className="link-line hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneHref}`} dir="ltr" className="link-line hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="text-white/60">{site.address[lang]}</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between lg:col-span-12">
          <p>
            © {year} {dict.meta.siteName}. {dict.footer.rights}
          </p>
          <a href="#top" className="link-line hover:text-white">
            {dict.footer.top}
          </a>
        </div>
      </div>
    </footer>
  );
}

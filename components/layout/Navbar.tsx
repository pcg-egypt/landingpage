"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoInline } from "@/components/brand/Logo";
import { otherLocale, switchLocalePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

interface NavbarProps {
  lang: Locale;
  copy: Dictionary["nav"];
}

export function Navbar({ lang, copy }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = [
    { href: `/${lang}`, label: copy.home },
    { href: `/${lang}/projects`, label: copy.projects },
    { href: `/${lang}/about`, label: copy.about },
    { href: `/${lang}/contact`, label: copy.contact },
  ];

  const isActive = (href: string) => (href === `/${lang}` ? pathname === href : pathname.startsWith(href));
  const target = otherLocale(lang);
  const switchHref = switchLocalePath(pathname, target);
  const rememberLocale = () => {
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`;
  };

  const solid = scrolled && !open;

  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-4 z-[60] -translate-y-20 bg-brass px-4 py-2 text-sm font-medium text-ink focus:translate-y-0"
      >
        {copy.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
          solid ? "bg-white/95 text-ink shadow-[0_1px_0_rgba(9,28,56,0.08)] backdrop-blur-md" : "bg-transparent text-white"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href={`/${lang}`} aria-label={copy.homeAria} className="logo-link" onClick={() => setOpen(false)}>
            <LogoInline />
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group relative py-2 text-[0.95rem] font-medium"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brass rtl:origin-right transition-transform duration-500 ease-out-expo ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Link
              href={switchHref}
              hrefLang={target}
              lang={target}
              aria-label={copy.switchAria}
              onClick={rememberLocale}
              className={`border px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ${
                solid ? "border-ink/15 hover:border-ink" : "border-white/25 hover:border-white"
              } ${target === "ar" ? "font-[family-name:var(--font-plex-arabic)]" : "font-[family-name:var(--font-jost)]"}`}
            >
              {copy.switchLabel}
            </Link>

            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? copy.close : copy.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="flex w-6 flex-col gap-[5px]">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`h-[1.5px] bg-current transition-all duration-500 ease-out-expo ${
                      open
                        ? i === 0
                          ? "translate-y-[6.5px] rotate-45"
                          : i === 1
                            ? "scale-x-0"
                            : "-translate-y-[6.5px] -rotate-45"
                        : i === 1
                          ? "w-4"
                          : ""
                    }`}
                  />
                ))}
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-28 pb-10 text-white md:hidden"
      >
        <ul className="flex flex-col">
          {items.map((item, i) => (
            <li key={item.href} className="border-b border-white/10">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex items-baseline gap-4 py-5"
              >
                <span className="text-xs text-brass tabular-nums">0{i + 1}</span>
                <span className="display text-4xl">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

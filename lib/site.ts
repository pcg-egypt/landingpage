/**
 * Company contact details shown in the footer and on the Contact page.
 * TODO: replace the placeholder values below with PCG's real details.
 */
export const site = {
  /** Public origin for canonical URLs, the sitemap and link previews. No trailing slash. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://www.pcg-egypt.com"),
  email: "info@pcg-egypt.com",
  phone: "+20 100 000 0000",
  /** Digits only, used for tel: links. */
  phoneHref: "+201000000000",
  address: {
    en: "New Cairo, Cairo, Egypt",
    ar: "القاهرة الجديدة، القاهرة، مصر",
  },
  hours: {
    en: "Sunday – Thursday, 9:00 AM – 5:00 PM",
    ar: "الأحد – الخميس، 9:00 ص – 5:00 م",
  },
  social: {
    linkedin: "",
    instagram: "",
  },
} as const;

/**
 * Prefixes a /public asset path with the deploy base path (e.g. GitHub Pages
 * project sites live under "/<repo>"). next/image doesn't add basePath to string srcs.
 */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

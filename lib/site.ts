/**
 * Company contact details shown in the footer and on the Contact page.
 * TODO: replace the placeholder values below with PCG's real details.
 */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "info@pcg.example",
  phone: "+20 100 000 0000",
  /** Digits only, used for tel: links. */
  phoneHref: "+201000000000",
  address: {
    en: "New Cairo, Cairo, Egypt",
    ar: "القاهرة الجديدة، القاهرة، مصر",
  },
  hours: {
    en: "Sunday – Thursday, 9:00 – 17:00",
    ar: "الأحد – الخميس، 9:00 – 17:00",
  },
  social: {
    linkedin: "",
    instagram: "",
  },
} as const;

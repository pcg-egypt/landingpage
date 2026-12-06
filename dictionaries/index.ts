import "server-only";
import type en from "./en.json";
import type { Locale } from "@/lib/i18n";

/** English is the source of truth for the dictionary shape; Arabic mirrors it. */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./en.json").then((m) => m.default),
  ar: () => import("./ar.json").then((m) => m.default as Dictionary),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}

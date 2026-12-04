import type { Locale, Localized } from "@/content/types";

export const tr = (value: string | Localized, locale: Locale) =>
  typeof value === "string" ? value : value[locale];

export const homePath = (locale: Locale) => (locale === "pt" ? "/" : "/en/");

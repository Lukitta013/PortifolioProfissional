import type { Metadata } from "next";

import { dictionaries } from "@/content/dictionary";
import { profile, siteUrl } from "@/content/profile";
import type { Locale } from "@/content/types";
import { homePath } from "@/lib/i18n";

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = dictionaries[locale].meta;
  const url = `${siteUrl}${homePath(locale)}`;
  const image = {
    url: `${siteUrl}/og.png`,
    width: 1200,
    height: 630,
    alt: profile.name,
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: profile.name, url: profile.github }],
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${siteUrl}/`,
        en: `${siteUrl}/en/`,
        "x-default": `${siteUrl}/`,
      },
    },
    openGraph: {
      type: "profile",
      url,
      title,
      description,
      siteName: profile.name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      images: [image],
      firstName: "Lucas",
      lastName: "Inácio de Carvalho",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

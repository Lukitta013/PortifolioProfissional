export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

/** Texto bilíngue. PT-BR é o idioma padrão. */
export type Localized = Record<Locale, string>;

export type Screenshot = {
  /** Caminho a partir de /public. */
  src: string;
  alt: Localized;
  caption: Localized;
};

export type Project = {
  slug: string;
  title: Localized;
  period: Localized;
  context: Localized;
  problem: Localized;
  solution: Localized;
  role: Localized[];
  stack: string[];
  repo: string;
  screenshots: Screenshot[];
};

export type SkillGroup = {
  id: string;
  title: Localized;
  items: (string | Localized)[];
};

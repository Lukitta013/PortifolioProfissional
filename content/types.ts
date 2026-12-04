export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

/** Texto bilíngue. PT-BR é o idioma padrão. */
export type Localized = Record<Locale, string>;

export type Screenshot = {
  /** Caminho em /public. `null` = placeholder temporário (Etapa 1). */
  src: string | null;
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

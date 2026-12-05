export const LOCALES = ["en", "tr", "de", "zh"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (value: string | undefined): value is Locale =>
  value !== undefined && (LOCALES as readonly string[]).includes(value);

export const HREFLANGS: Record<Locale, string> = {
  en: "en",
  tr: "tr",
  de: "de",
  zh: "zh-Hans",
};

export const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: "en_US",
  tr: "tr_TR",
  de: "de_DE",
  zh: "zh_CN",
};

export const localeFromPath = (pathname: string | null): Locale => {
  const segment = pathname?.split("/")[1];
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
};

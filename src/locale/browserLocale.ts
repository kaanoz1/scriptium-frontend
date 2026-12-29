import { isLocale, Locale } from "@/locale/config";

const LANGUAGE_MENU_ORDER: ReadonlyArray<Locale> = ["en", "de", "zh", "tr"];

export const browserLocale = (acceptLanguage: string | null): Locale | undefined =>
  (acceptLanguage ?? "")
    .split(",")
    .map((entry) => entry.split(";")[0].trim().split("-")[0].toLowerCase())
    .find(isLocale);

export const languageMenuOrder = (first: Locale | undefined): Locale[] =>
  first
    ? [first, ...LANGUAGE_MENU_ORDER.filter((locale) => locale !== first)]
    : [...LANGUAGE_MENU_ORDER];

import { Locale } from "@/locale/config";

export type LocaleNames = {
  nameEnglish: string;
  nameOwn: string;
};

export const LOCALE_NAMES: Record<Locale, LocaleNames> = {
  en: { nameEnglish: "English", nameOwn: "English" },
  tr: { nameEnglish: "Turkish", nameOwn: "Türkçe" },
  de: { nameEnglish: "German", nameOwn: "Deutsch" },
  zh: { nameEnglish: "Chinese", nameOwn: "中文" },
};

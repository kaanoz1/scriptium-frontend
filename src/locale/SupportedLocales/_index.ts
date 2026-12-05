import trTranslations from "@/locale/SupportedLocales/tr";
import enTranslation from "@/locale/SupportedLocales/en";
import deTranslations from "@/locale/SupportedLocales/de";
import zhTranslations from "@/locale/SupportedLocales/zh";
import { LOCALES } from "@/locale/config";
import { SystemLanguage } from "@/locale/SystemLanguage";

export type TLocaleInformation = {
  nameEnglish: string;
  nameOwn: string;
  code: string;
  translations: SystemLanguage;
};

export const SUPPORTED_LOCALES = {
  en: {
    nameEnglish: "English",
    nameOwn: "English",
    code: "en",
    translations: enTranslation,
  },
  tr: {
    nameEnglish: "Turkish",
    nameOwn: "Türkçe",
    code: "tr",
    translations: trTranslations,
  },
  de: {
    nameEnglish: "German",
    nameOwn: "Deutsch",
    code: "de",
    translations: deTranslations,
  },
  zh: {
    nameEnglish: "Chinese",
    nameOwn: "中文",
    code: "zh",
    translations: zhTranslations,
  },
} as const;

export const SUPPORTED_LOCAL_KEYS = LOCALES;

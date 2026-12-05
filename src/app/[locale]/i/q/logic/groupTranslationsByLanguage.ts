import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";

export type TranslationLanguageGroup = {
  code: string;
  label: string;
  translations: Array<TranslationComplete>;
};

export const languageLabel = (code: string, fallback: string, locale: string): string => {
  try {
    return new Intl.DisplayNames([locale], { type: "language" }).of(code) ?? fallback;
  } catch {
    return fallback;
  }
};

export const groupTranslationsByLanguage = (
  translations: Array<TranslationComplete>,
  locale: string,
): Array<TranslationLanguageGroup> => {
  const groups = new Map<string, TranslationLanguageGroup>();
  for (const translation of translations) {
    const { code, nameEnglish } = translation.language;
    let group = groups.get(code);
    if (!group) {
      group = { code, label: languageLabel(code, nameEnglish, locale), translations: [] };
      groups.set(code, group);
    }
    group.translations.push(translation);
  }

  const readerLanguage = locale.split("-")[0];
  const isReaderLanguage = (group: TranslationLanguageGroup) => (group.code === readerLanguage ? 1 : 0);

  return [...groups.values()].sort(
    (a, b) =>
      isReaderLanguage(b) - isReaderLanguage(a) ||
      b.translations.length - a.translations.length ||
      a.label.localeCompare(b.label, locale),
  );
};

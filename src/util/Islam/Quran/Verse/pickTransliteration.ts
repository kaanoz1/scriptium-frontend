import { VerseComplete } from "@/classes/Islam/Quran/Verse/Complete";
import { DEFAULT_LOCALE } from "@/locale/config";

export const pickTransliteration = (
  verse: VerseComplete,
  locale: string,
  shouldFallBackToEnglish: boolean,
) => {
  const inLanguage = (code: string) =>
    verse.transliterations.find((t) => t.language.code === code);

  return (
    inLanguage(locale) ??
    (shouldFallBackToEnglish ? inLanguage(DEFAULT_LOCALE) : undefined)
  );
};

import { TChapterWithVerses } from "@/dto/Islam/Quran/Chapter/WithVerses";
import { TTranslationComplete } from "@/dto/Islam/Quran/Translation/Complete";
import { TVerseComplete } from "@/dto/Islam/Quran/Verse/Complete";
import { TVerseTranslationComplete } from "@/dto/Islam/Quran/VerseTranslation/Complete";

type CompactVerseTranslation = Omit<TVerseTranslationComplete, "translation"> & {
  translationId: number;
};

type CompactVerse = Omit<TVerseComplete, "translations"> & {
  translations: Array<CompactVerseTranslation>;
};

export type CompactChapter = Omit<TChapterWithVerses, "verses"> & {
  translations: Array<TTranslationComplete>;
  verses: Array<CompactVerse>;
};

export const compactChapter = (chapter: TChapterWithVerses): CompactChapter => {
  if (!chapter) return chapter;

  const translations = new Map<number, TTranslationComplete>();
  const verses = chapter.verses.map((verse) => ({
    ...verse,
    translations: verse.translations.map(({ translation, ...rest }) => {
      translations.set(translation.id, translation);
      return { ...rest, translationId: translation.id };
    }),
  }));

  return { ...chapter, verses, translations: [...translations.values()] };
};

export const expandChapter = ({
  translations,
  ...chapter
}: CompactChapter): TChapterWithVerses => {
  const byId = new Map(translations.map((t) => [t.id, t]));

  return {
    ...chapter,
    verses: chapter.verses.map((verse) => ({
      ...verse,
      translations: verse.translations.map(({ translationId, ...rest }) => ({
        ...rest,
        translation: byId.get(translationId)!,
      })),
    })),
  };
};

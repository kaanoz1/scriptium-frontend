import { useLocale } from "next-intl";
import { knownChapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";

export const useStatisticsFormat = () => {
  const locale = useLocale();
  const chapterName = (chapter: number) => knownChapterTitle(chapter, locale).name;

  return {
    number: (value: number, maximumFractionDigits?: number) =>
      value.toLocaleString(locale, { maximumFractionDigits }),
    day: (date: string) =>
      new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      }),
    chapter: (chapter: number) => `${chapter}. ${chapterName(chapter)}`,
    verse: (chapter: number, verse: number) => `${chapterName(chapter)} ${chapter}:${verse}`,
  };
};

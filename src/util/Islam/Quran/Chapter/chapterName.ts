import { DEFAULT_LOCALE, isLocale } from "@/locale/config";
import {
  CHAPTER_MEANINGS,
  CHAPTER_READINGS,
} from "@/util/Islam/Quran/Chapter/chapterNames";
import { normalizeSearch } from "@/util/normalizeSearch";

type LocalizedText = { text: string; language: { code: string } };

type NamedChapter = {
  sequence: number;
  name: string;
  meanings: ReadonlyArray<LocalizedText>;
  transliterations?: ReadonlyArray<LocalizedText>;
};

type ChapterTitle = { name: string; detail: string | null };

const MIN_PARTIAL_LENGTH = 3;
const ARABIC_ARTICLE = /^(al|an|ar|as|ash|asch|at|ath|az|ad|adh)-/i;
const ARTICLE = /^(the|der|die|das)\s+/i;
const READING_WITH_MEANING = /^.+ \((.+)\)$/;
const NAMED_BY_MEANING: readonly string[] = ["zh"];
const LABELLED_WITH_MEANING: readonly string[] = ["en", "de"];

const localized = (
  texts: ReadonlyArray<LocalizedText>,
  locale: string,
): string | undefined => texts.find((t) => t.language.code === locale)?.text;

const known = (
  names: typeof CHAPTER_READINGS,
  sequence: number,
  locale: string,
): string | undefined =>
  names[isLocale(locale) ? locale : DEFAULT_LOCALE][sequence - 1];

const titleOf = (
  reading: string | undefined,
  meaning: string | undefined,
  locale: string,
  fallback: string,
): ChapterTitle => {
  const [name, detail] = NAMED_BY_MEANING.includes(locale)
    ? [meaning ?? reading, reading]
    : [reading ?? meaning, meaning];

  if (!name) return { name: fallback, detail: null };
  return {
    name,
    detail:
      detail && normalizeSearch(detail) !== normalizeSearch(name) ? detail : null,
  };
};

export const chapterTitle = (chapter: NamedChapter, locale: string): ChapterTitle =>
  titleOf(
    chapterReading(chapter, locale),
    localized(chapter.meanings, locale)?.replace(READING_WITH_MEANING, "$1") ??
      known(CHAPTER_MEANINGS, chapter.sequence, locale),
    locale,
    chapter.name,
  );

const labelOf = ({ name, detail }: ChapterTitle, locale: string): string =>
  detail && LABELLED_WITH_MEANING.includes(locale) ? `${name} (${detail})` : name;

export const chapterName = (chapter: NamedChapter, locale: string): string =>
  labelOf(chapterTitle(chapter, locale), locale);

export const chapterFullName = (chapter: NamedChapter, locale: string): string => {
  const { name, detail } = chapterTitle(chapter, locale);
  if (!detail) return name;
  return locale === "zh" ? `${name}（${detail}）` : `${name} (${detail})`;
};

export const chapterReading = (chapter: NamedChapter, locale: string): string =>
  localized(chapter.transliterations ?? [], locale) ??
  known(CHAPTER_READINGS, chapter.sequence, locale) ??
  chapter.name;

export const knownChapterTitle = (sequence: number, locale: string): ChapterTitle =>
  titleOf(
    known(CHAPTER_READINGS, sequence, locale),
    known(CHAPTER_MEANINGS, sequence, locale),
    locale,
    "",
  );

const spellings = (index: number): string[] => [
  ...Object.values(CHAPTER_READINGS).flatMap((names) => [
    names[index],
    names[index].replace(ARABIC_ARTICLE, ""),
  ]),
  ...Object.values(CHAPTER_MEANINGS).map((names) =>
    names[index].replace(ARTICLE, ""),
  ),
];

const SEARCHABLE = Array.from({ length: 114 }, (_, index) => ({
  sequence: index + 1,
  spellings: [...new Set(spellings(index).map(normalizeSearch))],
}));

export const findChaptersByName = (query: string): number[] => {
  const q = normalizeSearch(query.trim().replace(ARTICLE, ""));
  if (!q) return [];

  const exact = SEARCHABLE.filter((c) => c.spellings.includes(q));
  if (exact.length > 0) return exact.map((c) => c.sequence);
  if (q.length < MIN_PARTIAL_LENGTH) return [];

  return SEARCHABLE.filter((c) =>
    c.spellings.some((spelling) => spelling.startsWith(q)),
  ).map((c) => c.sequence);
};

export const matchesChapter = (chapter: NamedChapter, query: string): boolean => {
  const q = normalizeSearch(query);
  if (!q || String(chapter.sequence) === q) return true;
  return (
    normalizeSearch(chapter.name).includes(q) ||
    [...chapter.meanings, ...(chapter.transliterations ?? [])].some((t) =>
      normalizeSearch(t.text).includes(q),
    ) ||
    SEARCHABLE[chapter.sequence - 1].spellings.some((s) => s.includes(q))
  );
};

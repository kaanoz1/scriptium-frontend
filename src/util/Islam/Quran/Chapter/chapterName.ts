import { DEFAULT_LOCALE, isLocale } from "@/locale/config";
import { CHAPTER_NAMES } from "@/util/Islam/Quran/Chapter/chapterNames";
import { normalizeSearch } from "@/util/normalizeSearch";

type Meaning = { text: string; language: { code: string } };

type NamedChapter = {
  sequence: number;
  name: string;
  meanings: ReadonlyArray<Meaning>;
};

const MIN_PARTIAL_LENGTH = 3;
const ARTICLE = /^(al|an|ar|as|ash|asch|at|ath|az|ad|adh)-/i;

export const knownChapterName = (sequence: number, locale: string): string =>
  CHAPTER_NAMES[isLocale(locale) ? locale : DEFAULT_LOCALE][sequence - 1];

export const chapterName = (chapter: NamedChapter, locale: string): string => {
  const known = knownChapterName(chapter.sequence, locale);
  const meaning = chapter.meanings.find((m) => m.language.code === locale)?.text;

  if (!meaning) return known ?? chapter.name;
  if (locale !== DEFAULT_LOCALE || !known || meaning.includes("(")) return meaning;
  return normalizeSearch(meaning) === normalizeSearch(known)
    ? meaning
    : `${known} (${meaning})`;
};

const spellings = (name: string): string[] =>
  name
    .split(/[()]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .flatMap((part) => [part, part.replace(ARTICLE, "")])
    .map(normalizeSearch);

const SEARCHABLE = Array.from({ length: 114 }, (_, index) => ({
  sequence: index + 1,
  spellings: [
    ...new Set(
      Object.values(CHAPTER_NAMES).flatMap((names) => spellings(names[index])),
    ),
  ],
}));

export const findChaptersByName = (query: string): number[] => {
  const q = normalizeSearch(query);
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
    chapter.meanings.some((m) => normalizeSearch(m.text).includes(q)) ||
    SEARCHABLE[chapter.sequence - 1].spellings.some((s) => s.includes(q))
  );
};

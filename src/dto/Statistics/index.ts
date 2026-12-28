import { TBookPlain, TCodeCount, TNarratorPlain } from "@/dto/Islam/Hadith/ArabicOnly";
import { TRootWithWordCount } from "@/dto/Islam/Quran/Root/WithWordCount";
import { TLanguagePlain } from "@/dto/Shared/Language/Plain";

export type TQuranTotals = {
  chapters: number;
  verses: number;
  words: number;
  roots: number;
  translations: number;
  translationLanguages: number;
  authors: number;
  verseTranslations: number;
  transliterations: number;
};

export type THadithTotals = {
  books: number;
  categories: number;
  hadiths: number;
  chains: number;
  narrators: number;
  scholars: number;
  statements: number;
  topics: number;
  meaningGroups: number;
  quranQuotes: number;
};

export type TLibraryOverview = {
  generatedAt: string;
  quran: TQuranTotals;
  hadith: THadithTotals;
};

export type TChapterLength = {
  sequence: number;
  name: string;
  verseCount: number;
  wordCount: number;
};

export type TVerseLength = {
  chapter: number;
  verse: number;
  wordCount: number;
  text: string;
};

export type TQuranStatistics = {
  generatedAt: string;
  chapters: TChapterLength[];
  topRoots: TRootWithWordCount[];
  longestVerses: TVerseLength[];
  shortestVerses: TVerseLength[];
  translationLanguages: { language: TLanguagePlain; count: number }[];
};

export type TVerseCount = { chapter: number; verse: number; count: number };

export type THadithStatistics = {
  generatedAt: string;
  gradeDistribution: TCodeCount[];
  largestBooks: TBookPlain[];
  categories: { id: number; name: string; bookCount: number; hadithCount: number }[];
  mostMentionedNarrators: { narrator: TNarratorPlain; count: number }[];
  mostQuotedVerses: TVerseCount[];
  mostQuotingHadiths: { book: TBookPlain; number: number; count: number }[];
};

export type TDayCount = { date: string; count: number };

export type TPageUsage = {
  generatedAt: string;
  total: number;
  daily: TDayCount[];
};

export type TUsageStatistics = {
  generatedAt: string;
  totalFetches: number;
  trackedPages: number;
  windowTotal: number;
  daily: TDayCount[];
  topVerses: TVerseCount[];
  topChapters: { chapter: number; count: number }[];
};

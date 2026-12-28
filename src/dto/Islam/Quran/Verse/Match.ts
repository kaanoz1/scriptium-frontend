import { TChapterComplete } from "@/dto/Islam/Quran/Chapter/Complete";
import { TTextRange } from "@/dto/Islam/Hadith/ArabicOnly";

export type TTranslationMatch = {
  name: string;
  authors: string[];
  language: string;
  text: string;
  highlights: TTextRange[];
};

export type TVerseMatch = {
  chapter: TChapterComplete;
  sequence: number;
  text: string;
  highlights: TTextRange[];
  translations: TTranslationMatch[];
};

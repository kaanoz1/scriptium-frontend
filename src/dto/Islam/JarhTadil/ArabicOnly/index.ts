import { TCodeCount, TNarratorPlain, TScholarPlain } from "@/dto/Islam/Hadith/ArabicOnly";

export type {
  TNarratorComplete,
  TNarratorLinkItem,
  TNarratorPlain,
  TScholarComplete,
  TScholarPlain,
  TStatementWithNarrator,
  TStatementWithScholar,
} from "@/dto/Islam/Hadith/ArabicOnly";

export type TJarhTadilCounts = {
  narrators: number;
  companions: number;
  scholars: number;
  statements: number;
  links: number;
};

export type TJarhTadilOverview = {
  counts: TJarhTadilCounts;
  rankDistribution: TCodeCount[];
  topNarrators: TNarratorPlain[];
  topScholars: TScholarPlain[];
};

export type TJarhTadilSitemapSummary = { narrators: number; scholars: number; pageSize: number };

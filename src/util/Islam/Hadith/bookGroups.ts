export const BOOK_GENRES = {
  1: "SahihAndMustakhraj",
  2: "SunanAndMuwatta",
  3: "Musnad",
  4: "MusannafAndJami",
  5: "MujamAndMashyakha",
  6: "JuzAndFawaid",
  7: "Amali",
  8: "HadithSciences",
  9: "Aqidah",
  10: "Fiqh",
  11: "Tafsir",
  12: "QuranSciences",
  13: "SirahAndShamail",
  14: "BiographyAndHistory",
  15: "Manaqib",
  16: "ZuhdAndRaqaiq",
  17: "Akhlaq",
  18: "Mawduat",
} as const;

export type BookGenreKey = (typeof BOOK_GENRES)[keyof typeof BOOK_GENRES];

export const bookGenre = (categoryId: number): BookGenreKey | undefined =>
  (BOOK_GENRES as Record<number, BookGenreKey>)[categoryId];

export const BOOK_COLLECTIONS = [
  { key: "SixBooks", arabic: "الكتب الستة", bookIds: [1, 2, 3, 4, 5, 6] },
  { key: "NineBooks", arabic: "الكتب التسعة", bookIds: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
] as const;

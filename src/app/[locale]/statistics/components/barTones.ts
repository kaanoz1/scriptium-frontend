export type BarTone = "quran" | "hadith" | "usage";

export const BAR_TONES: Record<BarTone, string> = {
  quran: "bg-emerald-600 dark:bg-emerald-500",
  hadith: "bg-amber-600 dark:bg-amber-500",
  usage: "bg-sky-600 dark:bg-sky-500",
};

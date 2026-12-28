"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { THadithComplete } from "@/dto/Islam/Hadith/ArabicOnly";

const QuranQuotes: React.FC<{ quotes: THadithComplete["quotes"] }> = ({ quotes }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Hadith");
  const resolved = quotes.filter((quote) => quote.chapter && quote.verseStart);
  if (resolved.length === 0) return null;

  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <span className="text-muted-foreground">{t("QuranQuotes")}</span>
      {resolved.map(({ chapter, verseStart, verseEnd }, i) => (
        <LoadingLink
          key={i}
          href={`/${locale}/i/q/${chapter}/${verseStart}`}
          className="tabular-nums text-emerald-700 hover:underline dark:text-emerald-300"
        >
          {chapter}:{verseStart}
          {verseEnd && verseEnd !== verseStart ? `–${verseEnd}` : ""}
        </LoadingLink>
      ))}
    </p>
  );
};

export default QuranQuotes;

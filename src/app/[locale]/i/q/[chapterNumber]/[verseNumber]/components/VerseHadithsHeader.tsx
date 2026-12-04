"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuScrollText } from "react-icons/lu";
import LoadingLink from "@/components/LoadingLink";
import ArabicOnlyBadge from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/ArabicOnlyBadge";

type Props = {
  chapter: number;
  verse: number;
  totalCount: number;
  hasMore: boolean;
};

const VerseHadithsHeader: React.FC<Props> = ({
  chapter,
  verse,
  totalCount,
  hasMore,
}) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Quran");

  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight md:text-2xl">
          <LuScrollText className="text-amber-600 dark:text-amber-400" />
          {t("CitingThisVerse", { count: totalCount.toLocaleString(locale) })}
        </h2>
        <ArabicOnlyBadge />
      </div>
      {hasMore && (
        <LoadingLink
          href={`/${locale}/i/h/ao/quran/${chapter}/${verse}`}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          {t("SeeAll")} →
        </LoadingLink>
      )}
    </div>
  );
};

export default VerseHadithsHeader;

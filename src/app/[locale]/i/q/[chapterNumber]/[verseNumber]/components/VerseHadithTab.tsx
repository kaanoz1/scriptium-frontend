"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuScrollText, LuTriangleAlert } from "react-icons/lu";
import HadithListRow from "@/app/[locale]/i/h/ao/components/HadithListRow";
import ArabicOnlyBadge from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/ArabicOnlyBadge";
import LoadingLink from "@/components/LoadingLink";
import { Button } from "@/components/ui/button";
import { VerseHadiths } from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/logic/useVerseHadiths";

type Props = {
  chapter: number;
  verse: number;
  hadiths: VerseHadiths;
};

/** The hadiths that cite this verse, shown in the verse page's Hadith tab. */
const VerseHadithTab: React.FC<Props> = ({ chapter, verse, hadiths }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Quran.Chapter.Verse.Components.VerseTranslationTable");
  const tQuran = useTranslations("Pages.Islam.Hadith.Quran");
  const tCommon = useTranslations("Pages.Islam.Hadith.Common");

  if (hadiths.status === "loading")
    return (
      <div className="flex flex-col gap-3 p-5" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted/50" />
        ))}
      </div>
    );

  if (hadiths.status === "error")
    return (
      <div className="flex flex-col items-center gap-3 p-10 text-center text-sm text-muted-foreground">
        <LuTriangleAlert size={24} />
        <p>{t("HadithLoadError")}</p>
      </div>
    );

  if (hadiths.items.length === 0)
    return (
      <div className="flex flex-col items-center gap-3 p-10 text-center text-sm text-muted-foreground">
        <LuScrollText size={24} />
        <p>{tQuran("None")}</p>
      </div>
    );

  const total = `${hadiths.totalCount.toLocaleString(locale)}${hadiths.totalIsLowerBound ? "+" : ""}`;

  return (
    <div className="flex flex-col gap-3 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ArabicOnlyBadge />
        <LoadingLink
          href={`/${locale}/i/h/ao/quran/${chapter}/${verse}`}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          {tQuran("SeeAll")} →
        </LoadingLink>
      </div>

      {hadiths.items.map((item) => (
        <HadithListRow key={item.id} item={item} />
      ))}

      {hadiths.hasMore && (
        <Button
          variant="outline"
          size="sm"
          disabled={hadiths.isLoadingMore}
          onClick={hadiths.loadMore}
          className="self-center"
        >
          {tCommon("LoadMore", { shown: hadiths.items.length.toLocaleString(locale), total })}
        </Button>
      )}
    </div>
  );
};

export default VerseHadithTab;

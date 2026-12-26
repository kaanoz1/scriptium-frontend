"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";
import { ChapterWithVerseCount } from "@/classes/Islam/Quran/Chapter/WithVerseCount";
import { chapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";
import LoadingLink from "@/components/LoadingLink";

type Props = {
  chapter: ChapterWithVerseCount;
};

const ChapterCard: React.FC<Props> = observer(({ chapter }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Quran.Components.ChapterCard");
  const selectedFont = usePreferences().arabicFont.font;

  const { name, detail } = chapterTitle(chapter, locale);

  return (
    <div className="h-full">
      <LoadingLink
        href={`/${locale}/i/q/${chapter.sequence}`}
        className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card/90 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
          <span className="absolute inset-1.5 rounded-md border border-border transition-colors group-hover:border-emerald-500/50" />
          <span className="absolute inset-1.5 rotate-45 rounded-md border border-border transition-colors group-hover:border-emerald-500/50" />
          <span className="relative text-sm font-semibold tabular-nums transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
            {chapter.sequence}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold tracking-tight">
            {name}
          </h3>
          {detail && (
            <p className="mt-0.5 truncate text-xs text-foreground/75">{detail}</p>
          )}
          <p className="mt-0.5 text-xs text-muted-foreground">
            <span className="tabular-nums">{chapter.verseCount}</span>{" "}
            {t("Verses")}
          </p>
        </div>

        <span
          dir="rtl"
          lang="ar"
          className={`shrink-0 text-2xl leading-none text-foreground/90 transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-300 ${selectedFont.className}`}
        >
          {chapter.name}
        </span>
      </LoadingLink>
    </div>
  );
});

export default ChapterCard;

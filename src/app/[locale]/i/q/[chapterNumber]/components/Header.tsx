"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { usePreferences } from "@/context/PreferencesContext";
import { useLocale, useTranslations } from "next-intl";
import { ChapterWithVerses } from "@/classes/Islam/Quran/Chapter/WithVerses";
import { instrumentSerif } from "@/fonts";
import { chapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";
import { cn } from "@/lib/utils";

type Props = {
  chapter: ChapterWithVerses;
};

const BISMILLAH = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";

const Header: React.FC<Props> = observer(({ chapter }) => {
  const gt = useTranslations("Terms.Islam.Quran.Chapter");
  const vt = useTranslations("Pages.Islam.Quran.Components.ChapterCard");
  const locale = useLocale();

  const { name, detail } = chapterTitle(chapter, locale);
  const selectedFont = usePreferences().arabicFont.font;

  const showBismillah = chapter.sequence !== 1 && chapter.sequence !== 9;

  return (
    <header
      className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl border border-border/60 bg-card/60 px-6 py-10 text-center backdrop-blur-sm md:py-14"
    >
      <span
        aria-hidden
        className={cn(
          instrumentSerif.className,
          "pointer-events-none absolute -left-4 -top-10 select-none text-[11rem] leading-none text-foreground/[0.04] md:text-[14rem]",
        )}
      >
        {chapter.sequence}
      </span>

      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        <span className="h-px w-10 bg-linear-to-r from-amber-500 to-emerald-500" />
        {gt("Numbered", { number: chapter.sequence })}
        <span className="h-px w-10 bg-linear-to-l from-amber-500 to-emerald-500" />
      </span>

      <h1 className="flex flex-col items-center gap-5">
        <span
          dir="rtl"
          lang="ar"
          className={cn(
            "text-5xl leading-tight md:text-7xl",
            selectedFont.className,
          )}
        >
          {chapter.name}
        </span>
        <span
          className={cn(instrumentSerif.className, "text-2xl md:text-3xl")}
        >
          {name}
        </span>
      </h1>

      {detail && (
        <p className="-mt-3 text-sm text-muted-foreground md:text-base">{detail}</p>
      )}

      <span className="rounded-full border border-border/60 bg-background/60 px-2.5 py-0.5 text-xs tabular-nums text-muted-foreground">
        {chapter.verses.length} {vt("Verses")}
      </span>

      {showBismillah && (
        <p
          dir="rtl"
          lang="ar"
          className={cn(
            "mt-3 border-t border-border/50 pt-6 text-2xl text-foreground/80 md:text-3xl",
            selectedFont.className,
          )}
        >
          {BISMILLAH}
        </p>
      )}
    </header>
  );
});

export default Header;

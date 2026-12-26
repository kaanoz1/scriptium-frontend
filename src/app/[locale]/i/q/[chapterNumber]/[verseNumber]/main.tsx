"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale } from "next-intl";
import { VerseBoth } from "@/classes/Islam/Quran/Verse/Both";
import Breadcrumbs from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/Breadcrumbs";
import VerseTransliteration from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseTransliteration";
import VerseTable from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseTable";
import UtilToolButtons from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/UtilToolButtons";
import VerseReadingGrid from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseReadingGrid";
import { chapterTitle } from "@/util/Islam/Quran/Chapter/chapterName";
import PageShell from "@/components/Page/PageShell";
import LoadingLink from "@/components/LoadingLink";
import { instrumentSerif } from "@/fonts";
import { cn } from "@/lib/utils";

type Props = {
  verse: VerseBoth;
};

const Main: React.FC<Props> = observer(({ verse }) => {
  const locale = useLocale();
  const chapter = verse.chapter;
  const title = chapterTitle(chapter, locale);

  return (
    <PageShell size="xl" className="gap-8">
      <div className="sticky top-[calc(var(--navbar-offset,5rem)+0.5rem)] z-20 flex flex-col gap-2 rounded-2xl border border-border/60 bg-background/80 p-1.5 shadow-lg shadow-black/[0.03] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <Breadcrumbs verse={verse} />
        <div className="flex shrink-0 justify-center sm:justify-end">
          <UtilToolButtons verse={verse} />
        </div>
      </div>

      <section
      className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-clip rounded-3xl border border-border/60 bg-card/60 backdrop-blur-sm"
      >
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 px-6 py-4 md:px-10">
          <LoadingLink
            href={`/${locale}/i/q/${chapter.sequence}#verse-${verse.sequence}`}
            className="group flex items-baseline gap-3"
          >
            <h1
              className={cn(instrumentSerif.className, "text-3xl md:text-4xl")}
            >
              {title.name}
              <span className="sr-only">
                {" "}
                {chapter.sequence}:{verse.sequence}
              </span>
            </h1>
            {title.detail && (
              <span className="text-sm text-muted-foreground">{title.detail}</span>
            )}
          </LoadingLink>
          <span className="rounded-full border border-border/60 bg-background/60 px-3 py-1 font-mono text-xs tabular-nums text-muted-foreground">
            {chapter.sequence}:{verse.sequence}
          </span>
        </header>

        <VerseReadingGrid verse={verse} />

        <div className="px-6 pb-8 md:px-10">
          <VerseTransliteration verse={verse} />
        </div>
      </section>

      <VerseTable verse={verse} />
    </PageShell>
  );
});

export default Main;

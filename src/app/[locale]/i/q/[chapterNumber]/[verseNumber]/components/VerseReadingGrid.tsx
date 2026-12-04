"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { VerseBoth } from "@/classes/Islam/Quran/Verse/Both";
import { QuranViewPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranViewPreferences";
import VerseText from "@/app/[locale]/i/q/[chapterNumber]/components/VerseText";
import VerseTranslation from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseTranslation";
import VerseReadingColumn from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/components/VerseReadingColumn";
import { usePinnedVerseColumn } from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/logic/usePinnedVerseColumn";
import { VerseReadingColumn as Column } from "@/app/[locale]/i/q/[chapterNumber]/[verseNumber]/logic/PinnedColumnResolver";
import { cn } from "@/lib/utils";

type Props = {
  verse: VerseBoth;
};

const VerseReadingGrid: React.FC<Props> = observer(({ verse }) => {
  const preferences = QuranViewPreferences.getInstance();
  const isVerseTextShown = preferences.shouldVerseTextShown;
  const isTranslationShown = preferences.shouldTranslationShown;
  const isSideBySide = isVerseTextShown && isTranslationShown;

  const { verseTextRef, translationRef, pinnedColumn } =
    usePinnedVerseColumn(isSideBySide);

  return (
    <div
      className={cn(
        "grid gap-10 px-6 py-10 md:px-10 md:py-14",
        isSideBySide && "lg:grid-cols-2 lg:gap-16",
      )}
    >
      {isVerseTextShown && (
        <VerseReadingColumn
          className="lg:order-2"
          contentRef={verseTextRef}
          isPinned={pinnedColumn === Column.VerseText}
        >
          <VerseText verse={verse} />
        </VerseReadingColumn>
      )}
      {isTranslationShown && (
        <VerseReadingColumn
          className="lg:order-1 lg:border-r lg:border-dashed lg:border-border/60 lg:pr-16"
          contentRef={translationRef}
          isPinned={pinnedColumn === Column.Translation}
        >
          <VerseTranslation verse={verse} />
        </VerseReadingColumn>
      )}
    </div>
  );
});

export default VerseReadingGrid;

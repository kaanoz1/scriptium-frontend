"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { VisitTarget } from "@/app/[locale]/statistics/logic/VisitTarget";
import { VerseCountIndicator } from "@/util/Islam/Quran/Chapter/VerseCountIndicator";

type Props = {
  target: VisitTarget;
  onChange: (target: VisitTarget) => void;
};

const SELECT_CLASS =
  "h-9 min-w-0 rounded-lg border border-border/60 bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const VisitTargetSelect: React.FC<Props> = ({ target: { chapter, verse }, onChange }) => {
  const t = useTranslations("Pages.Statistics.Usage.History");
  const format = useStatisticsFormat();

  const selectVerse = (value: string) =>
    onChange(value ? VisitTarget.ofVerse(chapter, Number(value)) : VisitTarget.ofChapter(chapter));

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <select
        aria-label={t("Chapter")}
        value={chapter}
        onChange={(e) => onChange(VisitTarget.ofChapter(Number(e.target.value)))}
        className={SELECT_CLASS}
      >
        {VerseCountIndicator.map((_, i) => (
          <option key={i} value={i + 1}>
            {format.chapter(i + 1)}
          </option>
        ))}
      </select>
      <select
        aria-label={t("Verse")}
        value={verse ?? ""}
        onChange={(e) => selectVerse(e.target.value)}
        className={SELECT_CLASS}
      >
        <option value="">{t("WholeChapter")}</option>
        {Array.from({ length: VerseCountIndicator[chapter - 1] }, (_, i) => (
          <option key={i} value={i + 1}>
            {t("VerseOption", { number: i + 1 })}
          </option>
        ))}
      </select>
    </div>
  );
};

export default VisitTargetSelect;

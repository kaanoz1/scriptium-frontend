"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ColumnChart, { Column } from "@/app/[locale]/statistics/components/ColumnChart";
import Panel from "@/app/[locale]/statistics/components/Panel";
import Toggle from "@/app/[locale]/statistics/components/Toggle";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { TChapterLength } from "@/dto/Statistics";

const MEASURES = ["Words", "Verses"] as const;
type Measure = (typeof MEASURES)[number];

const TICK_INTERVAL = 10;

const ChapterChart: React.FC<{ chapters: TChapterLength[] }> = ({ chapters }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Statistics.Quran.ChapterChart");
  const format = useStatisticsFormat();
  const [measure, setMeasure] = useState<Measure>("Words");

  const columns: Column[] = chapters.map((c) => ({
    key: c.sequence,
    value: measure === "Words" ? c.wordCount : c.verseCount,
    title: format.chapter(c.sequence),
    detail: [
      t("WordCount", { count: format.number(c.wordCount) }),
      t("VerseCount", { count: format.number(c.verseCount) }),
    ].join(" · "),
    href: `/${locale}/i/q/${c.sequence}`,
    tick:
      c.sequence === 1 || c.sequence % TICK_INTERVAL === 0 ? String(c.sequence) : undefined,
  }));

  return (
    <Panel
      title={t("Title")}
      description={t("Description")}
      actions={
        <Toggle
          options={MEASURES.map((m) => ({ value: m, label: t(m) }))}
          value={measure}
          onChange={setMeasure}
        />
      }
    >
      <ColumnChart label={`${t("Title")} · ${t(measure)}`} columns={columns} tone="quran" wide />
    </Panel>
  );
};

export default ChapterChart;

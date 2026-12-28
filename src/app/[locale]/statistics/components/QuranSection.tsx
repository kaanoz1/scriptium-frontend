"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import BarList from "@/app/[locale]/statistics/components/BarList";
import ChapterChart from "@/app/[locale]/statistics/components/ChapterChart";
import LengthList from "@/app/[locale]/statistics/components/LengthList";
import Panel from "@/app/[locale]/statistics/components/Panel";
import Unavailable from "@/app/[locale]/statistics/components/Unavailable";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { TChapterLength, TQuranStatistics, TVerseLength } from "@/dto/Statistics";

const EXTREMES_LENGTH = 5;

const Content: React.FC<{ statistics: TQuranStatistics }> = ({ statistics }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Statistics.Quran");
  const base = `/${locale}/i/q`;
  const format = useStatisticsFormat();
  const languageNames = new Intl.DisplayNames([locale], { type: "language" });

  const byLength = [...statistics.chapters].sort((a, b) => b.wordCount - a.wordCount);

  const chapterItem = (c: TChapterLength) => ({
    key: c.sequence,
    label: format.chapter(c.sequence),
    native: c.name,
    count: t("Extremes.Count", { count: format.number(c.wordCount) }),
    href: `${base}/${c.sequence}`,
  });
  const verseItem = (v: TVerseLength) => ({
    key: `${v.chapter}:${v.verse}`,
    label: format.verse(v.chapter, v.verse),
    native: v.text,
    count: t("Extremes.Count", { count: format.number(v.wordCount) }),
    href: `${base}/${v.chapter}/${v.verse}`,
  });

  return (
    <div className="grid grid-cols-1 gap-4">
      <ChapterChart chapters={statistics.chapters} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel
          title={t("TopRoots.Title")}
          description={t("TopRoots.Description")}
          className="lg:col-span-2"
        >
          <BarList
            rtl
            split
            tone="quran"
            items={statistics.topRoots.map((r) => ({
              key: r.latin,
              label: r.text,
              value: r.occurrences,
              valueLabel: t("TopRoots.Count", { count: format.number(r.occurrences) }),
              href: `${base}/root/${encodeURIComponent(r.latin)}`,
            }))}
          />
        </Panel>

        <Panel title={t("Translations.Title")}>
          <BarList
            tone="quran"
            items={statistics.translationLanguages.map(({ language, count }) => ({
              key: language.code,
              label: languageNames.of(language.code) ?? language.nameEnglish,
              value: count,
              valueLabel: t("Translations.Count", { count: format.number(count) }),
            }))}
          />
        </Panel>
      </div>

      <Panel title={t("Extremes.Title")} description={t("Extremes.Description")}>
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2">
          <LengthList
            title={t("Extremes.LongestChapters")}
            items={byLength.slice(0, EXTREMES_LENGTH).map(chapterItem)}
          />
          <LengthList
            title={t("Extremes.ShortestChapters")}
            items={byLength.slice(-EXTREMES_LENGTH).reverse().map(chapterItem)}
          />
          <LengthList
            title={t("Extremes.LongestVerses")}
            items={statistics.longestVerses.map(verseItem)}
          />
          <LengthList
            title={t("Extremes.ShortestVerses")}
            items={statistics.shortestVerses.map(verseItem)}
          />
        </div>
      </Panel>
    </div>
  );
};

const QuranSection: React.FC<{ statistics: TQuranStatistics | null }> = ({ statistics }) => {
  const t = useTranslations("Pages.Statistics.Quran");

  return (
    <Section title={t("Title")} description={t("Description")}>
      {statistics ? <Content statistics={statistics} /> : <Unavailable />}
    </Section>
  );
};

export default QuranSection;

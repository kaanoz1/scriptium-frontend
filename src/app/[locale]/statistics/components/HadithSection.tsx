"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import Distribution from "@/app/[locale]/i/h/ao/components/Distribution";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import BarList from "@/app/[locale]/statistics/components/BarList";
import Panel from "@/app/[locale]/statistics/components/Panel";
import Unavailable from "@/app/[locale]/statistics/components/Unavailable";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { THadithStatistics } from "@/dto/Statistics";
import { shortName } from "@/util/Islam/Hadith/names";

const Content: React.FC<{ statistics: THadithStatistics }> = ({ statistics }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Statistics.Hadith");
  const base = `/${locale}/i/h/ao`;
  const format = useStatisticsFormat();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Panel
        title={t("Grades.Title")}
        description={t("Grades.Description")}
        className="lg:col-span-2"
      >
        <Distribution items={statistics.gradeDistribution} kind="grade" />
      </Panel>

      <Panel title={t("Books.Title")} description={t("Books.Description")}>
        <BarList
          rtl
          tone="hadith"
          items={statistics.largestBooks.map((b) => ({
            key: b.id,
            label: b.name,
            value: b.hadithCount,
            valueLabel: t("Books.Count", { count: format.number(b.hadithCount) }),
            href: `${base}/${b.id}`,
          }))}
        />
      </Panel>

      <Panel title={t("Narrators.Title")} description={t("Narrators.Description")}>
        <BarList
          rtl
          tone="hadith"
          items={statistics.mostMentionedNarrators.map(({ narrator, count }) => ({
            key: narrator.id,
            label: shortName(narrator),
            value: count,
            valueLabel: t("Narrators.Count", { count: format.number(count) }),
            href: `/${locale}/i/jt/ao/narrator/${narrator.id}`,
          }))}
        />
      </Panel>

      <Panel title={t("QuotedVerses.Title")} description={t("QuotedVerses.Description")}>
        <BarList
          tone="hadith"
          items={statistics.mostQuotedVerses.map(({ chapter, verse, count }) => ({
            key: `${chapter}:${verse}`,
            label: format.verse(chapter, verse),
            value: count,
            valueLabel: t("QuotedVerses.Count", { count: format.number(count) }),
            href: `${base}/quran/${chapter}/${verse}`,
          }))}
        />
      </Panel>

      <Panel title={t("QuotingHadiths.Title")} description={t("QuotingHadiths.Description")}>
        <BarList
          rtl
          tone="hadith"
          items={statistics.mostQuotingHadiths.map(({ book, number, count }) => ({
            key: `${book.id}/${number}`,
            label: book.name,
            detail: <bdi>{t("QuotingHadiths.Number", { number: String(number) })}</bdi>,
            value: count,
            valueLabel: t("QuotingHadiths.Count", { count: format.number(count) }),
            href: `${base}/${book.id}/${number}`,
          }))}
        />
      </Panel>

      <Panel
        title={t("Categories.Title")}
        description={t("Categories.Description")}
        className="lg:col-span-2"
      >
        <BarList
          rtl
          split
          tone="hadith"
          items={statistics.categories.map((c) => ({
            key: c.id,
            label: c.name,
            detail: <bdi>{t("Categories.Books", { count: format.number(c.bookCount) })}</bdi>,
            value: c.hadithCount,
            valueLabel: t("Books.Count", { count: format.number(c.hadithCount) }),
          }))}
        />
      </Panel>
    </div>
  );
};

const HadithSection: React.FC<{ statistics: THadithStatistics | null }> = ({ statistics }) => {
  const t = useTranslations("Pages.Statistics.Hadith");

  return (
    <Section title={t("Title")} description={t("Description")}>
      {statistics ? <Content statistics={statistics} /> : <Unavailable />}
    </Section>
  );
};

export default HadithSection;

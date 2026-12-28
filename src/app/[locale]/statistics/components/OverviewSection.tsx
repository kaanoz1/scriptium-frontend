"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import Panel from "@/app/[locale]/statistics/components/Panel";
import Unavailable from "@/app/[locale]/statistics/components/Unavailable";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { TLibraryOverview } from "@/dto/Statistics";

type Figure = { label: string; value: number };

const Figures: React.FC<{ title: string; figures: Figure[] }> = ({ title, figures }) => {
  const format = useStatisticsFormat();

  return (
    <Panel title={title}>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
        {figures.map(({ label, value }) => (
          <div key={label} className="flex min-w-0 flex-col-reverse justify-end gap-0.5">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-xl font-semibold tabular-nums md:text-2xl">
              {format.number(value)}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
};

const OverviewSection: React.FC<{ overview: TLibraryOverview | null }> = ({ overview }) => {
  const t = useTranslations("Pages.Statistics.Overview");
  const q = useTranslations("Pages.Statistics.Overview.QuranTotals");
  const h = useTranslations("Pages.Statistics.Overview.HadithTotals");

  return (
    <Section title={t("Title")} description={t("Description")}>
      {overview ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Figures
            title={t("Quran")}
            figures={[
              { label: q("Chapters"), value: overview.quran.chapters },
              { label: q("Verses"), value: overview.quran.verses },
              { label: q("Words"), value: overview.quran.words },
              { label: q("Roots"), value: overview.quran.roots },
              { label: q("Translations"), value: overview.quran.translations },
              { label: q("TranslationLanguages"), value: overview.quran.translationLanguages },
              { label: q("Authors"), value: overview.quran.authors },
              { label: q("VerseTranslations"), value: overview.quran.verseTranslations },
              { label: q("Transliterations"), value: overview.quran.transliterations },
            ]}
          />
          <Figures
            title={t("Hadith")}
            figures={[
              { label: h("Hadiths"), value: overview.hadith.hadiths },
              { label: h("Chains"), value: overview.hadith.chains },
              { label: h("Books"), value: overview.hadith.books },
              { label: h("Categories"), value: overview.hadith.categories },
              { label: h("Narrators"), value: overview.hadith.narrators },
              { label: h("Scholars"), value: overview.hadith.scholars },
              { label: h("Statements"), value: overview.hadith.statements },
              { label: h("Topics"), value: overview.hadith.topics },
              { label: h("MeaningGroups"), value: overview.hadith.meaningGroups },
              { label: h("QuranQuotes"), value: overview.hadith.quranQuotes },
            ]}
          />
        </div>
      ) : (
        <Unavailable />
      )}
    </Section>
  );
};

export default OverviewSection;

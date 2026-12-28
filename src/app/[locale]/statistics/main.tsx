"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import PageBreadcrumbs from "@/components/Page/PageBreadcrumbs";
import OverviewSection from "@/app/[locale]/statistics/components/OverviewSection";
import QuranSection from "@/app/[locale]/statistics/components/QuranSection";
import HadithSection from "@/app/[locale]/statistics/components/HadithSection";
import UsageSection from "@/app/[locale]/statistics/components/UsageSection";
import {
  THadithStatistics,
  TLibraryOverview,
  TQuranStatistics,
  TUsageStatistics,
} from "@/dto/Statistics";

export type StatisticsProps = {
  overview: TLibraryOverview | null;
  quran: TQuranStatistics | null;
  hadith: THadithStatistics | null;
  usage: TUsageStatistics | null;
};

const Main: React.FC<StatisticsProps> = ({ overview, quran, hadith, usage }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Statistics");

  const updatedAt = [overview, quran, hadith, usage]
    .flatMap((section) => (section ? [section.generatedAt] : []))
    .sort()
    .at(-1);

  return (
    <PageShell size="xl" className="gap-16">
      <div className="flex flex-col gap-10">
        <PageBreadcrumbs items={[{ label: t("Breadcrumb") }]} />
        <PageHeader
          eyebrow={t("Eyebrow")}
          title={t("Title")}
          description={t("Description")}
          actions={
            updatedAt && (
              <span className="text-sm text-muted-foreground">
                {t("UpdatedAt", {
                  date: new Date(updatedAt).toLocaleDateString(locale, {
                    dateStyle: "long",
                    timeZone: "UTC",
                  }),
                })}
              </span>
            )
          }
        />
      </div>

      <UsageSection usage={usage} />
      <OverviewSection overview={overview} />
      <QuranSection statistics={quran} />
      <HadithSection statistics={hadith} />
    </PageShell>
  );
};

export default Main;

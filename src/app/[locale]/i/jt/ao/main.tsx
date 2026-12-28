"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { TJarhTadilOverview } from "@/dto/Islam/JarhTadil/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import LoadingLink from "@/components/LoadingLink";
import JarhTadilBreadcrumbs from "@/app/[locale]/i/jt/ao/components/Breadcrumbs";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import Distribution from "@/app/[locale]/i/h/ao/components/Distribution";
import ExploreNav from "@/app/[locale]/i/h/ao/components/ExploreNav";
import { NarratorGrid } from "@/app/[locale]/i/h/ao/components/NarratorLink";
import VerdictNote from "@/app/[locale]/i/h/ao/components/VerdictNote";
import SourceNote from "@/app/[locale]/i/h/ao/components/SourceNote";

const PREVIEW = 8;

type Props = { overview: TJarhTadilOverview };

const Main: React.FC<Props> = ({ overview }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.JarhTadil");
  const ht = useTranslations("Pages.Islam.Hadith");
  const c = overview.counts;
  const n = (v: number) => v.toLocaleString(locale);
  const base = `/${locale}/i/jt/ao`;

  const seeAll = (href: string) => (
    <LoadingLink href={href} className="text-sm text-muted-foreground hover:text-foreground">
      {ht("Common.ShowAll")} →
    </LoadingLink>
  );

  return (
    <PageShell size="md">
      <JarhTadilBreadcrumbs />

      <PageHeader
        eyebrow={t("Corpus.Eyebrow")}
        title={t("Corpus.Title")}
        native="الجرح والتعديل"
        nativeClassName="font-arabic"
        description={t("Corpus.Description")}
      />

      <Section title={t("Corpus.RankDistribution")}>
        <Distribution items={overview.rankDistribution} kind="rank" hrefFor={(code) => `${base}/narrator?rank=${code}`} />
        <VerdictNote kind="rank" />
      </Section>

      <ExploreNav
        items={[
          { href: `${base}/narrator`, title: t("Corpus.Explore.Narrators.Title"), count: n(c.narrators) },
          { href: `${base}/scholar`, title: t("Corpus.Explore.Scholars.Title"), count: n(c.scholars) },
        ]}
      />

      <Section title={t("Corpus.TopNarrators")} actions={seeAll(`${base}/narrator`)}>
        <NarratorGrid
          unit="hadiths"
          items={overview.topNarrators.slice(0, PREVIEW).map((narrator) => ({ narrator, count: narrator.hadithCount }))}
        />
      </Section>

      <Section title={t("Corpus.TopScholars")} actions={seeAll(`${base}/scholar`)}>
        <div dir="rtl" className="grid gap-x-12 sm:grid-cols-2">
          {overview.topScholars.slice(0, PREVIEW).map((s) => (
            <LoadingLink
              key={s.id}
              href={`${base}/scholar/${s.id}`}
              className="group flex items-baseline justify-between gap-4 py-2.5"
            >
              <span className="min-w-0 truncate font-arabic text-lg group-hover:underline">{s.knownAs}</span>
              <span dir="ltr" className="shrink-0 text-sm tabular-nums text-muted-foreground">
                {ht("Scholars.StatementCount", { count: s.statementCount })}
              </span>
            </LoadingLink>
          ))}
        </div>
      </Section>

      <SourceNote />
    </PageShell>
  );
};

export default Main;

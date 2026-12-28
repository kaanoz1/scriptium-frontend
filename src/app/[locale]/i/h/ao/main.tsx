"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { TCorpusOverview } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import LoadingLink from "@/components/LoadingLink";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import SearchForm from "@/app/[locale]/i/h/ao/components/SearchForm";
import BookBrowser from "@/app/[locale]/i/h/ao/components/BookBrowser";
import Disclosure, { DisclosureGroup } from "@/app/[locale]/i/h/ao/components/Disclosure";
import ExploreNav from "@/app/[locale]/i/h/ao/components/ExploreNav";
import StatLine from "@/app/[locale]/i/h/ao/components/StatLine";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import Distribution from "@/app/[locale]/i/h/ao/components/Distribution";
import { NarratorGrid } from "@/app/[locale]/i/h/ao/components/NarratorLink";
import VerdictNote from "@/app/[locale]/i/h/ao/components/VerdictNote";
import SourceNote from "@/app/[locale]/i/h/ao/components/SourceNote";

type Props = { overview: TCorpusOverview };

const Main: React.FC<Props> = ({ overview }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const c = overview.counts;
  const n = (v: number) => v.toLocaleString(locale);
  const base = `/${locale}/i/h/ao`;
  const rijal = `/${locale}/i/jt/ao`;

  return (
    <PageShell size="md">
      <HadithBreadcrumbs />

      <PageHeader
        eyebrow={t("Corpus.Eyebrow")}
        title={t("Corpus.Title")}
        native="موسوعة الحديث الشريف"
        nativeClassName="font-arabic"
        description={t("Corpus.Description")}
      />

      <Section title={t("Corpus.GradeDistribution")}>
        <Distribution items={overview.gradeDistribution} kind="grade" />
        <VerdictNote kind="grade" />
      </Section>

      <div className="flex flex-col gap-5">
        <SearchForm compact />
        <StatLine
          items={[
            { label: t("Common.Hadiths"), value: n(c.hadiths) },
            { label: t("Common.Chains"), value: n(c.chains) },
            { label: t("Common.Books"), value: n(c.books) },
          ]}
        />
      </div>

      <ExploreNav
        items={[
          { href: `${rijal}/narrator`, title: t("Corpus.Explore.Narrators.Title"), count: n(c.narrators) },
          { href: `${rijal}/scholar`, title: t("Corpus.Explore.Scholars.Title"), count: n(c.scholars) },
          { href: `${base}/topic`, title: t("Corpus.Explore.Topics.Title"), count: n(c.topics) },
        ]}
      />

      <Section id="books" title={t("Common.Books")}>
        <BookBrowser categories={overview.categories} />
      </Section>

      <DisclosureGroup>
        <Disclosure title={t("Common.Topics")} meta={n(overview.rootTopics.length)}>
          <div dir="rtl" className="grid gap-x-12 sm:grid-cols-2">
            {overview.rootTopics.map((tp) => (
              <LoadingLink
                key={tp.id}
                href={`${base}/topic/${tp.id}`}
                className="group flex items-baseline justify-between gap-4 py-2"
              >
                <span className="font-arabic text-lg group-hover:underline">{tp.name}</span>
                <span dir="ltr" className="shrink-0 text-sm tabular-nums text-muted-foreground">
                  {t("Topics.Subtopics", { count: tp.descendantCount })}
                </span>
              </LoadingLink>
            ))}
          </div>
        </Disclosure>
        <Disclosure title={t("Corpus.TopNarrators")}>
          <NarratorGrid unit="hadiths" items={overview.topNarrators.map((narrator) => ({ narrator, count: narrator.hadithCount }))} />
        </Disclosure>
      </DisclosureGroup>

      <SourceNote />
    </PageShell>
  );
};

export default Main;

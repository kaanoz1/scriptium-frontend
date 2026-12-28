"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { THadithListItem, TIsnadGraph, TMeaningGroupComplete, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import Disclosure, { DisclosureGroup } from "@/app/[locale]/i/h/ao/components/Disclosure";
import Distribution from "@/app/[locale]/i/h/ao/components/Distribution";
import StatLine from "@/app/[locale]/i/h/ao/components/StatLine";
import TopicPaths from "@/app/[locale]/i/h/ao/components/TopicPaths";
import HadithFilters from "@/app/[locale]/i/h/ao/components/HadithFilters";
import HadithList from "@/app/[locale]/i/h/ao/components/HadithList";
import IsnadTree from "@/app/[locale]/i/h/ao/components/IsnadTree";
import { NarratorGrid } from "@/app/[locale]/i/h/ao/components/NarratorLink";
import ReadingText from "@/app/[locale]/i/h/ao/components/ReadingText";
import SourceNote from "@/app/[locale]/i/h/ao/components/SourceNote";
import { GradeBadge, ToneLabel } from "@/app/[locale]/i/h/ao/components/Badges";

type Props = {
  group: TMeaningGroupComplete;
  hadiths: TPaged<THadithListItem>;
  isnad: TIsnadGraph | null;
};

const Main: React.FC<Props> = ({ group, hadiths, isnad }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const g = group.group;
  const base = `/${locale}/i/h/ao`;
  const n = (v: number) => v.toLocaleString(locale);

  return (
    <PageShell size="md">
      <HadithBreadcrumbs items={[{ label: t("Group.Breadcrumb") }]} />

      <header className="flex flex-col gap-6">
        <ReadingText as="h1" scale={1.3} className="leading-loose">{g.text}</ReadingText>
        <div dir="rtl" className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <GradeBadge grade={g.grade} size="md" />
          {g.isQudsi && <ToneLabel tone="gold" label={t("Types.Qudsi")} />}
        </div>
        <StatLine
          items={[
            { label: t("Group.Narrations"), value: n(g.hadithCount) },
            { label: t("Common.Chains"), value: n(group.chainCount) },
            { label: t("Common.Books"), value: n(group.books.length) },
          ]}
        />
      </header>

      <DisclosureGroup>
        {group.companions.length > 0 && (
          <Disclosure title={t("Group.Companions")} meta={n(g.companionCount)}>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground">{t("Group.CompanionsDescription")}</p>
              <NarratorGrid unit="chains" items={group.companions.map((c) => ({ narrator: c.narrator, count: c.chainCount }))} />
            </div>
          </Disclosure>
        )}
        {isnad && isnad.nodes.length > 0 && (
          <IsnadTree key={g.id} description={t("Isnad.GroupDescription")} graph={isnad} />
        )}
        <Disclosure title={t("Group.GradesOfNarrations")}>
          <Distribution items={group.gradeDistribution} kind="grade" hrefFor={(code) => `${base}/group/${g.id}?grade=${code}#narrations`} />
        </Disclosure>
        {group.topicPaths.length > 0 && (
          <Disclosure title={t("Common.Topics")} meta={n(group.topicPaths.length)}>
            <TopicPaths paths={group.topicPaths} />
          </Disclosure>
        )}
      </DisclosureGroup>

      <Section id="narrations" title={t("Group.Narrations")} description={t("Group.Description")}>
        <HadithList
          page={hadiths}
          anchor="narrations"
          filters={
            <HadithFilters
              books={group.books}
              gradeCodes={group.gradeDistribution.map((d) => d.code)}
              showTypes={false}
              anchor="narrations"
            />
          }
        />
      </Section>

      <SourceNote />
    </PageShell>
  );
};

export default Main;

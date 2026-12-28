"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { THadithListItem, TNarratorComplete, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import NarratorHeader from "@/app/[locale]/i/jt/ao/narrator/[id]/NarratorHeader";
import JarhTadilBreadcrumbs from "@/app/[locale]/i/jt/ao/components/Breadcrumbs";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import Disclosure, { DisclosureGroup } from "@/app/[locale]/i/h/ao/components/Disclosure";
import Distribution from "@/app/[locale]/i/h/ao/components/Distribution";
import VerdictNote from "@/app/[locale]/i/h/ao/components/VerdictNote";
import HadithFilters from "@/app/[locale]/i/h/ao/components/HadithFilters";
import HadithList from "@/app/[locale]/i/h/ao/components/HadithList";
import NarratorLinks from "@/app/[locale]/i/h/ao/components/NarratorLinks";
import StatementList from "@/app/[locale]/i/h/ao/components/StatementList";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { shortName } from "@/util/Islam/Hadith/names";

const LINK_PAGE_SIZE = 50;
const ANCHOR = "hadiths";

type Props = { narrator: TNarratorComplete; hadiths: TPaged<THadithListItem> };

const Main: React.FC<Props> = ({ narrator, hadiths }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const api = BackendApi.JarhTadilArabicOnlyController;
  const { id, gradeDistribution, statements, teachers, teacherCount, students, studentCount } = narrator;

  return (
    <PageShell size="md">
      <JarhTadilBreadcrumbs
        items={[
          { label: t("Common.Narrators"), href: `/${locale}/i/jt/ao/narrator` },
          { label: <ArabicText>{shortName(narrator)}</ArabicText> },
        ]}
      />

      <NarratorHeader narrator={narrator} />

      {gradeDistribution.length > 0 && (
        <Section title={t("Narrator.GradesOfHadiths")}>
          <Distribution items={gradeDistribution} kind="grade" />
          <VerdictNote kind="narrator" />
        </Section>
      )}

      {statements.length > 0 && (
        <Section title={t("Narrator.Statements")}>
          <StatementList statements={statements} />
        </Section>
      )}

      <DisclosureGroup>
        <Disclosure title={t("Narrator.Teachers")} meta={teacherCount.toLocaleString(locale)}>
          <NarratorLinks
            initial={teachers}
            total={teacherCount}
            load={(page) => api.narratorTeachers(id, page, LINK_PAGE_SIZE)}
          />
        </Disclosure>
        <Disclosure title={t("Narrator.Students")} meta={studentCount.toLocaleString(locale)}>
          <NarratorLinks
            initial={students}
            total={studentCount}
            load={(page) => api.narratorStudents(id, page, LINK_PAGE_SIZE)}
          />
        </Disclosure>
      </DisclosureGroup>

      <Section id={ANCHOR} title={t("Narrator.Hadiths")}>
        <HadithList
          page={hadiths}
          anchor={ANCHOR}
          filters={<HadithFilters books={narrator.books} showTypes={false} anchor={ANCHOR} />}
        />
      </Section>
    </PageShell>
  );
};

export default Main;

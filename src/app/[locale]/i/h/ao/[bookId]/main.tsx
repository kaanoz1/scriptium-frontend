"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { TBookComplete, THadithListItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import Disclosure, { DisclosureGroup } from "@/app/[locale]/i/h/ao/components/Disclosure";
import VerdictNote from "@/app/[locale]/i/h/ao/components/VerdictNote";
import Distribution from "@/app/[locale]/i/h/ao/components/Distribution";
import EntityHeader from "@/app/[locale]/i/h/ao/components/EntityHeader";
import StatLine from "@/app/[locale]/i/h/ao/components/StatLine";
import HadithFilters from "@/app/[locale]/i/h/ao/components/HadithFilters";
import HadithList from "@/app/[locale]/i/h/ao/components/HadithList";
import NumberJump from "@/app/[locale]/i/h/ao/components/NumberJump";
import SearchForm from "@/app/[locale]/i/h/ao/components/SearchForm";
import { authorWithDeathYear } from "@/util/Islam/Hadith/names";

const ANCHOR = "hadiths";

type Props = { book: TBookComplete; hadiths: TPaged<THadithListItem> };

const AboutBook: React.FC<{ book: TBookComplete }> = ({ book }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const publication = [
    { label: t("Book.City"), value: book.city },
    { label: t("Book.Publisher"), value: book.publisher },
    { label: t("Book.Edition"), value: book.edition },
  ];

  return (
    <div className="flex flex-col gap-6">
      <StatLine
        items={[
          { label: t("Common.Hadiths"), value: book.hadithCount.toLocaleString(locale) },
          { label: t("Common.Chains"), value: book.chainCount.toLocaleString(locale) },
          { label: t("Book.QuranQuotes"), value: book.quranQuoteCount.toLocaleString(locale) },
          ...publication
            .filter(({ value }) => value)
            .map(({ label, value }) => ({
              label,
              value: <bdi className="font-arabic text-base">{value}</bdi>,
            })),
        ]}
      />
      <Distribution
        items={book.gradeDistribution}
        kind="grade"
        hrefFor={(code) => `/${locale}/i/h/ao/${book.id}?grade=${code}#${ANCHOR}`}
      />
      <VerdictNote kind="grade" />
    </div>
  );
};

const Main: React.FC<Props> = ({ book, hadiths }) => {
  const t = useTranslations("Pages.Islam.Hadith");

  return (
    <PageShell size="md">
      <HadithBreadcrumbs items={[{ label: <ArabicText>{book.name}</ArabicText> }]} />

      <EntityHeader eyebrow={book.category.name} title={book.name} subtitle={authorWithDeathYear(book)} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <SearchForm compact keep={{ book: String(book.id) }} placeholder={t("Book.SearchInBook")} />
        </div>
        <NumberJump book={book} />
      </div>

      <DisclosureGroup>
        <Disclosure title={t("Book.About")}>
          <AboutBook book={book} />
        </Disclosure>
      </DisclosureGroup>

      <Section id={ANCHOR} title={t("Common.Hadiths")}>
        <HadithList
          page={hadiths}
          hideBook
          anchor={ANCHOR}
          filters={
            <HadithFilters
              gradeCodes={book.gradeDistribution.map(({ code }) => code)}
              typeCodes={book.typeDistribution.map(({ code }) => code)}
              anchor={ANCHOR}
            />
          }
        />
      </Section>
    </PageShell>
  );
};

export default Main;

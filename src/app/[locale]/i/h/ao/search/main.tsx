"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { TBookCategoryWithBooks, THadithListItem, THadithSearchMode, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import LoadingLink from "@/components/LoadingLink";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import SearchForm from "@/app/[locale]/i/h/ao/components/SearchForm";
import HadithFilters from "@/app/[locale]/i/h/ao/components/HadithFilters";
import HadithList from "@/app/[locale]/i/h/ao/components/HadithList";
import { useQueryHref } from "@/app/[locale]/i/h/ao/components/useQueryHref";

type Props = {
  query: string;
  mode: THadithSearchMode;
  results: TPaged<THadithListItem> | null;
  categories: TBookCategoryWithBooks[];
  category: number | null;
  book: number | null;
};

const Main: React.FC<Props> = ({ query, mode, results, categories, category, book }) => {
  const searchParams = useSearchParams();
  const hrefWith = useQueryHref();
  const t = useTranslations("Pages.Islam.Hadith");
  const bookName = book ? categories.flatMap((c) => c.books).find((b) => b.id === book)?.name : null;

  const keep = Object.fromEntries(
    Object.entries({
      book,
      category,
      grade: searchParams.get("grade"),
      type: searchParams.get("type"),
    })
      .filter(([, value]) => value)
      .map(([key, value]) => [key, String(value)]),
  );

  return (
    <PageShell size="md">
      <HadithBreadcrumbs items={[{ label: t("Common.Search") }]} />
      <PageHeader
        eyebrow={t("Search.Eyebrow")}
        title={t("Search.Title")}
        description={t("Search.Description")}
      />
      <SearchForm key={`${query}|${mode}`} initialQuery={query} initialMode={mode} keep={keep} />

      {bookName && (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">{t("Search.InBook")}:</span>
          <ArabicText className="text-base">{bookName}</ArabicText>
          <LoadingLink href={hrefWith({ book: null })} className="text-xs text-muted-foreground underline">
            {t("Common.Clear")}
          </LoadingLink>
        </div>
      )}

      {results ? (
        <HadithList
          page={results}
          emptyText={t("Search.NoResults")}
          filters={<HadithFilters categories={book ? [] : categories} />}
        />
      ) : (
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          <li>{t("Search.Tips.Diacritics")}</li>
          <li>{t("Search.Tips.Smart")}</li>
          <li>{t("Search.Tips.Phrase")}</li>
        </ul>
      )}
    </PageShell>
  );
};

export default Main;

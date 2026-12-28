"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { TBookCategoryPlain, TBookCount } from "@/dto/Islam/Hadith/ArabicOnly";
import FilterMenu from "@/app/[locale]/i/h/ao/components/FilterMenu";
import { ToneLabel } from "@/app/[locale]/i/h/ao/components/Badges";
import { useCodeLabel } from "@/app/[locale]/i/h/ao/components/useCodeLabel";
import { useQueryHref } from "@/app/[locale]/i/h/ao/components/useQueryHref";
import { GRADE_ORDER, HADITH_TYPES } from "@/util/Islam/Hadith/Codes";

type Props = {
  gradeCodes?: number[];
  typeCodes?: number[];
  showTypes?: boolean;
  books?: TBookCount[];
  categories?: TBookCategoryPlain[];
  anchor?: string;
};

type Key = "grade" | "type" | "book" | "category";

const TYPE_CODES = Object.keys(HADITH_TYPES).map(Number);

const HadithFilters: React.FC<Props> = ({
  gradeCodes = GRADE_ORDER,
  typeCodes = TYPE_CODES,
  showTypes = true,
  books = [],
  categories = [],
  anchor,
}) => {
  const searchParams = useSearchParams();
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const hrefWith = useQueryHref(anchor);
  const gradeLabel = useCodeLabel("grade");
  const typeLabel = useCodeLabel("type");

  const option = (key: Key, value: number, label: React.ReactNode) => ({
    key: value,
    label,
    href: hrefWith({ [key]: value }),
    active: searchParams.get(key) === String(value),
  });

  return (
    <>
      {categories.length > 0 && (
        <FilterMenu
          arabic
          label={t("Common.Books")}
          allLabel={t("Search.AllCategories")}
          allHref={hrefWith({ category: null })}
          options={categories.map(({ id, name }) => option("category", id, name))}
        />
      )}
      {books.length > 1 && (
        <FilterMenu
          arabic
          label={t("Common.Books")}
          allLabel={t("Common.All")}
          allHref={hrefWith({ book: null })}
          options={books.map(({ book, count }) => ({
            ...option("book", book.id, book.name),
            count: count.toLocaleString(locale),
          }))}
        />
      )}
      <FilterMenu
        label={t("Common.Grade")}
        allLabel={t("Common.All")}
        allHref={hrefWith({ grade: null })}
        options={GRADE_ORDER.filter((code) => gradeCodes.includes(code)).map((code) => {
          const { tone, label } = gradeLabel(code);
          return option("grade", code, <ToneLabel tone={tone} label={label} />);
        })}
      />
      {showTypes && (
        <FilterMenu
          label={t("Common.Type")}
          allLabel={t("Common.All")}
          allHref={hrefWith({ type: null })}
          options={typeCodes.map((code) => {
            const { tone, label } = typeLabel(code);
            return option("type", code, <ToneLabel tone={tone} label={label} />);
          })}
        />
      )}
    </>
  );
};

export default HadithFilters;

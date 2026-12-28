"use client";

import React, { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { TBookCategoryWithBooks, TBookPlain } from "@/dto/Islam/Hadith/ArabicOnly";
import Disclosure, { DisclosureGroup } from "@/app/[locale]/i/h/ao/components/Disclosure";
import FilterInput from "@/app/[locale]/i/h/ao/components/FilterInput";
import { BOOK_COLLECTIONS, bookGenre } from "@/util/Islam/Hadith/bookGroups";
import { authorWithDeathYear } from "@/util/Islam/Hadith/names";
import { normalizeArabic } from "@/util/Islam/Hadith/normalizeArabic";

const BookGrid: React.FC<{ books: TBookPlain[] }> = ({ books }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Topics");
  return (
    <div dir="rtl" className="grid gap-x-12 gap-y-1 sm:grid-cols-2">
      {books.map((b) => (
        <LoadingLink
          key={b.id}
          href={`/${locale}/i/h/ao/${b.id}`}
          className="group flex items-baseline justify-between gap-4 py-2.5"
        >
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-arabic text-lg group-hover:underline">{b.name}</span>
            <span className="truncate font-arabic text-sm text-muted-foreground">
              {authorWithDeathYear(b)}
            </span>
          </span>
          <span dir="ltr" className="shrink-0 text-sm tabular-nums text-muted-foreground">
            {t("Narrations", { count: b.hadithCount })}
          </span>
        </LoadingLink>
      ))}
    </div>
  );
};

type BookGroupProps = {
  arabic: string;
  name?: string;
  description?: string;
  books: TBookPlain[];
  defaultOpen?: boolean;
};

const BookGroup: React.FC<BookGroupProps> = ({ arabic, name, description, books, defaultOpen }) => {
  const t = useTranslations("Pages.Islam.Hadith.Corpus");
  return (
    <Disclosure
      arabic
      defaultOpen={defaultOpen}
      title={arabic}
      subtitle={name}
      meta={<span dir="ltr">{t("BookCount", { count: books.length })}</span>}
    >
      {description && <p className="mb-4 max-w-2xl text-sm text-muted-foreground">{description}</p>}
      <BookGrid books={books} />
    </Disclosure>
  );
};

const BookBrowser: React.FC<{ categories: TBookCategoryWithBooks[] }> = ({ categories }) => {
  const t = useTranslations("Pages.Islam.Hadith");
  const [filter, setFilter] = useState("");
  const indexed = useMemo(
    () =>
      categories
        .flatMap((c) => c.books)
        .map((book) => ({ book, key: normalizeArabic(`${book.name} ${book.authorName}`) })),
    [categories],
  );
  const collections = useMemo(() => {
    const byId = new Map(indexed.map(({ book }) => [book.id, book]));
    return BOOK_COLLECTIONS.map(({ key, arabic, bookIds }) => ({
      key,
      arabic,
      books: bookIds.flatMap((id) => byId.get(id) ?? []),
    })).filter(({ books }) => books.length > 0);
  }, [indexed]);
  const needle = normalizeArabic(filter);
  const matches = needle ? indexed.filter((b) => b.key.includes(needle)).map((b) => b.book) : null;

  return (
    <div className="flex flex-col gap-4">
      <FilterInput value={filter} onChange={setFilter} label={t("Scholars.FilterPlaceholder")} />
      {matches === null ? (
        <DisclosureGroup>
          {collections.map(({ key, arabic, books }, i) => (
            <BookGroup
              key={key}
              arabic={arabic}
              name={t(`Books.Collections.${key}.Name`)}
              description={t(`Books.Collections.${key}.Description`)}
              books={books}
              defaultOpen={i === 0}
            />
          ))}
          {categories.map((c) => {
            const genre = bookGenre(c.id);
            return (
              <BookGroup
                key={c.id}
                arabic={c.name}
                name={genre && t(`Books.Genres.${genre}.Name`)}
                description={genre && t(`Books.Genres.${genre}.Description`)}
                books={c.books}
              />
            );
          })}
        </DisclosureGroup>
      ) : matches.length > 0 ? (
        <BookGrid books={matches} />
      ) : (
        <p className="py-10 text-center text-muted-foreground">{t("Common.NoResults")}</p>
      )}
    </div>
  );
};

export default BookBrowser;

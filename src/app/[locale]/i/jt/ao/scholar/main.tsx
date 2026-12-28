"use client";

import React, { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { TScholarPlain } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import { Button } from "@/components/ui/button";
import JarhTadilBreadcrumbs from "@/app/[locale]/i/jt/ao/components/Breadcrumbs";
import FilterInput from "@/app/[locale]/i/h/ao/components/FilterInput";
import PersonRow from "@/app/[locale]/i/h/ao/components/PersonRow";
import { hijri } from "@/util/Islam/Hadith/Codes";
import { normalizeArabic } from "@/util/Islam/Hadith/normalizeArabic";

const SORTS = ["Statements", "Death"] as const;
type Sort = (typeof SORTS)[number];

const STEP = 40;
const UNKNOWN_YEAR = 9999;

const byDeathYear = (a: TScholarPlain, b: TScholarPlain) =>
  (a.deathYear || UNKNOWN_YEAR) - (b.deathYear || UNKNOWN_YEAR);

const Main: React.FC<{ scholars: TScholarPlain[] }> = ({ scholars }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<Sort>("Statements");
  const [limit, setLimit] = useState(STEP);

  const indexed = useMemo(
    () =>
      scholars.map((scholar) => ({
        scholar,
        key: normalizeArabic(`${scholar.knownAs} ${scholar.name}`),
      })),
    [scholars],
  );
  const shown = useMemo(() => {
    const needle = normalizeArabic(filter);
    const found = indexed.filter(({ key }) => key.includes(needle)).map(({ scholar }) => scholar);
    return sort === "Death" ? found.sort(byDeathYear) : found;
  }, [indexed, filter, sort]);

  return (
    <PageShell size="md">
      <JarhTadilBreadcrumbs items={[{ label: t("Common.Scholars") }]} />
      <PageHeader
        eyebrow={t("Scholars.Eyebrow")}
        title={t("Scholars.Title")}
        native="أئمة الجرح والتعديل"
        nativeClassName="font-arabic"
        description={t("Scholars.Description")}
      />
      <div className="flex flex-col">
        <FilterInput
          value={filter}
          onChange={(value) => {
            setFilter(value);
            setLimit(STEP);
          }}
          label={t("Scholars.FilterPlaceholder")}
        />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border/60 py-4 text-sm">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {SORTS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sort === s}
                onClick={() => setSort(s)}
                className={
                  sort === s
                    ? "font-medium underline underline-offset-4"
                    : "text-muted-foreground hover:text-foreground"
                }
              >
                {t(`Scholars.Sort.${s}`)}
              </button>
            ))}
          </div>
          <span className="tabular-nums text-muted-foreground">
            {t("Scholars.Count", { count: shown.length })}
          </span>
        </div>
        <ul className="flex flex-col divide-y divide-border/60">
          {shown.slice(0, limit).map((s) => {
            const died = hijri(s.deathYear, t("Common.AH"));
            return (
              <li key={s.id}>
                <PersonRow
                  href={`/${locale}/i/jt/ao/scholar/${s.id}`}
                  name={s.knownAs}
                  fullName={s.name !== s.knownAs ? s.name : undefined}
                  facts={[
                    died && t("Common.DiedIn", { year: died }),
                    t("Scholars.StatementCount", { count: s.statementCount }),
                  ]}
                />
              </li>
            );
          })}
        </ul>
        {shown.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">{t("Common.NoResults")}</p>
        )}
        {shown.length > limit && (
          <Button variant="ghost" onClick={() => setLimit((l) => l + STEP)} className="mt-6 self-center">
            {t("Common.LoadMore", { shown: limit, total: shown.length })}
          </Button>
        )}
      </div>
    </PageShell>
  );
};

export default Main;

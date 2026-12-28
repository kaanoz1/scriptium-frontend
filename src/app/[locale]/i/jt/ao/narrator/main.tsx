"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { TNarratorPlain, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import ArabicInput from "@/components/ArabicInput";
import { useLoadingRouter } from "@/context/LoadingContext";
import JarhTadilBreadcrumbs from "@/app/[locale]/i/jt/ao/components/Breadcrumbs";
import FilterMenu from "@/app/[locale]/i/h/ao/components/FilterMenu";
import VerdictNote from "@/app/[locale]/i/h/ao/components/VerdictNote";
import Pagination from "@/app/[locale]/i/h/ao/components/Pagination";
import PersonRow from "@/app/[locale]/i/h/ao/components/PersonRow";
import SearchButton from "@/app/[locale]/i/h/ao/components/SearchButton";
import { useQueryHref } from "@/app/[locale]/i/h/ao/components/useQueryHref";
import { RankBadge, ToneLabel } from "@/app/[locale]/i/h/ao/components/Badges";
import { hijri, NARRATOR_RANKS } from "@/util/Islam/Hadith/Codes";
import { fullNameIfDifferent, shortName } from "@/util/Islam/Hadith/names";

type Props = { page: TPaged<TNarratorPlain>; query: string; rank: number | null };

const Main: React.FC<Props> = ({ page, query, rank }) => {
  const locale = useLocale();
  const router = useLoadingRouter();
  const t = useTranslations("Pages.Islam.Hadith");
  const hrefWith = useQueryHref();
  const [input, setInput] = useState(query);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(hrefWith({ q: input.trim() || null }));
  };

  const ranks = Object.entries(NARRATOR_RANKS)
    .filter(([code]) => code !== "0")
    .map(([code, info]) => ({
      key: code,
      label: <ToneLabel tone={info.tone} label={t(`Ranks.${info.key}`)} />,
      href: hrefWith({ rank: code }),
      active: rank === Number(code),
    }));

  return (
    <PageShell size="md">
      <JarhTadilBreadcrumbs items={[{ label: t("Common.Narrators") }]} />
      <PageHeader
        eyebrow={t("Narrators.Eyebrow")}
        title={t("Narrators.Title")}
        native="رجال الحديث"
        nativeClassName="font-arabic"
        description={t("Narrators.Description")}
      />

      <div className="flex flex-col">
        <form onSubmit={submit} className="mb-4" role="search">
          <ArabicInput value={input} onChange={setInput} placeholder={t("Narrators.SearchPlaceholder")}>
            <SearchButton />
          </ArabicInput>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
          <FilterMenu
            label={t("Common.Rank")}
            allLabel={t("Common.All")}
            allHref={hrefWith({ rank: null })}
            options={ranks}
          />
          <span className="text-sm tabular-nums text-muted-foreground">
            {t("Narrators.Found", { count: page.totalCount })}
          </span>
        </div>

        <div className="pt-4">
          <VerdictNote kind="rank" />
        </div>

        {page.items.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">{t("Common.NoResults")}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-border/60">
            {page.items.map((narrator) => {
              const died = hijri(narrator.deathYear, t("Common.AH"));
              return (
                <li key={narrator.id}>
                  <PersonRow
                    href={`/${locale}/i/jt/ao/narrator/${narrator.id}`}
                    name={shortName(narrator)}
                    fullName={fullNameIfDifferent(narrator)}
                    facts={[
                      died && t("Common.DiedIn", { year: died }),
                      t("Narrators.HadithCount", { count: narrator.hadithCount }),
                    ]}
                    badge={<RankBadge rankNo={narrator.rankNo} rank={narrator.rank} />}
                  />
                </li>
              );
            })}
          </ul>
        )}

        <Pagination page={page.page} pageSize={page.pageSize} totalCount={page.totalCount} className="pt-8" />
      </div>
    </PageShell>
  );
};

export default Main;

"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { TPaged, TScholarComplete, TStatementWithNarrator } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import LoadingLink from "@/components/LoadingLink";
import JarhTadilBreadcrumbs from "@/app/[locale]/i/jt/ao/components/Breadcrumbs";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import EntityHeader from "@/app/[locale]/i/h/ao/components/EntityHeader";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import StatLine from "@/app/[locale]/i/h/ao/components/StatLine";
import Pagination from "@/app/[locale]/i/h/ao/components/Pagination";
import { RankBadge } from "@/app/[locale]/i/h/ao/components/Badges";
import { hijri } from "@/util/Islam/Hadith/Codes";
import { shortName } from "@/util/Islam/Hadith/names";

type Props = { scholar: TScholarComplete; statements: TPaged<TStatementWithNarrator> };

const Main: React.FC<Props> = ({ scholar: s, statements }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const died = hijri(s.deathYear, t("Common.AH"));
  const notes = [s.nickname, s.title, s.notes]
    .filter((text) => text && text !== s.knownAs && text !== s.name)
    .join(" · ");
  const facts = [
    { label: t("Common.Statements"), value: s.statementCount.toLocaleString(locale) },
    ...(died ? [{ label: t("Narrator.Died"), value: died }] : []),
    ...(s.generation > 0 ? [{ label: t("Narrator.Generation"), value: s.generation }] : []),
  ];

  return (
    <PageShell size="md">
      <JarhTadilBreadcrumbs
        items={[
          { label: t("Common.Scholars"), href: `/${locale}/i/jt/ao/scholar` },
          { label: <ArabicText>{s.knownAs}</ArabicText> },
        ]}
      />
      <EntityHeader
        eyebrow={s.rankNo > 0 && <RankBadge rankNo={s.rankNo} rank={s.rank} size="md" />}
        title={s.knownAs}
        subtitle={s.name}
      >
        <StatLine items={facts} />
        {notes && <p dir="rtl" className="font-arabic text-lg text-muted-foreground">{notes}</p>}
      </EntityHeader>
      <Section id="statements" title={t("Scholar.Statements")}>
        <ul dir="rtl" className="flex flex-col divide-y divide-border/60 border-t border-border/60">
          {statements.items.map((st) => (
            <li key={st.id} className="flex flex-col gap-1.5 py-5">
              <span className="font-arabic text-xl leading-relaxed">{st.text}</span>
              <LoadingLink
                href={`/${locale}/i/jt/ao/narrator/${st.narrator.id}`}
                className="flex w-fit flex-wrap items-baseline gap-x-4 text-muted-foreground hover:text-foreground"
              >
                <span className="font-arabic text-base">{shortName(st.narrator)}</span>
                <RankBadge rankNo={st.narrator.rankNo} />
              </LoadingLink>
            </li>
          ))}
        </ul>
        <Pagination page={statements.page} pageSize={statements.pageSize} totalCount={statements.totalCount} anchor="statements" />
      </Section>
    </PageShell>
  );
};

export default Main;

"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { HadithComplete } from "@/classes/Islam/Hadith/ArabicOnly/HadithComplete";
import PageShell from "@/components/Page/PageShell";
import LoadingLink from "@/components/LoadingLink";
import HadithChains from "@/app/[locale]/i/h/ao/components/HadithChains";
import HadithListRow from "@/app/[locale]/i/h/ao/components/HadithListRow";
import HadithText from "@/app/[locale]/i/h/ao/components/HadithText";
import HadithToolbar from "@/app/[locale]/i/h/ao/components/HadithToolbar";
import QuranQuotes from "@/app/[locale]/i/h/ao/components/QuranQuotes";
import Section from "@/app/[locale]/i/h/ao/components/Section";
import { GradeBadge, TypeBadge } from "@/app/[locale]/i/h/ao/components/Badges";

const NARRATION_PREVIEW = 3;

const Main: React.FC<{ hadith: HadithComplete }> = ({ hadith }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Hadith");
  const { book, number, grade, type, quotes, meaningGroup, otherNarrations } = hadith.data;
  const base = `/${locale}/i/h/ao`;

  return (
    <PageShell size="md">
      <HadithToolbar hadith={hadith} />

      <article className="flex animate-in flex-col gap-8 fade-in duration-500">
        <header dir="rtl" className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h1 lang="ar">
            <LoadingLink href={`${base}/${book.id}`} className="flex items-baseline gap-3 hover:underline">
              <span className="font-arabic text-2xl md:text-3xl">{book.name}</span>
              <span className="text-lg tabular-nums text-muted-foreground">{number}</span>
            </LoadingLink>
          </h1>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <GradeBadge grade={grade} size="md" />
            <TypeBadge type={type} size="md" />
          </div>
        </header>
        <HadithText hadith={hadith} />
        <QuranQuotes quotes={quotes} />
      </article>

      <HadithChains hadith={hadith} />

      {meaningGroup && (
        <Section
          title={t("OtherNarrations")}
          actions={
            <LoadingLink
              href={`${base}/group/${meaningGroup.id}`}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("OpenGroup")} ({meaningGroup.hadithCount.toLocaleString(locale)}) →
            </LoadingLink>
          }
        >
          <div className="flex flex-col divide-y divide-border/60">
            {otherNarrations.slice(0, NARRATION_PREVIEW).map((narration) => (
              <HadithListRow key={narration.id} item={narration} />
            ))}
          </div>
        </Section>
      )}
    </PageShell>
  );
};

export default Main;

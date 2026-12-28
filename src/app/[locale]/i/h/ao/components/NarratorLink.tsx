"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { TNarratorPlain } from "@/dto/Islam/Hadith/ArabicOnly";
import { RankDot } from "@/app/[locale]/i/h/ao/components/Badges";
import { useCodeLabel } from "@/app/[locale]/i/h/ao/components/useCodeLabel";
import { shortName } from "@/util/Islam/Hadith/names";

type Unit = "hadiths" | "chains";

type Props = {
  narrator: TNarratorPlain;
  count: number;
  unit: Unit;
};

const NarratorLink: React.FC<Props> = ({ narrator, count, unit }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const rank = useCodeLabel("rank")(narrator.rankNo).label;

  return (
    <LoadingLink
      dir="rtl"
      href={`/${locale}/i/jt/ao/narrator/${narrator.id}`}
      title={`${narrator.name} · ${rank}`}
      className="group flex items-center gap-3 py-2.5"
    >
      <RankDot rankNo={narrator.rankNo} />
      <span className="sr-only">{rank}</span>
      <span className="min-w-0 flex-1 truncate font-arabic text-lg group-hover:underline">
        {shortName(narrator)}
      </span>
      <span dir="ltr" className="shrink-0 text-sm tabular-nums text-muted-foreground">
        {t(unit === "chains" ? "Isnad.NodeChains" : "Narrators.HadithCount", { count })}
      </span>
    </LoadingLink>
  );
};

export default NarratorLink;

export const NarratorGrid: React.FC<{ items: Omit<Props, "unit">[]; unit: Unit }> = ({ items, unit }) => (
  <div dir="rtl" className="grid gap-x-12 sm:grid-cols-2">
    {items.map((item) => (
      <NarratorLink key={item.narrator.id} {...item} unit={unit} />
    ))}
  </div>
);

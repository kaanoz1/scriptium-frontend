"use client";

import React from "react";
import { useTranslations } from "next-intl";
import ResultItem from "@/components/Navbar/results/ResultItem";
import { hijri } from "@/util/Islam/Hadith/Codes";

type Props = {
  value: string;
  shortName: string;
  fullName: string;
  deathYear: number | null;
  badge?: React.ReactNode;
  onSelect: () => void;
};

const PersonResult: React.FC<Props> = ({ value, shortName, fullName, deathYear, badge, onSelect }) => {
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const died = hijri(deathYear, t("AH"));

  return (
    <ResultItem value={value} onSelect={onSelect} className="flex flex-col items-stretch gap-1">
      <span dir="rtl" className="flex items-baseline gap-3">
        <span lang="ar" className="truncate font-arabic text-lg leading-snug">
          {shortName || fullName}
        </span>
        <span dir="ltr" className="mr-auto flex shrink-0 items-baseline gap-3 text-xs tabular-nums text-muted-foreground">
          {died && <span>{t("DiedIn", { year: died })}</span>}
          {badge}
        </span>
      </span>
      {shortName && shortName !== fullName && (
        <span dir="rtl" lang="ar" className="truncate font-arabic text-sm text-muted-foreground">
          {fullName}
        </span>
      )}
    </ResultItem>
  );
};

export default PersonResult;

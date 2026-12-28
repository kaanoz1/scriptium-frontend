"use client";

import React from "react";
import { useLocale } from "next-intl";
import { GradeBadge } from "@/app/[locale]/i/h/ao/components/Badges";
import Excerpt from "@/components/Navbar/results/Excerpt";
import ResultItem from "@/components/Navbar/results/ResultItem";
import { THadithListItem } from "@/dto/Islam/Hadith/ArabicOnly";

type Props = {
  hadith: THadithListItem;
  onSelect: (path: string) => void;
};

const MAX_LENGTH = 180;

const HadithResult: React.FC<Props> = ({ hadith, onSelect }) => {
  const locale = useLocale();

  return (
    <ResultItem
      value={`hadith-${hadith.id}`}
      onSelect={() => onSelect(`i/h/ao/${hadith.book.id}/${hadith.number}`)}
      className="flex flex-col items-stretch gap-1.5"
    >
      <span dir="rtl" lang="ar" className="line-clamp-2 font-arabic text-base leading-loose">
        <Excerpt text={hadith.matn} ranges={hadith.highlights ?? []} maxLength={MAX_LENGTH} />
      </span>
      <span dir="rtl" className="flex items-baseline gap-2 text-muted-foreground">
        <span className="truncate font-arabic text-sm">{hadith.book.name}</span>
        <span className="text-xs tabular-nums">{hadith.number.toLocaleString(locale)}</span>
        <GradeBadge grade={hadith.grade} className="mr-auto text-xs" />
      </span>
    </ResultItem>
  );
};

export default HadithResult;

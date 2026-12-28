"use client";

import React from "react";
import { useLocale } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { THadithListItem } from "@/dto/Islam/Hadith/ArabicOnly";
import { GradeBadge, TypeBadge } from "@/app/[locale]/i/h/ao/components/Badges";
import HighlightedText from "@/app/[locale]/i/h/ao/components/HighlightedText";
import ReadingText from "@/app/[locale]/i/h/ao/components/ReadingText";
import { typeInfo } from "@/util/Islam/Hadith/Codes";

type Props = {
  item: THadithListItem;
  hideBook?: boolean;
};

const HadithListRow: React.FC<Props> = ({ item, hideBook }) => {
  const locale = useLocale();

  return (
    <LoadingLink
      href={`/${locale}/i/h/ao/${item.book.id}/${item.number}`}
      className="group flex flex-col gap-3 py-6"
    >
      <ReadingText
        scale={0.85}
        minSize={16}
        className="text-pretty leading-loose transition-colors group-hover:text-foreground/70"
      >
        <HighlightedText text={item.matn} ranges={item.highlights} />
        {item.matnTruncated && <span className="text-muted-foreground"> …</span>}
      </ReadingText>
      <div dir="rtl" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="flex min-w-0 items-baseline gap-2">
          {!hideBook && <span className="truncate font-arabic text-base">{item.book.name}</span>}
          <span className="tabular-nums">{item.number.toLocaleString(locale)}</span>
        </span>
        <GradeBadge grade={item.grade} />
        {typeInfo(item.type).key !== "Marfu" && <TypeBadge type={item.type} />}
      </div>
    </LoadingLink>
  );
};

export default HadithListRow;

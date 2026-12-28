"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { Button } from "@/components/ui/button";
import { TNarratorComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import { cn } from "@/lib/utils";
import { hijri } from "@/util/Islam/Hadith/Codes";

const PREVIEW_COUNT = 5;

const StatementList: React.FC<{ statements: TNarratorComplete["statements"] }> = ({ statements }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const [isShowingAll, setIsShowingAll] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <ul dir="rtl" className="flex flex-col divide-y divide-border/60">
        {statements.map(({ id, text, scholar }, i) => (
          <li
            key={id}
            className={cn("flex flex-col gap-1 py-4", !isShowingAll && i >= PREVIEW_COUNT && "hidden")}
          >
            <span className="font-arabic text-xl leading-relaxed">{text}</span>
            <LoadingLink
              href={`/${locale}/i/jt/ao/scholar/${scholar.id}`}
              className="flex w-fit items-baseline gap-2 text-muted-foreground hover:text-foreground"
            >
              <span className="font-arabic text-base">{scholar.knownAs}</span>
              <bdi className="text-xs tabular-nums">{hijri(scholar.deathYear, t("AH"))}</bdi>
            </LoadingLink>
          </li>
        ))}
      </ul>
      {!isShowingAll && statements.length > PREVIEW_COUNT && (
        <Button variant="ghost" onClick={() => setIsShowingAll(true)} className="self-center">
          {t("ShowAll")} ({statements.length.toLocaleString(locale)})
        </Button>
      )}
    </div>
  );
};

export default StatementList;

"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuLanguages } from "react-icons/lu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ArabicOnlyBadge: React.FC = () => {
  const t = useTranslations("Pages.Islam.Hadith.Quran");

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          className="inline-flex cursor-help items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300"
        >
          <LuLanguages size={12} />
          {t("ArabicOnly")}
        </span>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs text-center">
        {t("ArabicOnlyHint")}
      </TooltipContent>
    </Tooltip>
  );
};

export default ArabicOnlyBadge;

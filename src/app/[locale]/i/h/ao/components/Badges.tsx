"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import { CodeLabel, useCodeLabel } from "@/app/[locale]/i/h/ao/components/useCodeLabel";
import { cn } from "@/lib/utils";
import { rankInfo, Tone, TONE_FILL, typeInfo } from "@/util/Islam/Hadith/Codes";

type StyleProps = { size?: "sm" | "md"; className?: string };

type CodeBadgeProps = StyleProps & CodeLabel & { tooltip: string };

const ToneDot: React.FC<{ tone: Tone; className?: string }> = ({ tone, className }) => (
  <span aria-hidden className={cn("size-2 shrink-0 rounded-full", TONE_FILL[tone], className)} />
);

export const ToneLabel: React.FC<{ tone: Tone; label: string }> = ({ tone, label }) => (
  <span className="inline-flex items-center gap-2">
    <ToneDot tone={tone} />
    {label}
  </span>
);

const CodeBadge: React.FC<CodeBadgeProps> = ({ tone, arabic, label, tooltip, size = "sm", className }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <span dir="ltr" className={cn("inline-flex shrink-0 items-baseline gap-2 font-sans text-sm", className)}>
        <ToneLabel tone={tone} label={label} />
        {size === "md" && <ArabicText className="text-base text-muted-foreground">{arabic}</ArabicText>}
      </span>
    </TooltipTrigger>
    <TooltipContent className="flex max-w-xs flex-col items-center gap-1 text-center">
      {size === "sm" && <ArabicText className="text-sm">{arabic}</ArabicText>}
      {tooltip}
    </TooltipContent>
  </Tooltip>
);

export const GradeBadge: React.FC<StyleProps & { grade: number }> = ({ grade, ...style }) => {
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const labelOf = useCodeLabel("grade");
  return <CodeBadge {...labelOf(grade)} tooltip={t("GradeTooltip")} {...style} />;
};

export const TypeBadge: React.FC<StyleProps & { type: number }> = ({ type, ...style }) => {
  const t = useTranslations("Pages.Islam.Hadith.TypeDescriptions");
  const labelOf = useCodeLabel("type");
  return <CodeBadge {...labelOf(type)} tooltip={t(typeInfo(type).key)} {...style} />;
};

export const RankBadge: React.FC<StyleProps & { rankNo: number; rank?: string | null }> = ({
  rankNo,
  rank,
  ...style
}) => {
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const label = useCodeLabel("rank")(rankNo);
  return (
    <CodeBadge {...label} arabic={rank || label.arabic} tooltip={t("RankTooltip")} {...style} />
  );
};

export const RankDot: React.FC<{ rankNo: number }> = ({ rankNo }) => (
  <ToneDot tone={rankInfo(rankNo).tone} className="inline-block" />
);

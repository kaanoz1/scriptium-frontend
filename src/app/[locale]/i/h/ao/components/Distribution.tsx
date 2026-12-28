"use client";

import React from "react";
import { useLocale } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { TCodeCount } from "@/dto/Islam/Hadith/ArabicOnly";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CodeKind, useCodeLabel } from "@/app/[locale]/i/h/ao/components/useCodeLabel";
import { cn } from "@/lib/utils";
import { GRADE_ORDER, TONE_FILL } from "@/util/Islam/Hadith/Codes";

type Props = {
  items: TCodeCount[];
  kind: CodeKind;
  hrefFor?: (code: number) => string;
};

const positionOf = (kind: CodeKind, code: number): number =>
  kind === "grade" ? GRADE_ORDER.indexOf(code) : code;

const Distribution: React.FC<Props> = ({ items, kind, hrefFor }) => {
  const locale = useLocale();
  const labelOf = useCodeLabel(kind);
  const total = items.reduce((sum, { count }) => sum + count, 0);
  if (total === 0) return null;

  const parts = [...items]
    .sort((a, b) => positionOf(kind, a.code) - positionOf(kind, b.code))
    .map(({ code, count }) => {
      const { label, tone } = labelOf(code);
      return {
        code,
        label,
        fill: TONE_FILL[tone],
        percent: (count / total) * 100,
        count: count.toLocaleString(locale),
      };
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
        {parts.map(({ code, label, fill, percent, count }) => (
          <Tooltip key={code}>
            <TooltipTrigger asChild>
              <div className={cn("h-full", fill)} style={{ width: `${percent}%` }} />
            </TooltipTrigger>
            <TooltipContent>
              {label}: {count} ({percent.toFixed(1)}%)
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {parts.map(({ code, label, fill, count }) => {
          const content = (
            <>
              <span className={cn("h-2 w-2 rounded-full", fill)} />
              <span>{label}</span>
              <span className="tabular-nums text-muted-foreground">{count}</span>
            </>
          );
          return (
            <li key={code}>
              {hrefFor ? (
                <LoadingLink href={hrefFor(code)} className="flex items-center gap-1.5 hover:underline">
                  {content}
                </LoadingLink>
              ) : (
                <span className="flex items-center gap-1.5">{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Distribution;

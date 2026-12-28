import React from "react";
import { BAR_TONES, BarTone } from "@/app/[locale]/statistics/components/barTones";
import { cn } from "@/lib/utils";

type Props = {
  label: React.ReactNode;
  detail?: React.ReactNode;
  valueLabel: string;
  share: number;
  tone: BarTone;
  rtl: boolean;
};

const MIN_WIDTH_PERCENT = 0.5;

const BarRow: React.FC<Props> = ({ label, detail, valueLabel, share, tone, rtl }) => (
  <>
    <span className={cn("flex items-baseline justify-between gap-3", rtl && "flex-row-reverse")}>
      <span dir={rtl ? "rtl" : undefined} className="flex min-w-0 items-baseline gap-2">
        <span className={cn("truncate", rtl ? "font-arabic text-lg" : "text-sm font-medium")}>
          {label}
        </span>
        {detail && <span className="shrink-0 text-xs text-muted-foreground">{detail}</span>}
      </span>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{valueLabel}</span>
    </span>
    <span className={cn("flex h-1.5", rtl && "justify-end")}>
      <span
        className={cn("h-full", rtl ? "rounded-l-full" : "rounded-r-full", BAR_TONES[tone])}
        style={{ width: `${Math.max(share * 100, MIN_WIDTH_PERCENT)}%` }}
      />
    </span>
  </>
);

export default BarRow;

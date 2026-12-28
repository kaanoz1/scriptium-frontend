"use client";

import React from "react";
import { useLocale } from "next-intl";
import ColumnReadout from "@/app/[locale]/statistics/components/ColumnReadout";
import { BAR_TONES, BarTone } from "@/app/[locale]/statistics/components/barTones";
import { useColumnSelection } from "@/app/[locale]/statistics/logic/useColumnSelection";
import { cn } from "@/lib/utils";

export type Column = {
  key: React.Key;
  value: number;
  title: string;
  detail?: string;
  href?: string;
  tick?: string;
};

type Props = {
  label: string;
  columns: Column[];
  tone: BarTone;
  wide?: boolean;
};

const ROUND_STEPS = [1, 2, 4, 6, 8, 10];

const roundedUp = (value: number): number => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(value, 1)));
  const step = ROUND_STEPS.find((s) => s * magnitude >= value) ?? 10;
  return Math.max(step * magnitude, 2);
};

const centeredAt = (index: number, length: number): React.CSSProperties => {
  const percent = ((index + 0.5) / length) * 100;
  return { left: `${percent}%`, transform: `translateX(-${percent}%)` };
};

const Gridlines: React.FC<{ max: number }> = ({ max }) => {
  const locale = useLocale();

  return [max, max / 2].map((line) => (
    <div
      key={line}
      aria-hidden
      className="absolute -left-10 right-0 border-t border-border/60"
      style={{ bottom: `${(line / max) * 100}%` }}
    >
      <span className="absolute left-0 top-0.5 text-[10px] tabular-nums text-muted-foreground">
        {line.toLocaleString(locale)}
      </span>
    </div>
  ));
};

const Ticks: React.FC<{ columns: Column[] }> = ({ columns }) => (
  <div aria-hidden className="relative h-5 text-[10px] tabular-nums text-muted-foreground">
    {columns.map(
      ({ key, tick }, i) =>
        tick && (
          <span
            key={key}
            className="absolute top-1 whitespace-nowrap"
            style={centeredAt(i, columns.length)}
          >
            {tick}
          </span>
        ),
    )}
  </div>
);

const ColumnChart: React.FC<Props> = ({ label, columns, tone, wide = false }) => {
  const { active, peak, scrollerRef, readoutRef, selectAt, selectByKey } = useColumnSelection(
    columns.map((column) => column.value),
  );
  const max = roundedUp(columns[peak].value);
  const { title, detail, href } = columns[active];

  return (
    <div ref={scrollerRef} className="overflow-x-auto">
      <div className={cn("relative flex flex-col pl-10", wide && "min-w-[44rem]")}>
        <div className="relative h-9">
          <div
            ref={readoutRef}
            aria-live="polite"
            className="absolute top-0"
            style={centeredAt(active, columns.length)}
          >
            <ColumnReadout title={title} detail={detail} href={href} />
          </div>
        </div>

        <div className="relative h-48 border-b border-border">
          <Gridlines max={max} />
          <div
            role="group"
            tabIndex={0}
            aria-label={label}
            onPointerMove={selectAt}
            onPointerDown={selectAt}
            onKeyDown={selectByKey}
            className="absolute inset-0 flex items-end rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {columns.map(({ key, value }, i) => (
              <span key={key} aria-hidden className="flex h-full min-w-0 flex-1 items-end px-px">
                <span
                  className={cn(
                    "mx-auto w-full max-w-6 rounded-t-[3px] transition-opacity",
                    BAR_TONES[tone],
                    i !== active && "opacity-55",
                  )}
                  style={{ height: `${(value / max) * 100}%`, minHeight: value > 0 ? 2 : 0 }}
                />
              </span>
            ))}
          </div>
        </div>

        <Ticks columns={columns} />
      </div>

      <ul className="sr-only">
        {columns.map((column) => (
          <li key={column.key}>{[column.title, column.detail].filter(Boolean).join(" · ")}</li>
        ))}
      </ul>
    </div>
  );
};

export default ColumnChart;

"use client";

import React from "react";
import { useTranslations } from "next-intl";
import ColumnChart from "@/app/[locale]/statistics/components/ColumnChart";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import {
  isTick,
  Period,
  PERIOD_SHAPES,
  visitBuckets,
} from "@/app/[locale]/statistics/logic/visitPeriods";
import { TPageUsage } from "@/dto/Statistics";

type Props = {
  label: string;
  visits: TPageUsage;
  period: Period;
};

const VisitChart: React.FC<Props> = ({ label, visits, period }) => {
  const t = useTranslations("Pages.Statistics.Usage");
  const format = useStatisticsFormat();
  const buckets = visitBuckets(visits.daily, visits.generatedAt, period);

  if (buckets.every((bucket) => bucket.count === 0))
    return <p className="text-sm text-muted-foreground">{t("History.Empty")}</p>;

  return (
    <ColumnChart
      label={label}
      tone="usage"
      wide={period !== "Month"}
      columns={buckets.map(({ from, to, count }, i) => ({
        key: from,
        value: count,
        title: t("Daily.Tooltip", {
          date: from === to ? format.day(from) : `${format.day(from)} – ${format.day(to)}`,
          count: format.number(count),
        }),
        tick: isTick(i, buckets.length, PERIOD_SHAPES[period].tickInterval)
          ? format.day(to)
          : undefined,
      }))}
    />
  );
};

export default VisitChart;

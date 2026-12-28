"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuArrowRight } from "react-icons/lu";
import LoadingLink from "@/components/LoadingLink";
import Panel from "@/app/[locale]/statistics/components/Panel";
import Toggle from "@/app/[locale]/statistics/components/Toggle";
import VisitChart from "@/app/[locale]/statistics/components/VisitChart";
import VisitTargetSelect from "@/app/[locale]/statistics/components/VisitTargetSelect";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { useVisits } from "@/app/[locale]/statistics/logic/useVisits";
import { Period, PERIODS } from "@/app/[locale]/statistics/logic/visitPeriods";
import { VisitTarget } from "@/app/[locale]/statistics/logic/VisitTarget";
import SectionError from "@/util/components/Error/SectionError";

type Props = {
  target: VisitTarget;
  onChange: (target: VisitTarget) => void;
};

const VisitHistory: React.FC<Props> = ({ target, onChange }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Statistics.Usage.History");
  const ut = useTranslations("Pages.Statistics.Unavailable");
  const format = useStatisticsFormat();
  const [period, setPeriod] = useState<Period>("Month");
  const { data, isError, refetch } = useVisits(target);

  const name =
    target.verse === null
      ? format.chapter(target.chapter)
      : format.verse(target.chapter, target.verse);

  return (
    <Panel
      title={t("Title")}
      description={t("Description")}
      actions={
        <Toggle
          options={PERIODS.map((p) => ({ value: p, label: t(p) }))}
          value={period}
          onChange={setPeriod}
        />
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <VisitTargetSelect target={target} onChange={onChange} />
        <LoadingLink
          href={`/${locale}/i/q/${target.path}`}
          className="inline-flex items-center gap-2 text-sm hover:underline"
        >
          <span className="font-medium">{name}</span>
          {data && (
            <span className="tabular-nums text-muted-foreground">
              {t("Total", { count: format.number(data.total) })}
            </span>
          )}
          <LuArrowRight size={14} />
        </LoadingLink>
      </div>

      <div className="min-h-[16.25rem]">
        {isError ? (
          <SectionError
            title={ut("Title")}
            description={ut("Description")}
            onRetry={() => void refetch()}
          />
        ) : data ? (
          <VisitChart
            key={`${target.path}-${period}`}
            label={`${t("Title")} · ${name}`}
            visits={data}
            period={period}
          />
        ) : (
          <div className="h-[16.25rem] animate-pulse rounded-xl bg-muted/50" />
        )}
      </div>
    </Panel>
  );
};

export default VisitHistory;

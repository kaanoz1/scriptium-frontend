"use client";

import React, { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Section, { Stat } from "@/app/[locale]/i/h/ao/components/Section";
import BarList, { BarItem } from "@/app/[locale]/statistics/components/BarList";
import ColumnChart from "@/app/[locale]/statistics/components/ColumnChart";
import Panel from "@/app/[locale]/statistics/components/Panel";
import Unavailable from "@/app/[locale]/statistics/components/Unavailable";
import VisitHistory from "@/app/[locale]/statistics/components/VisitHistory";
import { useStatisticsFormat } from "@/app/[locale]/statistics/logic/useStatisticsFormat";
import { isTick } from "@/app/[locale]/statistics/logic/visitPeriods";
import { VisitTarget } from "@/app/[locale]/statistics/logic/VisitTarget";
import { TUsageStatistics } from "@/dto/Statistics";

const TICK_INTERVAL = 7;

const mostVisited = ({ topVerses, topChapters }: TUsageStatistics): VisitTarget =>
  topVerses.length > 0
    ? VisitTarget.ofVerse(topVerses[0].chapter, topVerses[0].verse)
    : VisitTarget.ofChapter(topChapters[0]?.chapter ?? 1);

const Empty: React.FC = () => {
  const t = useTranslations("Pages.Statistics.Usage");
  return <p className="text-sm text-muted-foreground">{t("Empty")}</p>;
};

const MostRead: React.FC<{ title: string; items: BarItem[] }> = ({ title, items }) => {
  const t = useTranslations("Pages.Statistics.Usage");
  return (
    <Panel title={title} description={t("SelectHint")}>
      {items.length > 0 ? <BarList tone="usage" items={items} /> : <Empty />}
    </Panel>
  );
};

const DailyVisits: React.FC<{ usage: TUsageStatistics }> = ({ usage: { daily, windowTotal } }) => {
  const t = useTranslations("Pages.Statistics.Usage.Daily");
  const format = useStatisticsFormat();

  return (
    <Panel title={t("Title")} description={t("Description")}>
      {windowTotal > 0 ? (
        <ColumnChart
          label={t("Title")}
          tone="usage"
          columns={daily.map(({ date, count }, i) => ({
            key: date,
            value: count,
            title: t("Tooltip", { date: format.day(date), count: format.number(count) }),
            tick: isTick(i, daily.length, TICK_INTERVAL) ? format.day(date) : undefined,
          }))}
        />
      ) : (
        <Empty />
      )}
    </Panel>
  );
};

const Content: React.FC<{ usage: TUsageStatistics }> = ({ usage }) => {
  const t = useTranslations("Pages.Statistics.Usage");
  const format = useStatisticsFormat();
  const history = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState(() => mostVisited(usage));

  const selection = (candidate: VisitTarget) => ({
    selected: candidate.equals(target),
    onSelect: () => {
      setTarget(candidate);
      history.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <MostRead
          title={t("MostReadVerses.Title")}
          items={usage.topVerses.map(({ chapter, verse, count }) => ({
            key: `${chapter}:${verse}`,
            label: format.verse(chapter, verse),
            value: count,
            valueLabel: t("MostReadVerses.Count", { count: format.number(count) }),
            ...selection(VisitTarget.ofVerse(chapter, verse)),
          }))}
        />
        <MostRead
          title={t("MostReadChapters.Title")}
          items={usage.topChapters.map(({ chapter, count }) => ({
            key: chapter,
            label: format.chapter(chapter),
            value: count,
            valueLabel: t("MostReadChapters.Count", { count: format.number(count) }),
            ...selection(VisitTarget.ofChapter(chapter)),
          }))}
        />
      </div>

      <div ref={history} className="scroll-mt-28 scroll-mb-6">
        <VisitHistory target={target} onChange={setTarget} />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label={t("TotalFetches")} value={format.number(usage.totalFetches)} />
        <Stat label={t("TrackedPages")} value={format.number(usage.trackedPages)} />
        <Stat label={t("WindowTotal")} value={format.number(usage.windowTotal)} />
        <Stat label={t("DailyAverage")} value={format.number(usage.windowTotal / usage.daily.length, 1)} />
      </div>

      <DailyVisits usage={usage} />
    </div>
  );
};

const UsageSection: React.FC<{ usage: TUsageStatistics | null }> = ({ usage }) => {
  const t = useTranslations("Pages.Statistics.Usage");

  return (
    <Section title={t("Title")} description={t("Description")}>
      {usage ? <Content usage={usage} /> : <Unavailable />}
    </Section>
  );
};

export default UsageSection;

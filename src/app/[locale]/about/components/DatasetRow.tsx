"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { DatasetAssignment } from "@/app/[locale]/about/logic/DataSourceCatalog";
import DataSourceChip from "@/app/[locale]/about/components/DataSourceChip";
import { cn } from "@/lib/utils";

type Props = {
  assignment: DatasetAssignment;
  highlighted: boolean;
};

const DatasetRow: React.FC<Props> = ({ assignment, highlighted }) => {
  const t = useTranslations("Pages.About.DataSources.Datasets");

  return (
    <li
      id={assignment.key}
      className={cn(
        "flex flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6",
        highlighted &&
          "animate-pulse bg-sky-500/15 inset-shadow-[4px_0_0_var(--color-sky-500)] [animation-delay:700ms] [animation-iteration-count:2] motion-reduce:animate-none",
      )}
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold">{t(`${assignment.key}.Title`)}</span>
        <span className="text-xs text-muted-foreground">
          {t(`${assignment.key}.Description`)}
        </span>
      </div>
      <div className="flex shrink-0 flex-wrap gap-1.5 sm:justify-end">
        {assignment.sources.map((source) => (
          <DataSourceChip key={source.name} source={source} />
        ))}
      </div>
    </li>
  );
};

export default DatasetRow;

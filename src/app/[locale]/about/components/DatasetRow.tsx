"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { DatasetAssignment } from "@/app/[locale]/about/logic/DataSourceCatalog";
import DataSourceChip from "@/app/[locale]/about/components/DataSourceChip";

type Props = {
  assignment: DatasetAssignment;
};

const DatasetRow: React.FC<Props> = ({ assignment }) => {
  const t = useTranslations("Pages.About.DataSources.Datasets");

  return (
    <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold">{t(`${assignment.key}.Title`)}</span>
        <span className="text-xs text-muted-foreground">
          {t(`${assignment.key}.Description`)}
        </span>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {assignment.sources.map((source) => (
          <DataSourceChip key={source.name} source={source} />
        ))}
      </div>
    </li>
  );
};

export default DatasetRow;

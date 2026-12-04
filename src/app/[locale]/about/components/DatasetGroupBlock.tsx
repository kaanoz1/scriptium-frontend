"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { DatasetGroup } from "@/app/[locale]/about/logic/DataSourceCatalog";
import DatasetRow from "@/app/[locale]/about/components/DatasetRow";

type Props = {
  group: DatasetGroup;
};

const DatasetGroupBlock: React.FC<Props> = ({ group }) => {
  const t = useTranslations("Pages.About.DataSources.Groups");

  return (
    <div className="flex flex-col">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {t(group.key)}
      </h3>
      <ul className="divide-y divide-border/50">
        {group.assignments.map((assignment) => (
          <DatasetRow key={assignment.key} assignment={assignment} />
        ))}
      </ul>
    </div>
  );
};

export default DatasetGroupBlock;

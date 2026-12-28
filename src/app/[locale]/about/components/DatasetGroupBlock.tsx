"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { DatasetGroup } from "@/app/[locale]/about/logic/DataSourceCatalog";
import DatasetRow from "@/app/[locale]/about/components/DatasetRow";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Props = {
  group: DatasetGroup;
  highlighted: string;
};

const DatasetGroupBlock: React.FC<Props> = ({ group, highlighted }) => {
  const t = useTranslations("Pages.About.DataSources");

  return (
    <AccordionItem value={group.key}>
      <AccordionTrigger className="items-center gap-3 px-4 py-3 hover:no-underline">
        <span className="font-semibold">{t(`Groups.${group.key}`)}</span>
        <span className="text-xs font-normal tabular-nums text-muted-foreground">
          {t("DatasetCount", { count: group.assignments.length })}
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-0 [&_a]:no-underline">
        <ul className="divide-y divide-border/50 border-t border-border/50">
          {group.assignments.map((assignment) => (
            <DatasetRow
              key={assignment.key}
              assignment={assignment}
              highlighted={assignment.key === highlighted}
            />
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
};

export default DatasetGroupBlock;

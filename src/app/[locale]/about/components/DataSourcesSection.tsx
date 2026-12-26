"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Database } from "lucide-react";
import { DataSourceCatalog } from "@/app/[locale]/about/logic/DataSourceCatalog";
import DatasetGroupBlock from "@/app/[locale]/about/components/DatasetGroupBlock";

const DataSourcesSection: React.FC = () => {
  const t = useTranslations("Pages.About.DataSources");

  return (
    <section
      className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6 rounded-2xl border border-border/60 bg-card/70 p-6 backdrop-blur-sm md:p-8"
    >
      <div className="flex max-w-2xl items-start gap-4">
        <div className="rounded-xl bg-sky-500/10 p-2.5 text-sky-600 dark:text-sky-400">
          <Database size={20} />
        </div>
        <div>
          <h2 className="text-lg font-semibold">{t("Title")}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {t("Description")}
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        {DataSourceCatalog.groups.map((group) => (
          <DatasetGroupBlock key={group.key} group={group} />
        ))}
      </div>
    </section>
  );
};

export default DataSourcesSection;

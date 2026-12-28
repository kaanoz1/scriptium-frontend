"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Database } from "lucide-react";
import { DataSourceCatalog } from "@/app/[locale]/about/logic/DataSourceCatalog";
import DatasetGroupBlock from "@/app/[locale]/about/components/DatasetGroupBlock";
import { useLocationHash } from "@/app/[locale]/about/logic/useLocationHash";
import { prefersReducedMotion } from "@/util/media";
import { Accordion } from "@/components/ui/accordion";

const ACCORDION_SETTLE_MS = 350;

const DataSourcesSection: React.FC = () => {
  const t = useTranslations("Pages.About.DataSources");
  const hash = useLocationHash();
  const targetGroup = DataSourceCatalog.groupOf(hash)?.key;
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  const [handledHash, setHandledHash] = useState("");

  if (hash !== handledHash) {
    setHandledHash(hash);
    if (targetGroup && !openGroups.includes(targetGroup)) setOpenGroups([...openGroups, targetGroup]);
  }

  useEffect(() => {
    if (!targetGroup) return;
    const timer = setTimeout(() => {
      document
        .getElementById(hash)
        ?.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }, ACCORDION_SETTLE_MS);
    return () => clearTimeout(timer);
  }, [hash, targetGroup]);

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

      <Accordion
        type="multiple"
        value={openGroups}
        onValueChange={setOpenGroups}
        className="overflow-hidden rounded-xl border border-border/60 bg-background/40"
      >
        {DataSourceCatalog.groups.map((group) => (
          <DatasetGroupBlock key={group.key} group={group} highlighted={hash} />
        ))}
      </Accordion>
    </section>
  );
};

export default DataSourcesSection;

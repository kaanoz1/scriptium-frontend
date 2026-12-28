"use client";

import React from "react";
import { useTranslations } from "next-intl";
import SourceLink from "@/app/[locale]/i/h/ao/components/SourceLink";
import { DatasetKey } from "@/app/[locale]/about/logic/DataSourceCatalog";

const SourceNote: React.FC = () => {
  const t = useTranslations("Pages.Islam.Hadith.Common");
  return (
    <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
      {t.rich("SourceNote", {
        source: (chunks) => <SourceLink dataset={DatasetKey.HadithCorpus}>{chunks}</SourceLink>,
      })}
    </p>
  );
};

export default SourceNote;

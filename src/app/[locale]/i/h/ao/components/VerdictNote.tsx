"use client";

import React from "react";
import { useTranslations } from "next-intl";
import SourceLink from "@/app/[locale]/i/h/ao/components/SourceLink";
import { DatasetKey } from "@/app/[locale]/about/logic/DataSourceCatalog";

type Props = {
  kind: Kind;
};

type Kind = "grade" | "rank" | "narrator";

const NOTES = {
  grade: { message: "GradeNote", dataset: DatasetKey.HadithCorpus },
  rank: { message: "RankNote", dataset: DatasetKey.JarhTadil },
  narrator: { message: "NarratorNote", dataset: DatasetKey.JarhTadil },
} as const satisfies Record<Kind, { message: string; dataset: DatasetKey }>;

const VerdictNote: React.FC<Props> = ({ kind }) => {
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const { message, dataset } = NOTES[kind];
  return (
    <p className="max-w-2xl text-sm text-muted-foreground">
      {t.rich(message, {
        source: (chunks) => <SourceLink dataset={dataset}>{chunks}</SourceLink>,
      })}
    </p>
  );
};

export default VerdictNote;

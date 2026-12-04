import React from "react";
import { ArrowUpRight } from "lucide-react";
import { DataSource } from "@/app/[locale]/about/logic/DataSourceCatalog";

type Props = {
  source: DataSource;
};

const CHIP_CLASS_NAME =
  "inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/70 px-3 py-1.5 text-sm font-medium";

const DataSourceChip: React.FC<Props> = ({ source }) => {
  if (!source.hasLink) return <span className={CHIP_CLASS_NAME}>{source.name}</span>;

  return (
    <a
      href={source.url ?? undefined}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${CHIP_CLASS_NAME} transition-colors hover:border-sky-500/40`}
    >
      {source.name}
      <ArrowUpRight
        size={14}
        className="text-muted-foreground transition-transform group-hover:-translate-y-px group-hover:translate-x-px"
      />
    </a>
  );
};

export default DataSourceChip;

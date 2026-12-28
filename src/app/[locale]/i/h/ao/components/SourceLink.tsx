"use client";

import React from "react";
import { useLocale } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { DatasetKey } from "@/app/[locale]/about/logic/DataSourceCatalog";

type Props = {
  dataset: DatasetKey;
  children: React.ReactNode;
};

const SourceLink: React.FC<Props> = ({ dataset, children }) => {
  const locale = useLocale();
  return (
    <LoadingLink
      href={`/${locale}/about#${dataset}`}
      className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children}
    </LoadingLink>
  );
};

export default SourceLink;

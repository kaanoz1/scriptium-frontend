"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { TIsnadGraph } from "@/dto/Islam/Hadith/ArabicOnly";
import Disclosure from "@/app/[locale]/i/h/ao/components/Disclosure";
import IsnadGraph from "@/app/[locale]/i/h/ao/components/IsnadGraph";
import { LoadIsnadGraph, useIsnadGraph } from "@/app/[locale]/i/h/ao/components/useIsnadGraph";
import SectionError from "@/util/components/Error/SectionError";

type Props = {
  description: string;
  graph?: TIsnadGraph | null;
  load?: LoadIsnadGraph;
  defaultOpen?: boolean;
};

const IsnadTree: React.FC<Props> = ({ description, graph: initial = null, load, defaultOpen = false }) => {
  const t = useTranslations("Pages.Islam.Hadith.Isnad");
  const { graph, hasFailed, request, retry } = useIsnadGraph(initial, load);
  const [wasOpened, setWasOpened] = useState(defaultOpen);

  useEffect(() => {
    if (defaultOpen) request();
  }, [defaultOpen, request]);

  const open = () => {
    setWasOpened(true);
    request();
  };

  const content = () => {
    if (graph && graph.nodes.length > 0) return <IsnadGraph graph={graph} />;
    if (graph) return <p className="text-sm text-muted-foreground">{t("Empty")}</p>;
    if (hasFailed) return <SectionError description={t("Error")} onRetry={retry} />;
    return (
      <p className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">
        {t("Loading")}
      </p>
    );
  };

  return (
    <Disclosure
      defaultOpen={defaultOpen}
      title={t("Title")}
      meta={initial ? t("NodeChains", { count: initial.chainCount }) : undefined}
      onOpen={open}
    >
      {wasOpened && (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">{description}</p>
          {content()}
        </div>
      )}
    </Disclosure>
  );
};

export default IsnadTree;

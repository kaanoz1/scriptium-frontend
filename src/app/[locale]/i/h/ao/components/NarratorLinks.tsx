"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { TNarratorLinkItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import { NarratorGrid } from "@/app/[locale]/i/h/ao/components/NarratorLink";
import { useRequestFailureToast } from "@/util/components/Error/useRequestFailureToast";
import { TSerializedResponse } from "@/util/types/SerializedResponse";

type Props = {
  initial: TNarratorLinkItem[];
  total: number;
  load: (page: number) => Promise<TSerializedResponse<TPaged<TNarratorLinkItem>>>;
};

const withoutDuplicates = (links: TNarratorLinkItem[]): TNarratorLinkItem[] => [
  ...new Map(links.map((link) => [link.narrator.id, link])).values(),
];

const NarratorLinks: React.FC<Props> = ({ initial, total, load }) => {
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const [links, setLinks] = useState(initial);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const notifyFailure = useRequestFailureToast();

  const loadMore = async () => {
    setIsLoading(true);
    const response = await load(page + 1);
    if (response.ok) {
      setLinks((previous) => withoutDuplicates([...previous, ...response.data.items]));
      setPage(page + 1);
    } else notifyFailure(response.status, loadMore);
    setIsLoading(false);
  };

  if (links.length === 0) return <p className="text-sm text-muted-foreground">{t("None")}</p>;

  return (
    <div className="flex flex-col gap-3">
      <NarratorGrid
        unit="chains"
        items={links.map(({ narrator, chainCount }) => ({ narrator, count: chainCount }))}
      />
      {links.length < total && (
        <Button variant="outline" size="sm" disabled={isLoading} onClick={loadMore} className="self-start">
          {t("LoadMore", { shown: links.length, total })}
        </Button>
      )}
    </div>
  );
};

export default NarratorLinks;

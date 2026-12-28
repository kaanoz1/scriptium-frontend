"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { THadithListItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import HadithListRow from "@/app/[locale]/i/h/ao/components/HadithListRow";
import Pagination from "@/app/[locale]/i/h/ao/components/Pagination";
import SettingsButton from "@/app/[locale]/i/h/ao/components/SettingsButton";

type Props = {
  page: TPaged<THadithListItem>;
  filters?: React.ReactNode;
  hideBook?: boolean;
  anchor?: string;
  emptyText?: string;
};

const HadithList: React.FC<Props> = ({ page, filters, hideBook, anchor, emptyText }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const from = (page.page - 1) * page.pageSize + 1;
  const to = from + page.items.length - 1;

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-4">
        {filters}
        <span className="ml-auto text-sm tabular-nums text-muted-foreground">
          {page.items.length > 0 &&
            t("ShowingRange", {
              from: from.toLocaleString(locale),
              to: to.toLocaleString(locale),
              total: `${page.totalCount.toLocaleString(locale)}${page.totalIsLowerBound ? "+" : ""}`,
            })}
        </span>
        <SettingsButton showToggles={false} />
      </div>
      {page.items.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">{emptyText ?? t("NoResults")}</p>
      ) : (
        <div className="flex flex-col divide-y divide-border/60">
          {page.items.map((item) => (
            <HadithListRow key={item.id} item={item} hideBook={hideBook} />
          ))}
        </div>
      )}
      <Pagination page={page.page} pageSize={page.pageSize} totalCount={page.totalCount} anchor={anchor} className="pt-8" />
    </div>
  );
};

export default HadithList;

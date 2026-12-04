"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  RootSortField,
  RootSortOrder,
} from "@/app/[locale]/i/q/root/logic/RootSortOrder";
import RootSortFieldButton from "@/app/[locale]/i/q/root/components/RootSortFieldButton";
import RootSortDirectionButton from "@/app/[locale]/i/q/root/components/RootSortDirectionButton";

type Props = {
  order: RootSortOrder;
  onSelectField: (field: RootSortField) => void;
  onToggleDirection: () => void;
};

const SORT_FIELDS = Object.values(RootSortField);

const RootSortControl: React.FC<Props> = ({
  order,
  onSelectField,
  onToggleDirection,
}) => {
  const t = useTranslations("Pages.Islam.Quran.Root.Components.Sort");

  return (
    <div
      role="group"
      aria-label={t("Label")}
      className="flex h-12 shrink-0 items-center gap-1 rounded-xl border border-border/60 bg-background/80 px-1.5 shadow-sm backdrop-blur"
    >
      <span className="hidden px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:inline">
        {t("Label")}
      </span>
      {SORT_FIELDS.map((field) => (
        <RootSortFieldButton
          key={field}
          label={t(field)}
          isActive={order.field === field}
          onSelect={() => onSelectField(field)}
        />
      ))}
      <div className="mx-1 h-5 w-px bg-border" />
      <RootSortDirectionButton order={order} onToggle={onToggleDirection} />
    </div>
  );
};

export default RootSortControl;

"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuArrowDownWideNarrow, LuArrowUpNarrowWide } from "react-icons/lu";
import { RootSortOrder } from "@/app/[locale]/i/q/root/logic/RootSortOrder";

type Props = {
  order: RootSortOrder;
  onToggle: () => void;
};

const RootSortDirectionButton: React.FC<Props> = ({ order, onToggle }) => {
  const t = useTranslations("Pages.Islam.Quran.Root.Components.Sort");
  const label = t(order.direction);
  const Icon = order.isAscending ? LuArrowUpNarrowWide : LuArrowDownWideNarrow;

  return (
    <button
      type="button"
      onClick={onToggle}
      title={label}
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Icon size={16} />
    </button>
  );
};

export default RootSortDirectionButton;

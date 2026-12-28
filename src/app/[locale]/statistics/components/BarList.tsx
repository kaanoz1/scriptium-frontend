"use client";

import React from "react";
import LoadingLink from "@/components/LoadingLink";
import BarRow from "@/app/[locale]/statistics/components/BarRow";
import { BarTone } from "@/app/[locale]/statistics/components/barTones";
import { cn } from "@/lib/utils";

export type BarItem = {
  key: React.Key;
  label: React.ReactNode;
  detail?: React.ReactNode;
  value: number;
  valueLabel: string;
  href?: string;
  onSelect?: () => void;
  selected?: boolean;
};

type Props = {
  items: BarItem[];
  tone: BarTone;
  rtl?: boolean;
  split?: boolean;
};

const INTERACTIVE_CLASS =
  "-mx-2 flex flex-col gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted";

const BarFrame: React.FC<{ item: BarItem; children: React.ReactNode }> = ({ item, children }) => {
  if (item.onSelect)
    return (
      <button
        type="button"
        aria-pressed={item.selected}
        onClick={item.onSelect}
        className={cn(INTERACTIVE_CLASS, "w-[calc(100%+1rem)] text-left", item.selected && "bg-muted")}
      >
        {children}
      </button>
    );
  if (item.href)
    return (
      <LoadingLink href={item.href} className={INTERACTIVE_CLASS}>
        {children}
      </LoadingLink>
    );
  return <div className="flex flex-col gap-1.5 py-1.5">{children}</div>;
};

const BarList: React.FC<Props> = ({ items, tone, rtl = false, split = false }) => {
  const max = Math.max(1, ...items.map((item) => item.value));

  return (
    <ol className={cn("gap-x-8", split && "sm:columns-2")}>
      {items.map((item) => (
        <li key={item.key} className="break-inside-avoid pb-1">
          <BarFrame item={item}>
            <BarRow
              label={item.label}
              detail={item.detail}
              valueLabel={item.valueLabel}
              share={item.value / max}
              tone={tone}
              rtl={rtl}
            />
          </BarFrame>
        </li>
      ))}
    </ol>
  );
};

export default BarList;

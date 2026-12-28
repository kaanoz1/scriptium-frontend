"use client";

import React, { useState } from "react";
import { LuCheck, LuChevronDown } from "react-icons/lu";
import LoadingLink from "@/components/LoadingLink";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type FilterOption = {
  key: string | number;
  label: React.ReactNode;
  href: string;
  active: boolean;
  count?: string;
};

type Props = {
  label: string;
  allLabel: string;
  allHref: string;
  options: FilterOption[];
  arabic?: boolean;
};

const FilterMenu: React.FC<Props> = ({ label, allLabel, allHref, options, arabic }) => {
  const [open, setOpen] = useState(false);
  const active = options.find((option) => option.active);
  const all: FilterOption = { key: "all", label: allLabel, href: allHref, active: !active };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(
          "inline-flex h-9 max-w-full items-center gap-2 rounded-lg border px-3 text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
          active ? "border-foreground/30" : "border-border/60",
        )}
      >
        <span className="shrink-0 text-muted-foreground">{label}</span>
        <span className={cn("min-w-0 truncate", active && arabic && "font-arabic")}>
          {active ? active.label : allLabel}
        </span>
        <LuChevronDown aria-hidden size={14} className="shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="max-h-80 w-64 gap-0 overflow-y-auto p-1">
        {[all, ...options].map((option) => (
          <LoadingLink
            key={option.key}
            href={option.href}
            onClick={() => setOpen(false)}
            aria-current={option.active || undefined}
            className="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-muted"
          >
            <span
              dir={arabic && option.key !== "all" ? "rtl" : undefined}
              className={cn("min-w-0 flex-1 truncate", arabic && option.key !== "all" && "font-arabic text-base")}
            >
              {option.label}
            </span>
            {option.count && (
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{option.count}</span>
            )}
            {option.active && <LuCheck aria-hidden size={14} className="shrink-0" />}
          </LoadingLink>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default FilterMenu;

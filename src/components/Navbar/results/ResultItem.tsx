"use client";

import React from "react";
import { CommandItem } from "@/components/ui/command";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onSelect: () => void;
  className?: string;
  children: React.ReactNode;
};

const ResultItem: React.FC<Props> = ({ value, onSelect, className, children }) => (
  <CommandItem
    value={value}
    onSelect={onSelect}
    className={cn(
      "cursor-pointer rounded-lg px-3 py-3 data-[selected=true]:bg-accent/60 [&>svg:last-child]:hidden",
      className,
    )}
  >
    {children}
  </CommandItem>
);

export default ResultItem;

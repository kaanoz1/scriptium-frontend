import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  isActive: boolean;
  onSelect: () => void;
};

const RootSortFieldButton: React.FC<Props> = ({ label, isActive, onSelect }) => (
  <button
    type="button"
    aria-pressed={isActive}
    onClick={onSelect}
    className={cn(
      "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
      isActive
        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
        : "text-muted-foreground hover:text-foreground",
    )}
  >
    {label}
  </button>
);

export default RootSortFieldButton;

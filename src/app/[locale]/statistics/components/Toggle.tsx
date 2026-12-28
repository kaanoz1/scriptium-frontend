import React from "react";
import { cn } from "@/lib/utils";

type Props<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

const Toggle = <T extends string>({ options, value, onChange }: Props<T>) => (
  <div className="flex w-fit rounded-full border border-border/60 bg-background p-0.5 text-xs">
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        aria-pressed={option.value === value}
        onClick={() => onChange(option.value)}
        className={cn(
          "rounded-full px-3 py-1.5 font-medium transition-colors",
          option.value === value
            ? "bg-muted text-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default Toggle;

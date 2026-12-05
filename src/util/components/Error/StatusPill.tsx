import React from "react";
import { cn } from "@/lib/utils";
import { ErrorToneClasses } from "@/util/components/Error/errorTones";

type StatusPillProps = {
  tone: ErrorToneClasses;
  pulse?: boolean;
  children: React.ReactNode;
};

const StatusPill: React.FC<StatusPillProps> = ({ tone, pulse, children }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
      tone.pill,
    )}
  >
    <span
      className={cn(
        "h-1.5 w-1.5 rounded-full",
        tone.dot,
        pulse && "animate-pulse",
      )}
    />
    {children}
  </span>
);

export default StatusPill;

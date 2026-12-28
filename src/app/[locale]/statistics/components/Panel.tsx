import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

const Panel: React.FC<Props> = ({ title, description, actions, children, className }) => (
  <div
    className={cn(
      "flex min-w-0 flex-col gap-5 rounded-2xl border border-border/60 bg-card/90 p-4 sm:p-5",
      className,
    )}
  >
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="font-semibold">{title}</h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions}
    </div>
    {children}
  </div>
);

export default Panel;

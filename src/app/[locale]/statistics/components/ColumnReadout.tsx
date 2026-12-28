import React from "react";
import LoadingLink from "@/components/LoadingLink";
import { cn } from "@/lib/utils";

type Props = { title: string; detail?: string; href?: string };

const READOUT_CLASS =
  "flex items-baseline gap-2 whitespace-nowrap rounded-lg border border-border/60 bg-background px-2.5 py-1 text-xs tabular-nums";

const ColumnReadout: React.FC<Props> = ({ title, detail, href }) => {
  const text = (
    <>
      <span className="font-medium">{title}</span>
      {detail && <span className="text-muted-foreground">{detail}</span>}
    </>
  );

  return href ? (
    <LoadingLink href={href} className={cn(READOUT_CLASS, "hover:bg-muted")}>
      {text}
    </LoadingLink>
  ) : (
    <span className={READOUT_CLASS}>{text}</span>
  );
};

export default ColumnReadout;

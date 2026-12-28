import React from "react";
import LoadingLink from "@/components/LoadingLink";

type Props = {
  href: string;
  name: string;
  fullName?: string;
  facts: (string | false | null)[];
  badge?: React.ReactNode;
};

const PersonRow: React.FC<Props> = ({ href, name, fullName, facts, badge }) => (
  <LoadingLink
    dir="rtl"
    href={href}
    className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 sm:flex-nowrap"
  >
    <span className="flex min-w-0 max-w-full flex-col">
      <span className="font-arabic text-xl group-hover:underline">{name}</span>
      {fullName && (
        <span className="truncate font-arabic text-sm text-muted-foreground">{fullName}</span>
      )}
    </span>
    <span
      dir="ltr"
      className="flex shrink-0 flex-wrap items-center gap-x-4 text-sm tabular-nums text-muted-foreground"
    >
      <span>{facts.filter(Boolean).join(" · ")}</span>
      {badge}
    </span>
  </LoadingLink>
);

export default PersonRow;

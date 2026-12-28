import React from "react";
import LoadingLink from "@/components/LoadingLink";

type Item = {
  key: React.Key;
  label: string;
  native: string;
  count: string;
  href: string;
};

const LengthList: React.FC<{ title: string; items: Item[] }> = ({ title, items }) => (
  <div className="flex min-w-0 flex-col gap-2">
    <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
    <ol className="divide-y divide-border/60">
      {items.map((item) => (
        <li key={item.key}>
          <LoadingLink
            href={item.href}
            className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-muted"
          >
            <span className="shrink-0 font-medium">{item.label}</span>
            <span dir="rtl" className="font-arabic min-w-0 flex-1 truncate text-base text-muted-foreground">
              {item.native}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{item.count}</span>
          </LoadingLink>
        </li>
      ))}
    </ol>
  </div>
);

export default LengthList;

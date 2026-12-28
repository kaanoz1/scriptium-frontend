import React from "react";

type Props = {
  items: { label: string; value: React.ReactNode }[];
};

const StatLine: React.FC<Props> = ({ items }) => (
  <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
    {items.map((item) => (
      <div key={item.label} className="flex items-baseline gap-2">
        <dt className="text-muted-foreground">{item.label}</dt>
        <dd className="font-medium tabular-nums">{item.value}</dd>
      </div>
    ))}
  </dl>
);

export default StatLine;

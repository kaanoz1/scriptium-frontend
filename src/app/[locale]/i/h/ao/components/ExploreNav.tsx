import React from "react";
import { LuArrowRight } from "react-icons/lu";
import LoadingLink from "@/components/LoadingLink";

type Props = {
  items: { href: string; title: string; count: string }[];
};

const ExploreNav: React.FC<Props> = ({ items }) => (
  <nav className="flex flex-col divide-y divide-border/60 border-y border-border/60 sm:flex-row sm:divide-x sm:divide-y-0">
    {items.map((item) => (
      <LoadingLink
        key={item.href}
        href={item.href}
        className="group flex flex-1 items-center gap-3 py-4 sm:px-6 sm:first:pl-0 sm:last:pr-0"
      >
        <span className="font-medium group-hover:underline">{item.title}</span>
        <span className="text-sm tabular-nums text-muted-foreground">{item.count}</span>
        <LuArrowRight
          aria-hidden
          className="ml-auto text-muted-foreground transition-transform group-hover:translate-x-0.5"
        />
      </LoadingLink>
    ))}
  </nav>
);

export default ExploreNav;

"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuChevronRight, LuHouse } from "react-icons/lu";
import LoadingLink from "@/components/LoadingLink";
import { cn } from "@/lib/utils";

export type Crumb = {
  label: React.ReactNode;
  href?: string;
  hideOnMobile?: boolean;
};

type Props = {
  items: Crumb[];
  className?: string;
};

const PageBreadcrumbs: React.FC<Props> = ({ items, className }) => {
  const locale = useLocale();
  const lt = useTranslations("Terms.Labels");
  const gt = useTranslations("Terms.General");

  const all: Crumb[] = [
    {
      label: (
        <span className="flex items-center gap-1.5">
          <LuHouse size={13} />
          <span className="hidden sm:inline">{gt("HomePage")}</span>
        </span>
      ),
      href: `/${locale}`,
    },
    ...items,
  ];

  return (
    <nav
      aria-label={lt("Breadcrumb")}
      className={cn("animate-in fade-in duration-300 w-full overflow-x-auto scrollbar-hide", className)}
    >
      <ol className="inline-flex items-center gap-0.5 whitespace-nowrap rounded-full border border-border/60 bg-background/70 p-1 text-[13px] shadow-xs backdrop-blur">
        {all.map((item, i) => {
          const isLast = i === all.length - 1;
          return (
            <li
              key={i}
              className={cn(
                "flex items-center gap-0.5",
                item.hideOnMobile && "hidden sm:flex",
              )}
            >
              {item.href && !isLast ? (
                <LoadingLink
                  href={item.href}
                  className="rounded-full px-2.5 py-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {item.label}
                </LoadingLink>
              ) : (
                <span
                  aria-current="page"
                  className="rounded-full bg-muted px-2.5 py-1 font-medium text-foreground"
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <LuChevronRight
                  size={13}
                  className="text-muted-foreground/50"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default PageBreadcrumbs;

"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import LoadingLink from "@/components/LoadingLink";
import { useQueryHref } from "@/app/[locale]/i/h/ao/components/useQueryHref";
import { cn } from "@/lib/utils";

type Props = {
  page: number;
  pageSize: number;
  totalCount: number;
  anchor?: string;
  className?: string;
};

const ITEM_CLASS =
  "flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm tabular-nums transition-colors";

type StepProps = { href: string | null; label: string; children: React.ReactNode };

const Step: React.FC<StepProps> = ({ href, label, children }) =>
  href ? (
    <LoadingLink href={href} className={cn(ITEM_CLASS, "hover:bg-muted")} aria-label={label}>
      {children}
    </LoadingLink>
  ) : (
    <span className={cn(ITEM_CLASS, "text-muted-foreground/40")}>{children}</span>
  );

const shownPages = (page: number, pages: number): number[] =>
  [...new Set([1, page - 1, page, page + 1, pages])]
    .filter((p) => p >= 1 && p <= pages)
    .sort((a, b) => a - b);

const Pagination: React.FC<Props> = ({ page, pageSize, totalCount, anchor, className }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const hrefWith = useQueryHref(anchor);

  const pages = Math.max(1, Math.ceil(totalCount / pageSize));
  if (pages <= 1) return null;

  const hrefOf = (p: number) => hrefWith({ page: p <= 1 ? null : p });

  return (
    <nav aria-label={t("Pagination")} className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}>
      <Step href={page > 1 ? hrefOf(page - 1) : null} label={t("Previous")}>
        <LuChevronLeft />
      </Step>

      {shownPages(page, pages).map((p, i, shown) => (
        <React.Fragment key={p}>
          {i > 0 && p - shown[i - 1] > 1 && <span className="px-1 text-muted-foreground">…</span>}
          {p === page ? (
            <span aria-current="page" className={cn(ITEM_CLASS, "bg-muted font-medium")}>
              {p.toLocaleString(locale)}
            </span>
          ) : (
            <LoadingLink href={hrefOf(p)} className={cn(ITEM_CLASS, "hover:bg-muted")}>
              {p.toLocaleString(locale)}
            </LoadingLink>
          )}
        </React.Fragment>
      ))}

      <Step href={page < pages ? hrefOf(page + 1) : null} label={t("Next")}>
        <LuChevronRight />
      </Step>
    </nav>
  );
};

export default Pagination;

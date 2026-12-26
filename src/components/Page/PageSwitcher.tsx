"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  className?: string;
};

const PageSwitcher: React.FC<Props> = ({ page, pageCount, onChange, className }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");

  if (pageCount <= 1) return null;

  const shown = [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((p) => p >= 1 && p <= pageCount)
    .sort((a, b) => a - b);

  return (
    <nav
      aria-label={t("Pagination")}
      className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}
    >
      <Button
        variant="outline"
        size="icon"
        aria-label={t("Previous")}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <LuChevronLeft />
      </Button>
      {shown.map((p, i) => (
        <React.Fragment key={p}>
          {i > 0 && p - shown[i - 1] > 1 && (
            <span className="px-1 text-muted-foreground">…</span>
          )}
          <Button
            variant={p === page ? "default" : "outline"}
            aria-current={p === page ? "page" : undefined}
            className="min-w-9 px-2 tabular-nums"
            onClick={() => onChange(p)}
          >
            {p.toLocaleString(locale)}
          </Button>
        </React.Fragment>
      ))}
      <Button
        variant="outline"
        size="icon"
        aria-label={t("Next")}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        <LuChevronRight />
      </Button>
    </nav>
  );
};

export default PageSwitcher;

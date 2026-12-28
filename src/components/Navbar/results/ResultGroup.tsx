"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";
import { CommandGroup } from "@/components/ui/command";
import { AnySearchGroup } from "@/components/Navbar/classes/SearchBarState";
import { SearchGroupStatus } from "@/components/Navbar/classes/groups/SearchGroup";
import { keepEnter } from "@/components/Navbar/keepEnter";
import SemanticUnavailable from "@/components/Navbar/results/SemanticUnavailable";
import { cn } from "@/lib/utils";

const ERROR_MESSAGES = {
  invalid: "InvalidQuery",
  tooMany: "TooManyRequests",
  failed: "Failure",
} as const satisfies Partial<Record<SearchGroupStatus, string>>;

const isError = (status: SearchGroupStatus): status is keyof typeof ERROR_MESSAGES =>
  status in ERROR_MESSAGES;

type Props = {
  group: AnySearchGroup;
  children: React.ReactNode;
};

const ResultGroup: React.FC<Props> = observer(({ group, children }) => {
  const locale = useLocale();
  const t = useTranslations("Navbar.Search");
  const mt = useTranslations("Navbar.QuickNavigation.MobileSearchModal");
  const { status, total } = group;

  return (
    <CommandGroup
      heading={
        <span className="flex items-baseline justify-between gap-3">
          <span>{t(`Groups.${group.key}`)}</span>
          {status === "ready" && total > 0 && (
            <span className="font-normal tabular-nums">
              {t("Found", { total: `${total.toLocaleString(locale)}${group.isTotalLowerBound ? "+" : ""}` })}
            </span>
          )}
        </span>
      }
    >
      {status === "loading" && <Spinner className="py-6" />}
      {status === "ready" && total === 0 && <Message>{mt("NoResultsFound")}</Message>}
      {status === "unavailable" && <SemanticUnavailable />}
      {isError(status) && (
        <Message className={cn(status === "failed" && "text-destructive")}>
          {mt(`Errors.${ERROR_MESSAGES[status]}`)}
        </Message>
      )}
      {children}
      {group.hasMore && (
        <div onKeyDown={keepEnter} className="flex justify-center py-2">
          <button
            type="button"
            disabled={group.isLoadingMore}
            onClick={() => void group.showMore()}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-border/60 px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-60"
          >
            {group.isLoadingMore && <Loader2 className="size-3.5 animate-spin" aria-hidden />}
            {t("ShowMore")}
          </button>
        </div>
      )}
    </CommandGroup>
  );
});

const Message: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <p className={cn("px-3 py-3 text-sm text-muted-foreground", className)}>{children}</p>
);

export const Spinner: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn("flex justify-center", className)}>
    <Loader2 className="size-5 animate-spin text-muted-foreground" aria-hidden />
  </div>
);

export default ResultGroup;

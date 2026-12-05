"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { LuArrowLeft, LuHouse, LuRotateCw } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { ErrorAction } from "@/util/components/Error/errorScreens";

type ErrorActionsProps = {
  actions: readonly ErrorAction[];
  onRetry?: () => void;
};

const buttonClass =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition";
const primaryClass = "bg-foreground text-background hover:opacity-90";
const secondaryClass =
  "border border-border/70 bg-background/70 backdrop-blur hover:border-foreground/30";

const ErrorActions: React.FC<ErrorActionsProps> = ({ actions, onRetry }) => {
  const t = useTranslations("Util.Components.Error.Actions");
  const router = useRouter();
  const locale = useLocale();
  const home = `/${locale}`;

  if (actions.length === 0) return null;

  const retry = onRetry ?? (() => router.refresh());
  const back = () =>
    window.history.length > 1 ? router.back() : router.push(home);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {actions.map((action, index) => {
        const variant = index === 0 ? primaryClass : secondaryClass;
        switch (action) {
          case "retry":
            return (
              <button
                key={action}
                type="button"
                onClick={retry}
                className={cn(buttonClass, variant)}
              >
                <LuRotateCw size={15} /> {t("Retry")}
              </button>
            );
          case "back":
            return (
              <button
                key={action}
                type="button"
                onClick={back}
                className={cn(buttonClass, variant)}
              >
                <LuArrowLeft size={15} /> {t("Back")}
              </button>
            );
          case "home":
            return (
              <Link
                key={action}
                href={home}
                className={cn(buttonClass, variant)}
              >
                <LuHouse size={15} /> {t("Home")}
              </Link>
            );
        }
      })}
    </div>
  );
};

export default ErrorActions;

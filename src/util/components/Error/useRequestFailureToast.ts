"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { ResponseCodes } from "@/util/types/ResponseCodes";

const NETWORK_STATUSES: readonly number[] = [
  ResponseCodes.NETWORK_ERROR,
  ResponseCodes.REQUEST_TIMEOUT,
];

export function useRequestFailureToast() {
  const t = useTranslations("Util.Components.Error");

  return useCallback(
    (status: number, retry?: () => void) => {
      if (status === ResponseCodes.TOO_MANY_REQUESTS) {
        toast.warning(t("Toasts.RateLimit.Title"), {
          description: t("Toasts.RateLimit.Description"),
        });
        return;
      }
      const key = NETWORK_STATUSES.includes(status) ? "Network" : "Failed";
      toast.error(t(`Toasts.${key}.Title`), {
        description: t(`Toasts.${key}.Description`),
        action: retry && { label: t("Actions.Retry"), onClick: retry },
      });
    },
    [t],
  );
}

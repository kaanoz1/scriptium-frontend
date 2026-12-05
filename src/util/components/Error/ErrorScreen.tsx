"use client";

import React, { useEffect } from "react";
import { useTranslations } from "next-intl";
import ErrorTemplate from "@/util/components/Error/ErrorTemplate";
import ErrorActions from "@/util/components/Error/ErrorActions";
import StatusPill from "@/util/components/Error/StatusPill";
import {
  ERROR_SCREENS,
  ErrorKind,
  ErrorScreenDefinition,
} from "@/util/components/Error/errorScreens";
import { ERROR_TONES } from "@/util/components/Error/errorTones";
import { Constants } from "@/util/Constants";

export type ErrorScreenProps = {
  kind: ErrorKind;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  fullPage?: boolean;
  onRetry?: () => void;
  details?: { message?: string; digest?: string };
};

const ErrorScreen: React.FC<ErrorScreenProps> = ({
  kind,
  title,
  description,
  children,
  fullPage = true,
  onRetry,
  details,
}) => {
  const t = useTranslations("Util.Components.Error");
  const screen: ErrorScreenDefinition = ERROR_SCREENS[kind];
  const tone = ERROR_TONES[screen.tone];
  const Icon = screen.icon;
  const messages = `Screens.${screen.messages}`;

  useEffect(() => {
    if (!screen.reloadWhenOnline) return;
    const reload = () => window.location.reload();
    window.addEventListener("online", reload);
    return () => window.removeEventListener("online", reload);
  }, [screen.reloadWhenOnline]);

  const technical = [
    details?.message,
    details?.digest && `digest: ${details.digest}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <ErrorTemplate
      icon={<Icon size={44} />}
      title={title ?? t(`${messages}.Title`)}
      fullPage={fullPage}
      colors={{ text: tone.text, bg: "", glow: tone.glow }}
    >
      <p className="max-w-md text-lg text-muted-foreground">
        {description ??
          t(`${messages}.Description`, { email: Constants.ContactEmail })}
      </p>
      {screen.status && (
        <StatusPill tone={tone} pulse={screen.status === "pulse"}>
          {t(`${messages}.Status`)}
        </StatusPill>
      )}
      {technical && (
        <details className="w-full max-w-md rounded-xl border border-border/60 bg-muted/40 px-4 py-3 text-left text-xs">
          <summary className="cursor-pointer select-none font-medium text-muted-foreground">
            {t("Details")}
          </summary>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-muted-foreground">
            {technical}
          </pre>
        </details>
      )}
      {children}
      <ErrorActions actions={screen.actions} onRetry={onRetry} />
    </ErrorTemplate>
  );
};

export default ErrorScreen;

"use client";

import "./globals.css";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import { geist } from "@/fonts";
import { cn } from "@/lib/utils";
import { HREFLANGS, localeFromPath } from "@/locale/config";
import { ERROR_MESSAGES } from "@/locale/SupportedLocales/Errors";

type Props = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function GlobalError({ error, unstable_retry }: Props) {
  const locale = localeFromPath(usePathname());

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html
      lang={HREFLANGS[locale]}
      className={cn("h-full antialiased", geist.variable)}
    >
      <body className="m-0 h-full p-0 font-sans">
        <NextIntlClientProvider
          locale={locale}
          messages={{ Util: { Components: { Error: ERROR_MESSAGES[locale] } } }}
        >
          <title>Scriptium</title>
          <ErrorScreen
            kind="crash"
            onRetry={unstable_retry}
            details={{ message: error.message, digest: error.digest }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

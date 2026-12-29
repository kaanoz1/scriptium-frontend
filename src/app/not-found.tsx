import "./globals.css";
import { headers } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import { geist } from "@/fonts";
import { cn } from "@/lib/utils";
import { browserLocale } from "@/locale/browserLocale";
import { DEFAULT_LOCALE, HREFLANGS } from "@/locale/config";
import { ERROR_MESSAGES } from "@/locale/SupportedLocales/Errors";

export default async function NotFound() {
  const locale =
    browserLocale((await headers()).get("accept-language")) ?? DEFAULT_LOCALE;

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
          <ErrorScreen kind="notFound" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

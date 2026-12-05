import "./globals.css";
import { headers } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import { geist } from "@/fonts";
import { cn } from "@/lib/utils";
import { DEFAULT_LOCALE, HREFLANGS, isLocale, Locale } from "@/locale/config";
import { ERROR_MESSAGES } from "@/locale/SupportedLocales/Errors";

async function preferredLocale(): Promise<Locale> {
  const accepted = (await headers()).get("accept-language") ?? "";
  const match = accepted
    .split(",")
    .map((entry) => entry.split(";")[0].trim().slice(0, 2).toLowerCase())
    .find(isLocale);
  return match ?? DEFAULT_LOCALE;
}

export default async function NotFound() {
  const locale = await preferredLocale();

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

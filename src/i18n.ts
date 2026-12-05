import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { SUPPORTED_LOCALES } from "@/locale/SupportedLocales/_index";
import { DEFAULT_LOCALE, isLocale } from "@/locale/config";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!isLocale(locale)) locale = DEFAULT_LOCALE;

  if (!locale || !(locale in SUPPORTED_LOCALES)) return notFound();

  return {
    locale,
    messages:
      SUPPORTED_LOCALES[locale as keyof typeof SUPPORTED_LOCALES].translations,
  };
});

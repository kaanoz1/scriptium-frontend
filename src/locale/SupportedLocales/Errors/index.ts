import { Locale } from "@/locale/config";
import { ErrorMessages } from "@/locale/SupportedLocales/Errors/types";
import { enErrors } from "@/locale/SupportedLocales/Errors/en";
import { trErrors } from "@/locale/SupportedLocales/Errors/tr";
import { deErrors } from "@/locale/SupportedLocales/Errors/de";
import { zhErrors } from "@/locale/SupportedLocales/Errors/zh";

export const ERROR_MESSAGES: Record<Locale, ErrorMessages> = {
  en: enErrors,
  tr: trErrors,
  de: deErrors,
  zh: zhErrors,
};

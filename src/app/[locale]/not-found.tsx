import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import { errorMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return errorMetadata(t("Errors.NotFound"));
}

export default function NotFound() {
  return <ErrorScreen kind="notFound" />;
}

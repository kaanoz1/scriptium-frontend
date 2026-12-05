import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/h/ao/topic/client";
import { statusView } from "@/app/[locale]/i/h/ao/components/StatusView";
import { breadcrumbJsonLd, buildMetadata, crumbs, hadithCrumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata({
    title: t("HadithTopics.Title"),
    description: t("HadithTopics.Description"),
    path: `/${locale}/i/h/ao/topic`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  const res = await BackendApi.HadithArabicOnlyController.topics();
  const error = statusView(res.status);
  if (error) return error;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([...hadithCrumbs(locale), crumbs.hadithTopics(locale)])} />
      <Client topic={res.data} />
    </>
  );
};

export default Page;

import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/h/ao/client";
import { statusView } from "@/app/[locale]/i/h/ao/components/StatusView";
import { breadcrumbJsonLd, buildMetadata, hadithCrumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const getOverview = cache(() => BackendApi.HadithArabicOnlyController.overview());

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata({
    title: t("HadithCorpus.Title"),
    description: t("HadithCorpus.Description"),
    path: `/${locale}/i/h/ao`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  const overview = await getOverview();

  const error = statusView(overview.status);
  if (error) return error;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(hadithCrumbs(locale))} />
      <Client overview={overview.data} />
    </>
  );
};

export default Page;

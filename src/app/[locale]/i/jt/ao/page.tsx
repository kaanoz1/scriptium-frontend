import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/jt/ao/client";
import { statusView } from "@/app/[locale]/i/h/ao/components/StatusView";
import { breadcrumbJsonLd, buildMetadata, jarhTadilCrumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata({
    title: t("JarhTadilCorpus.Title"),
    description: t("JarhTadilCorpus.Description"),
    path: `/${locale}/i/jt/ao`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  const overview = await BackendApi.JarhTadilArabicOnlyController.overview();
  const error = statusView(overview.status);
  if (error) return error;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(jarhTadilCrumbs(locale))} />
      <Client overview={overview.data} />
    </>
  );
};

export default Page;

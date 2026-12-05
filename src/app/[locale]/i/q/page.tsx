import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { ResponseCodes } from "@/util/types/ResponseCodes";
import { errorView } from "@/util/components/Error/statusView";
import Client from "@/app/[locale]/i/q/client";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildMetadata({
    title: t("Quran.Title"),
    description: t("Quran.Description"),
    path: `/${locale}/i/q`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;

  const response = await BackendApi.ChapterController.list();

  switch (response.status) {
    case ResponseCodes.OK:
      return (
        <>
          <JsonLd
            data={breadcrumbJsonLd([
              crumbs.home(locale),
              crumbs.islam(locale),
              crumbs.quran(locale),
            ])}
          />
          <Client chapters={response.data} />
        </>
      );
    default:
      return errorView(response.status);
  }
};

export default Page;

import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import Client from "@/app/[locale]/statistics/client";
import {
  getHadithStatistics,
  getLibraryOverview,
  getQuranStatistics,
  getUsageStatistics,
} from "@/tool/Fetchers/statisticsRequests";
import { statusView } from "@/util/components/Error/statusView";
import { TSerializedResponse } from "@/util/types/SerializedResponse";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd, metadataMessages } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildMetadata({
    title: t("Statistics.Title"),
    description: t("Statistics.Description"),
    path: `/${locale}/statistics`,
    locale,
  });
}

const dataOrNull = <T,>(response: TSerializedResponse<T>): T | null =>
  response.ok ? response.data : null;

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  const responses = await Promise.all([
    getLibraryOverview(),
    getQuranStatistics(),
    getHadithStatistics(),
    getUsageStatistics(),
  ]);
  if (responses.every((response) => !response.ok)) return statusView(responses[0].status);

  const [overview, quran, hadith, usage] = responses;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          crumbs.home(locale),
          { name: metadataMessages(locale).Statistics.Title, path: `/${locale}/statistics` },
        ])}
      />
      <Client
        overview={dataOrNull(overview)}
        quran={dataOrNull(quran)}
        hadith={dataOrNull(hadith)}
        usage={dataOrNull(usage)}
      />
    </>
  );
};

export default Page;

import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import ThisPageIsUnderConstruction from "@/util/components/ThisPageIsUnderConstruction";
import { buildMetadata } from "@/lib/seo";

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
    // TODO: Under construction: keep it out of search results until it has content.
    noindex: true,
  });
}

const Page: NextPage<Props> = () => <ThisPageIsUnderConstruction />;

export default Page;

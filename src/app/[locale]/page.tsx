import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { buildMetadata, JsonLd, websiteJsonLd } from "@/lib/seo";
import Client from "./client";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildMetadata({
    title: t("Home.Title"),
    description: t("Home.Description"),
    path: `/${locale}`,
    locale,
    absoluteTitle: true,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;

  return (
    <>
      <JsonLd data={websiteJsonLd(locale)} />
      <Client />
    </>
  );
};

export default Page;

import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import Client from "@/app/[locale]/i/h/client";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata({
    title: t("Hadith.Title"),
    description: t("Hadith.Description"),
    path: `/${locale}/i/h`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([crumbs.home(locale), crumbs.islam(locale), crumbs.hadith(locale)])} />
      <Client />
    </>
  );
};

export default Page;

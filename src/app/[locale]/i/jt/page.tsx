import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import Client from "@/app/[locale]/i/jt/client";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata({
    title: t("JarhTadil.Title"),
    description: t("JarhTadil.Description"),
    path: `/${locale}/i/jt`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([crumbs.home(locale), crumbs.islam(locale), crumbs.jarhTadil(locale)])} />
      <Client />
    </>
  );
};

export default Page;

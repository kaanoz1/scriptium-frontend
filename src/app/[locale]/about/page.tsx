import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import Client from "@/app/[locale]/about/client";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildMetadata({
    title: t("About.Title"),
    description: t("About.Description"),
    path: `/${locale}/about`,
    locale,
    absoluteTitle: true,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          crumbs.home(locale),
          crumbs.about(locale),
        ])}
      />
      <Client />
    </>
  );
};

export default Page;

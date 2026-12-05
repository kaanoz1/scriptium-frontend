import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import Client from "@/app/[locale]/c/client";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildMetadata({
    title: t("Christianity.Title"),
    description: t("Christianity.Description"),
    path: `/${locale}/c`,
    locale,
    // TODO: Only "coming soon" placeholders so far: keep it out of search results until it has content.
    noindex: true,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          crumbs.home(locale),
          crumbs.christianity(locale),
        ])}
      />
      <Client />
    </>
  );
};

export default Page;

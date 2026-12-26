import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import Main from "@/app/[locale]/discord/main";
import { breadcrumbJsonLd, buildMetadata, crumbs, JsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildMetadata({
    title: t("Discord.Title"),
    description: t("Discord.Description"),
    path: `/${locale}/discord`,
    locale,
  });
}

const Page: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([crumbs.home(locale), crumbs.discord(locale)])}
      />
      <Main />
    </>
  );
};

export default Page;

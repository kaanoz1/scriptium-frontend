import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/jt/ao/narrator/client";
import { intInRange, positiveInt, SearchParams } from "@/app/[locale]/i/h/ao/components/params";
import { ensurePage } from "@/app/[locale]/i/h/ao/components/ensurePage";
import { statusView } from "@/util/components/Error/statusView";
import { breadcrumbJsonLd, buildMetadata, crumbs, jarhTadilCrumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }>; searchParams: SearchParams };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const sp = await searchParams;
  return buildMetadata({
    title: t("Narrators.Title"),
    description: t("Narrators.Description"),
    path: `/${locale}/i/jt/ao/narrator`,
    locale,
    noindex: Boolean(sp.q || sp.page || sp.rank),
  });
}

const Page: NextPage<Props> = async ({ params, searchParams }) => {
  const { locale } = await params;
  const sp = await searchParams;
  const query = typeof sp.q === "string" ? sp.q.slice(0, 100) : "";
  const page = positiveInt(sp.page) ?? 1;
  const rank = intInRange(sp.rank, 0, 12);
  const bukhari = sp.bukhari === "1";
  const muslim = sp.muslim === "1";

  const res = await BackendApi.JarhTadilArabicOnlyController.narrators({ query, rank, bukhari, muslim, page, pageSize: 36 });
  const error = statusView(res.status);
  if (error) return error;
  ensurePage(page, res.data);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([...jarhTadilCrumbs(locale), crumbs.narrators(locale)])} />
      <Client page={res.data} query={query} rank={rank} />
    </>
  );
};

export default Page;

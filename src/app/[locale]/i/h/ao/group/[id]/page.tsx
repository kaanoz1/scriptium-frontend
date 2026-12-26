import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/h/ao/group/[id]/client";
import { intInRange, positiveInt, SearchParams } from "@/app/[locale]/i/h/ao/components/params";
import { ensurePage } from "@/app/[locale]/i/h/ao/components/ensurePage";
import { statusView } from "@/util/components/Error/statusView";
import { breadcrumbJsonLd, buildMetadata, errorMetadata, hadithCrumbs, JsonLd, truncate } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; id: string }>; searchParams: SearchParams };

const getGroup = cache((id: number) => BackendApi.HadithArabicOnlyController.group(id));

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const gid = positiveInt(id);
  if (!gid) return errorMetadata(t("Errors.NotFound"));
  const res = await getGroup(gid);
  if (!res.ok) return errorMetadata(t(res.status === 404 ? "Errors.NotFound" : "Errors.Error"));
  const g = res.data.group;
  const sp = await searchParams;
  return buildMetadata({
    title: t("HadithGroup.Title", { text: truncate(g.text, 60) }),
    description: t("HadithGroup.Description", {
      count: g.hadithCount,
      books: res.data.books.length,
      chains: res.data.chainCount,
    }),
    path: `/${locale}/i/h/ao/group/${g.id}`,
    locale,
    arabicOnly: true,
    noindex: Boolean(sp.page || sp.book || sp.grade),
  });
}

const Page: NextPage<Props> = async ({ params, searchParams }) => {
  const { locale, id } = await params;
  const gid = positiveInt(id);
  const sp = await searchParams;
  const page = positiveInt(sp.page) ?? 1;
  const book = positiveInt(sp.book);
  const grade = intInRange(sp.grade, -1, 8);
  const api = BackendApi.HadithArabicOnlyController;

  const group = gid ? await getGroup(gid) : null;
  const error = statusView(group?.status ?? 404);
  if (error || !group) return error;

  const [hadiths, isnad] = await Promise.all([api.groupHadiths(gid!, { page, pageSize: 20, book, grade }), api.groupIsnad(gid!)]);
  const listError = statusView(hadiths.status);
  if (listError) return listError;
  ensurePage(page, hadiths.data);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([...hadithCrumbs(locale), { name: truncate(group.data.group.text, 60), path: `/${locale}/i/h/ao/group/${gid}` }])} />
      <Client group={group.data} hadiths={hadiths.data} isnad={isnad.ok ? isnad.data : null} activeBook={book} />
    </>
  );
};

export default Page;

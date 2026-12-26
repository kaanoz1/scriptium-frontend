import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/jt/ao/scholar/[id]/client";
import { positiveInt, SearchParams } from "@/app/[locale]/i/h/ao/components/params";
import { ensurePage } from "@/app/[locale]/i/h/ao/components/ensurePage";
import { statusView } from "@/util/components/Error/statusView";
import { breadcrumbJsonLd, buildMetadata, crumbs, errorMetadata, jarhTadilCrumbs, JsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; id: string }>; searchParams: SearchParams };

const getScholar = cache((id: number) => BackendApi.JarhTadilArabicOnlyController.scholar(id));

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const sid = positiveInt(id);
  if (!sid) return errorMetadata(t("Errors.ScholarNotFound"));
  const res = await getScholar(sid);
  if (!res.ok) return errorMetadata(t(res.status === 404 ? "Errors.ScholarNotFound" : "Errors.Error"));
  const s = res.data;
  const sp = await searchParams;
  return buildMetadata({
    title: t("Scholar.Title", { name: s.knownAs }),
    description: t("Scholar.Description", {
      subject: s.deathYear ? t("Scholar.WithDeath", { name: s.name, year: s.deathYear }) : s.name,
      count: s.statementCount,
    }),
    path: `/${locale}/i/jt/ao/scholar/${s.id}`,
    locale,
    arabicOnly: true,
    noindex: Boolean(sp.page),
  });
}

const Page: NextPage<Props> = async ({ params, searchParams }) => {
  const { locale, id } = await params;
  const sid = positiveInt(id);
  const page = positiveInt((await searchParams).page) ?? 1;
  const scholar = sid ? await getScholar(sid) : null;
  const error = statusView(scholar?.status ?? 404);
  if (error || !scholar) return error;
  const statements = await BackendApi.JarhTadilArabicOnlyController.scholarStatements(sid!, page, 50);
  const listError = statusView(statements.status);
  if (listError) return listError;
  ensurePage(page, statements.data);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          ...jarhTadilCrumbs(locale),
          crumbs.scholars(locale),
          { name: scholar.data.knownAs, path: `/${locale}/i/jt/ao/scholar/${scholar.data.id}` },
        ])}
      />
      <Client scholar={scholar.data} statements={statements.data} />
    </>
  );
};

export default Page;

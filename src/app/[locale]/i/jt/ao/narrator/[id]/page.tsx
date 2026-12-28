import { Metadata, NextPage } from "next";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import Client from "@/app/[locale]/i/jt/ao/narrator/[id]/client";
import { intInRange, positiveInt, SearchParams } from "@/app/[locale]/i/h/ao/components/params";
import { ensurePage } from "@/app/[locale]/i/h/ao/components/ensurePage";
import { statusView } from "@/util/components/Error/statusView";
import { breadcrumbJsonLd, buildMetadata, crumbs, errorMetadata, jarhTadilCrumbs, JsonLd } from "@/lib/seo";
import { shortName } from "@/util/Islam/Hadith/names";

type Props = { params: Promise<{ locale: string; id: string }>; searchParams: SearchParams };

const getNarrator = cache((id: number) => BackendApi.JarhTadilArabicOnlyController.narrator(id));

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const nid = positiveInt(id);
  if (!nid) return errorMetadata(t("Errors.NarratorNotFound"));
  const res = await getNarrator(nid);
  if (!res.ok) return errorMetadata(t(res.status === 404 ? "Errors.NarratorNotFound" : "Errors.Error"));
  const n = res.data;
  const named = n.rank ? t("Narrator.WithRank", { name: n.name, rank: n.rank }) : n.name;
  const subject = n.deathYear ? t("Narrator.WithDeath", { subject: named, year: n.deathYear }) : named;
  const sp = await searchParams;
  return buildMetadata({
    title: t("Narrator.Title", { name: shortName(n) }),
    description: t("Narrator.Description", {
      subject,
      hadiths: n.hadithCount,
      teachers: n.teacherCount,
      students: n.studentCount,
      statements: n.statements.length,
    }),
    path: `/${locale}/i/jt/ao/narrator/${n.id}`,
    locale,
    arabicOnly: true,
    noindex: n.isStub || Boolean(sp.page || sp.book || sp.grade),
  });
}

const Page: NextPage<Props> = async ({ params, searchParams }) => {
  const { locale, id } = await params;
  const nid = positiveInt(id);
  const sp = await searchParams;
  const page = positiveInt(sp.page) ?? 1;
  const book = positiveInt(sp.book);
  const grade = intInRange(sp.grade, -1, 8);

  const narrator = nid ? await getNarrator(nid) : null;
  const error = statusView(narrator?.status ?? 404);
  if (error || !narrator) return error;

  const hadiths = await BackendApi.JarhTadilArabicOnlyController.narratorHadiths(nid!, { page, pageSize: 20, book, grade });
  const listError = statusView(hadiths.status);
  if (listError) return listError;
  ensurePage(page, hadiths.data);

  const n = narrator.data;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            ...jarhTadilCrumbs(locale),
            crumbs.narrators(locale),
            { name: shortName(n), path: `/${locale}/i/jt/ao/narrator/${n.id}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: n.name,
            alternateName: n.nickname || undefined,
            ...(n.deathPlace ? { deathPlace: n.deathPlace } : {}),
          },
        ]}
      />
      <Client narrator={n} hadiths={hadiths.data} />
    </>
  );
};

export default Page;

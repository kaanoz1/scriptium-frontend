"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { THadithListItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import LoadingLink from "@/components/LoadingLink";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import HadithList from "@/app/[locale]/i/h/ao/components/HadithList";

type Props = { chapter: number; verse: number; hadiths: TPaged<THadithListItem> };

const Client: React.FC<Props> = ({ chapter, verse, hadiths }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Quran");
  return (
    <PageShell size="md">
      <HadithBreadcrumbs items={[{ label: `${chapter}:${verse}` }]} />
      <PageHeader
        eyebrow={t("Eyebrow")}
        title={t("Title", { ref: `${chapter}:${verse}` })}
        description={t("Description")}
        actions={
          <LoadingLink href={`/${locale}/i/q/${chapter}/${verse}`} className="text-sm text-muted-foreground hover:text-foreground">
            {t("OpenVerse")} →
          </LoadingLink>
        }
      />
      <HadithList page={hadiths} emptyText={t("None")} />
    </PageShell>
  );
};

export default Client;

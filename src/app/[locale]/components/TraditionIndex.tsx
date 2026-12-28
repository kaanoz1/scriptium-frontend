"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import PageBreadcrumbs, { Crumb } from "@/components/Page/PageBreadcrumbs";
import ScriptureCard from "@/app/[locale]/components/ScriptureCard";

export type TraditionSection = {
  key: string;
  icon: React.ReactNode;
  animatedIcon?: React.ComponentType<{ isPlaying: boolean }>;
  accent: string;
  path?: string;
  watermark?: string;
};

type Props = {
  namespace: string;
  basePath: string;
  native: string;
  nativeClassName?: string;
  watermarkClassName?: string;
  sections: TraditionSection[];
  parentCrumbs?: Crumb[];
};

const TraditionIndex: React.FC<Props> = ({
  namespace,
  basePath,
  native,
  nativeClassName,
  watermarkClassName,
  sections,
  parentCrumbs = [],
}) => {
  const locale = useLocale();
  const t = useTranslations(namespace);
  const mt = useTranslations("Pages.Home.Messages");

  return (
    <PageShell size="lg">
      <PageBreadcrumbs items={[...parentCrumbs, { label: t("Title") }]} />

      <PageHeader
        eyebrow={t.has("Eyebrow") ? t("Eyebrow") : undefined}
        title={t("Title")}
        native={native}
        nativeClassName={nativeClassName}
        description={t.has("Description") ? t("Description") : undefined}
      />

      <div
        className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {sections.map((section, i) => {
          const featured = i === 0;
          const nativeTitle = t(`Sciences.${section.key}.NativeTitle`);
          return (
            <ScriptureCard
              key={section.key}
              featured={featured}
              className={featured ? "sm:col-span-2 lg:row-span-2" : undefined}
              title={t(`Sciences.${section.key}.Title`)}
              description={t(`Sciences.${section.key}.Description`)}
              icon={section.icon}
              animatedIcon={section.animatedIcon}
              watermark={
                section.watermark ?? nativeTitle.split(" ").pop() ?? ""
              }
              watermarkClassName={`${watermarkClassName ?? ""} ${featured ? "" : "text-[4.5rem]!"}`}
              accent={section.accent}
              href={
                section.path
                  ? `/${locale}/${basePath}/${section.path}`
                  : undefined
              }
              ctaLabel={t("Open")}
              disabledLabel={t("ComingSoon")}
              disabledTooltip={mt("DatabaseIncapability")}
            />
          );
        })}
      </div>
    </PageShell>
  );
};

export default TraditionIndex;

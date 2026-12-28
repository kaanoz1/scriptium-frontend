"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { TTopicComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import PageShell from "@/components/Page/PageShell";
import PageHeader from "@/components/Page/PageHeader";
import LoadingLink from "@/components/LoadingLink";
import ArabicText from "@/app/[locale]/i/h/ao/components/ArabicText";
import HadithBreadcrumbs from "@/app/[locale]/i/h/ao/components/Breadcrumbs";
import EntityHeader from "@/app/[locale]/i/h/ao/components/EntityHeader";
import ReadingText from "@/app/[locale]/i/h/ao/components/ReadingText";
import { GradeBadge } from "@/app/[locale]/i/h/ao/components/Badges";

const TopicView: React.FC<{ topic: TTopicComplete }> = ({ topic }) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith");
  const base = `/${locale}/i/h/ao`;
  const isRoot = topic.topic === null;

  return (
    <PageShell size="md">
      <HadithBreadcrumbs
        items={[
          { label: t("Common.Topics"), href: isRoot ? undefined : `${base}/topic` },
          ...topic.path.map((p) => ({ label: <ArabicText>{p.name}</ArabicText>, href: `${base}/topic/${p.id}` })),
          ...(topic.topic ? [{ label: <ArabicText>{topic.topic.name}</ArabicText> }] : []),
        ]}
      />

      {isRoot ? (
        <PageHeader
          eyebrow={t("Topics.Eyebrow")}
          title={t("Topics.Title")}
          native="موضوعات الحديث"
          nativeClassName="font-arabic"
          description={t("Topics.Description")}
        />
      ) : (
        <EntityHeader title={topic.topic!.name} />
      )}

      {topic.group && (
        <LoadingLink
          href={`${base}/group/${topic.group.id}`}
          className="group flex flex-col gap-3 border-y border-border/60 py-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground group-hover:text-foreground">
              {t("Topics.LinkedGroup", { count: topic.group.hadithCount })}
            </span>
            <GradeBadge grade={topic.group.grade} />
          </div>
          <ReadingText scale={0.8} minSize={16} className="leading-loose">{topic.group.text}</ReadingText>
        </LoadingLink>
      )}

      {topic.children.length > 0 && (
        <ul className="flex flex-col divide-y divide-border/60 border-y border-border/60">
          {topic.children.map((c) => {
            const href = c.childCount === 0 && c.group ? `${base}/group/${c.group.id}` : `${base}/topic/${c.id}`;
            return (
              <li key={c.id}>
                <LoadingLink href={href} className="group flex flex-wrap-reverse items-center justify-between gap-x-6 gap-y-1 py-4">
                  <span className="flex shrink-0 items-center gap-4 text-sm tabular-nums text-muted-foreground">
                    {c.childCount > 0
                      ? t("Topics.Subtopics", { count: c.descendantCount })
                      : c.group
                        ? t("Topics.Narrations", { count: c.group.hadithCount })
                        : null}
                    {c.group && <GradeBadge grade={c.group.grade} />}
                  </span>
                  <span dir="rtl" className="ml-auto text-right font-arabic text-xl leading-relaxed group-hover:underline">{c.name}</span>
                </LoadingLink>
              </li>
            );
          })}
        </ul>
      )}
    </PageShell>
  );
};

export default TopicView;

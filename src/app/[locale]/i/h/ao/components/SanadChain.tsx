"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import LoadingLink from "@/components/LoadingLink";
import { TNarratorPlain, TSanadComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import { GradeBadge, RankDot } from "@/app/[locale]/i/h/ao/components/Badges";
import Disclosure from "@/app/[locale]/i/h/ao/components/Disclosure";
import { useCodeLabel } from "@/app/[locale]/i/h/ao/components/useCodeLabel";
import { cn } from "@/lib/utils";
import { hijri } from "@/util/Islam/Hadith/Codes";
import { shortName } from "@/util/Islam/Hadith/names";

type Props = {
  sanad: TSanadComplete;
  index: number;
  narrator: (id: number) => TNarratorPlain | undefined;
};

const WEAK_FROM_RANK = 7;

const ChainNarrator: React.FC<{ narrator: TNarratorPlain; isWeakest: boolean }> = ({
  narrator,
  isWeakest,
}) => {
  const locale = useLocale();
  const t = useTranslations("Pages.Islam.Hadith.Common");
  const rankLabel = useCodeLabel("rank");
  const { id, name, rank, rankNo, deathYear } = narrator;
  const died = hijri(deathYear, t("AH"));

  return (
    <LoadingLink
      href={`/${locale}/i/jt/ao/narrator/${id}`}
      title={rank ? `${name} · ${rank}` : name}
      className="group flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4"
    >
      <span className="font-arabic text-xl group-hover:underline">{shortName(narrator)}</span>
      <span
        dir="ltr"
        className={cn(
          "text-sm tabular-nums text-muted-foreground",
          isWeakest && "font-medium text-rose-600 dark:text-rose-400",
        )}
      >
        {[rankLabel(rankNo).label, died && t("DiedIn", { year: died })].filter(Boolean).join(" · ")}
      </span>
    </LoadingLink>
  );
};

const SanadChain: React.FC<Props> = ({ sanad, index, narrator: narratorOf }) => {
  const t = useTranslations("Pages.Islam.Hadith.Hadith");
  const links = [...sanad.narrators].sort((a, b) => b.position - a.position);

  return (
    <Disclosure
      title={t("ChainN", { n: index + 1 })}
      meta={
        <span className="flex items-center gap-4">
          <span>{t("ChainLength", { n: sanad.length ?? links.length })}</span>
          <GradeBadge grade={sanad.grade} />
        </span>
      }
    >
      <div dir="rtl" className="flex flex-col gap-5">
        <p className="font-arabic text-lg text-muted-foreground">{sanad.verdict}</p>
        <ol className="flex flex-col">
          {links.map(({ position, narratorId }, i) => {
            const narrator = narratorOf(narratorId);
            return (
              <li key={position} className="relative flex items-baseline gap-4 pb-5 last:pb-0">
                {i < links.length - 1 && (
                  <span aria-hidden className="absolute bottom-0 right-[3.5px] top-5 w-px bg-border" />
                )}
                <RankDot rankNo={narrator?.rankNo ?? 0} />
                {narrator ? (
                  <ChainNarrator
                    narrator={narrator}
                    isWeakest={narrator.rankNo === sanad.maxRank && narrator.rankNo >= WEAK_FROM_RANK}
                  />
                ) : (
                  <span className="text-sm text-muted-foreground">{t("UnknownNarrator")}</span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </Disclosure>
  );
};

export default SanadChain;

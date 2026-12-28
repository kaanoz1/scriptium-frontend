"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuCheck, LuTriangleAlert } from "react-icons/lu";
import { TNarratorComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import { RankBadge } from "@/app/[locale]/i/h/ao/components/Badges";
import EntityHeader from "@/app/[locale]/i/h/ao/components/EntityHeader";
import StatLine from "@/app/[locale]/i/h/ao/components/StatLine";
import VerdictNote from "@/app/[locale]/i/h/ao/components/VerdictNote";
import { hijri } from "@/util/Islam/Hadith/Codes";
import { fullNameIfDifferent, shortName } from "@/util/Islam/Hadith/names";

type Props = { narrator: TNarratorComplete };

const Facts: React.FC<Props> = ({ narrator: n }) => {
  const t = useTranslations("Pages.Islam.Hadith.Narrator");
  const ct = useTranslations("Pages.Islam.Hadith.Common");
  const year = (raw: string | null, value: number | null) =>
    raw ? `${raw} ${ct("AH")}` : hijri(value, ct("AH"));

  const facts = [
    { label: t("Born"), value: year(n.birthYearRaw, n.birthYear) },
    { label: t("Died"), value: year(n.deathYearRaw, n.deathYear) },
    { label: t("Age"), value: n.ageRaw },
    { label: t("Generation"), value: n.generation > 0 ? String(n.generation) : null },
    { label: t("Residence"), value: n.residence },
    { label: t("DeathPlace"), value: n.deathPlace },
    { label: t("Lineage"), value: n.lineage },
    { label: t("Profession"), value: n.profession },
  ];

  return (
    <StatLine
      items={facts
        .filter(({ value }) => value)
        .map(({ label, value }) => ({
          label,
          value: <bdi className="font-arabic text-base">{value}</bdi>,
        }))}
    />
  );
};

const Flag: React.FC<{ label: string; isWarning?: boolean }> = ({ label, isWarning = false }) => (
  <li className="flex items-center gap-2">
    {isWarning ? (
      <LuTriangleAlert aria-hidden size={14} className="text-amber-600 dark:text-amber-400" />
    ) : (
      <LuCheck aria-hidden size={14} className="text-emerald-600 dark:text-emerald-400" />
    )}
    {label}
  </li>
);

const Flags: React.FC<Props> = ({ narrator: { isBukhari, isMuslim, hasIkhtilat, hasTadlis } }) => {
  const t = useTranslations("Pages.Islam.Hadith.Narrator");
  if (!isBukhari && !isMuslim && !hasIkhtilat && !hasTadlis) return null;

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {isBukhari && <Flag label={t("InBukhari")} />}
      {isMuslim && <Flag label={t("InMuslim")} />}
      {hasIkhtilat && <Flag label={t("Ikhtilat")} isWarning />}
      {hasTadlis && <Flag label={t("Tadlis")} isWarning />}
    </ul>
  );
};

const NarratorHeader: React.FC<Props> = ({ narrator }) => {
  const t = useTranslations("Pages.Islam.Hadith.Narrator");

  return (
    <EntityHeader
      eyebrow={<RankBadge rankNo={narrator.rankNo} rank={narrator.rank} size="md" />}
      title={shortName(narrator)}
      subtitle={fullNameIfDifferent(narrator)}
    >
      {narrator.isStub && (
        <p className="text-sm text-amber-700 dark:text-amber-400">{t("StubNote")}</p>
      )}
      <Facts narrator={narrator} />
      <Flags narrator={narrator} />
      {narrator.gradeDistribution.length === 0 && <VerdictNote kind="rank" />}
    </EntityHeader>
  );
};

export default NarratorHeader;

"use client";

import React, { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { HadithComplete } from "@/classes/Islam/Hadith/ArabicOnly/HadithComplete";
import { DisclosureGroup } from "@/app/[locale]/i/h/ao/components/Disclosure";
import HadithDetails from "@/app/[locale]/i/h/ao/components/HadithDetails";
import IsnadTree from "@/app/[locale]/i/h/ao/components/IsnadTree";
import SanadChain from "@/app/[locale]/i/h/ao/components/SanadChain";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

const PREVIEW_COUNT = 3;

const HadithChains: React.FC<{ hadith: HadithComplete }> = ({ hadith }) => {
  const t = useTranslations("Pages.Islam.Hadith");
  const [isShowingAll, setIsShowingAll] = useState(false);
  const { id, book, number, sanads } = hadith.data;
  const loadIsnad = useCallback(
    () => BackendApi.HadithArabicOnlyController.hadithIsnad(book.id, number),
    [book.id, number],
  );

  return (
    <div id="chains" className="flex scroll-mt-28 flex-col gap-4">
      <DisclosureGroup>
        {sanads.length > 0 && (
          <IsnadTree key={id} description={t("Isnad.HadithDescription")} load={loadIsnad} defaultOpen />
        )}
        {(isShowingAll ? sanads : sanads.slice(0, PREVIEW_COUNT)).map((sanad, i) => (
          <SanadChain key={sanad.id} sanad={sanad} index={i} narrator={(narratorId) => hadith.narrator(narratorId)} />
        ))}
        {sanads.length > PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setIsShowingAll((isAll) => !isAll)}
            className="border-b border-border/60 py-4 text-left text-sm text-muted-foreground hover:text-foreground"
          >
            {isShowingAll
              ? t("Hadith.ShowFewerChains")
              : t("Hadith.ShowAllChains", { count: sanads.length })}
          </button>
        )}
        <HadithDetails hadith={hadith.data} />
      </DisclosureGroup>
      {sanads.length === 0 && (
        <p className="text-sm text-muted-foreground">{t("Hadith.NoChains")}</p>
      )}
    </div>
  );
};

export default HadithChains;

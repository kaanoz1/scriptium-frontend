"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { RootWithWordCount } from "@/classes/Islam/Quran/Root/WithWordCount";
import { QuranViewPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranViewPreferences";
import RootCard from "@/app/[locale]/i/q/root/components/RootCard";

type Props = {
  roots: RootWithWordCount[];
};

const RootContainer: React.FC<Props> = observer(({ roots }) => {
  const locale = useLocale();
  const t = useTranslations("Navbar.QuickNavigation.MobileSearchModal");
  const arabicFontClassName =
    QuranViewPreferences.getInstance().selectedArabicFont.className;

  return (
    <div className="grid grid-cols-2 gap-3 duration-500 animate-in fade-in slide-in-from-bottom-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {roots.map((root) => (
        <RootCard
          key={root.latin}
          root={root}
          href={`/${locale}/i/q/root/${root.latin}`}
          arabicFontClassName={arabicFontClassName}
        />
      ))}

      {roots.length === 0 && (
        <div className="col-span-full py-20 text-center text-muted-foreground">
          {t("NoResultsFound")}
        </div>
      )}
    </div>
  );
});

export default RootContainer;
